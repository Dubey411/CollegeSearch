import { NextResponse } from "next/server";

import { getCollegeList } from "@/lib/college-query";
import type { CollegeListResponse } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const result = await getCollegeList({
    search: searchParams.get("search") ?? undefined,
    state: searchParams.get("state") ?? undefined,
    type: searchParams.get("type") ?? undefined,
    minFee: searchParams.get("minFee") ?? undefined,
    maxFee: searchParams.get("maxFee") ?? undefined,
    sort: searchParams.get("sort") ?? undefined,
    page: searchParams.get("page") ?? undefined,
    limit: searchParams.get("limit") ?? undefined
  });

  return NextResponse.json<CollegeListResponse>(result);
}
