import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getOAuthState } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

// Reuse one MongoClient for this server runtime. App Router route bundles can
// evaluate this module more than once; separate clients can leave auth requests
// using a closed topology in warm serverless instances.
const globalForMongo = globalThis as typeof globalThis & {
  fixmateAuthMongoClient?: MongoClient;
};

const client = globalForMongo.fixmateAuthMongoClient ?? new MongoClient(process.env.MONGODB_URI as string);
globalForMongo.fixmateAuthMongoClient = client;
// Start the connection before Better Auth's Mongo adapter begins creating its
// indexes. Without this, a cold serverless render can initialize its adapter
// against a closed topology and then keep using that failed client.
await client.connect();
export const db = client.db("fixmate");

const trustedOrigins = (process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
export const googleOAuthEnabled = Boolean(googleClientId && googleClientSecret);

const isAllowedRole = (role: unknown): role is "customer" | "technician" =>
  role === "customer" || role === "technician";

const isTrustedProfileImage = (image: unknown): image is string => {
  if (typeof image !== "string") return false;
  try {
    const url = new URL(image);
    return url.protocol === "https:" && url.hostname === "i.ibb.co" && !url.port && !url.username && !url.password;
  } catch {
    return false;
  }
};

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins,
  advanced: {
    defaultCookieAttributes: { httpOnly: true },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
      // Keep implicit linking limited to an already verified local account.
      // Users whose email/password account is unverified can link Google after signing in.
      requireLocalEmailVerified: true,
      allowDifferentEmails: false,
    },
  },
  plugins: [
    jwt({
      disableSettingJwtHeader: true,
      jwks: {
        keyPairConfig: { alg: "EdDSA", crv: "Ed25519" },
      },
      jwt: {
        issuer: process.env.BETTER_AUTH_URL?.trim(),
        audience: process.env.BETTER_AUTH_URL?.trim(),
        expirationTime: "15m",
        definePayload: ({ user }) => ({ email: user.email }),
      },
    }),
  ],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    autoSignIn: true,
  },
  user: {
    additionalFields: {
      role: {
        type: ["customer", "technician", "admin"],
        required: false,
        defaultValue: "customer",
        // The signup form allows customer or technician; the server normalizes all other values.
        input: true,
      },
      phone: { type: "string", required: false, input: true },
      area: { type: "string", required: false, input: true },
      bio: { type: "string", required: false, input: true },
      plan: {
        type: ["free", "pro"],
        required: false,
        defaultValue: "free",
        input: false,
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;

      // Normalize before Better Auth validates the enum so invalid direct API values
      // also become customer instead of being rejected or stored as elevated roles.
      if (ctx.body && !isAllowedRole(ctx.body.role)) {
        ctx.body.role = "customer";
      }

      const password = ctx.body?.password;
      if (
        typeof password !== "string" ||
        password.length < 6 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password)
      ) {
        throw new APIError("BAD_REQUEST", {
          message: "Password must be at least 6 characters and include uppercase and lowercase letters.",
        });
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user, context) => {
          // Preserve the selected customer/technician role for Google sign-up.
          // OAuth additionalData is client supplied, so only accept the same
          // allowlisted roles used by email sign-up.
          const oauthState = context?.path === "/callback/:id" ? await getOAuthState() : null;
          const requestedRole = isAllowedRole(oauthState?.signupRole)
            ? oauthState.signupRole
            : user.role;

          return {
            data: {
              ...user,
              role: isAllowedRole(requestedRole) ? requestedRole : "customer",
              image: isTrustedProfileImage(user.image) ? user.image : null,
            },
          };
        },
      },
    },
  },
  socialProviders: googleOAuthEnabled
    ? {
        google: {
          clientId: googleClientId!,
          clientSecret: googleClientSecret!,
          prompt: "select_account",
        },
      }
    : {},

});
