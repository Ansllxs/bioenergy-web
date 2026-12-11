import { NextResponse } from "next/server";
import { handleEvaluation } from "../../../server/evaluation/handle";

export async function POST(request: Request) {
  const result = await handleEvaluation(request);
  return NextResponse.json(result.body, {
    status: result.status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}
