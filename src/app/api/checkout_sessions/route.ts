import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getDashboardApiToken } from "@/lib/dashboard/server-api";

const bookingIdPattern = /^[a-f\d]{24}$/i;

export async function POST(request: Request) {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session) {
    return NextResponse.json({ message: "Please sign in to continue." }, { status: 401 });
  }
  if (session.user.role !== "customer") {
    return NextResponse.json({ message: "This action is available to customers only." }, { status: 403 });
  }
  const token = await getDashboardApiToken();
  if (!token) {
    return NextResponse.json({ message: "Please sign in to continue." }, { status: 401 });
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
  }

  let bookingId: unknown;
  try {
    const body: unknown = await request.json();
    bookingId = typeof body === "object" && body !== null && "bookingId" in body
      ? body.bookingId
      : undefined;
  } catch {
    return NextResponse.json({ message: "A valid booking ID is required." }, { status: 400 });
  }

  if (typeof bookingId !== "string" || !bookingIdPattern.test(bookingId)) {
    return NextResponse.json({ message: "A valid booking ID is required." }, { status: 400 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "");
  if (!baseUrl) {
    return NextResponse.json({ message: "Payment is temporarily unavailable." }, { status: 503 });
  }

  try {
    const response = await fetch(`${baseUrl}/api/payments/checkout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ bookingId }),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ message: "Unable to start payment. Please try again." }, { status: 502 });
    }

    const payload: unknown = await response.json();
    const checkoutUrl = typeof payload === "object" && payload !== null && "url" in payload
      ? payload.url
      : undefined;
    if (typeof checkoutUrl !== "string") {
      return NextResponse.json({ message: "Unable to start payment. Please try again." }, { status: 502 });
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(checkoutUrl);
    } catch {
      return NextResponse.json({ message: "Unable to start payment. Please try again." }, { status: 502 });
    }

    if (parsedUrl.protocol !== "https:" || parsedUrl.hostname !== "checkout.stripe.com") {
      return NextResponse.json({ message: "Unable to start payment. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ url: parsedUrl.toString() });
  } catch {
    return NextResponse.json({ message: "Unable to start payment. Please try again." }, { status: 502 });
  }
}
