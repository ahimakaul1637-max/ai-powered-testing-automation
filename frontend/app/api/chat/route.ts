import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    role: "assistant",
    content: `I can help inspect failing runs, selectors, screenshots, and workflow logs. Current question: ${body.message ?? "none"}`
  });
}
