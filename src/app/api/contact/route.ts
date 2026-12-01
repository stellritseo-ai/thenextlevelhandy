import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Your submission failed because the form is invalid." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Your submission was successful.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Your submission failed because of a server error." },
      { status: 500 }
    );
  }
}
