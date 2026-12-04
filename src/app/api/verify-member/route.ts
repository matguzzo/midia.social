// TODO: cross-reference name + cohort_year against vestibular_list
import { NextRequest, NextResponse } from "next/server";

export async function POST(_request: NextRequest) {
  return NextResponse.json({ verified: false });
}
