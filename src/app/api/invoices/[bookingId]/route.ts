import { getDashboardApiToken } from "@/lib/dashboard/server-api";

export async function GET(_request: Request, { params }: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await params;
  if (!/^[a-f\d]{24}$/i.test(bookingId)) {
    return Response.json({ message: "Invalid booking ID." }, { status: 400 });
  }

  const token = await getDashboardApiToken();
  if (!token) return Response.json({ message: "Please sign in to continue." }, { status: 401 });
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "");
  if (!baseUrl) return Response.json({ message: "Invoices are temporarily unavailable." }, { status: 503 });

  try {
    const response = await fetch(`${baseUrl}/api/bookings/${bookingId}/invoice`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!response.ok) {
      let message = "Unable to download the invoice.";
      try {
        const body = await response.json() as { message?: unknown };
        if (typeof body.message === "string") message = body.message;
      } catch {
        // Use the safe fallback if the server did not return JSON.
      }
      return Response.json({ message }, { status: response.status });
    }

    return new Response(await response.arrayBuffer(), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": response.headers.get("Content-Disposition") || `attachment; filename="fixmate-invoice-${bookingId}.pdf"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return Response.json({ message: "Unable to download the invoice." }, { status: 502 });
  }
}
