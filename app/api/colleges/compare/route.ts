import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import type { CompareCollege } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ids = (searchParams.get("ids") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
    .slice(0, 3);

  if (ids.length < 2) {
    return NextResponse.json({ message: "Select at least two colleges to compare" }, { status: 400 });
  }

  const colleges = await prisma.college.findMany({
    where: { id: { in: ids } },
    include: {
      fees: true,
      courses: { orderBy: { name: "asc" } },
      placements: { orderBy: { year: "desc" } }
    }
  });

  const ordered = ids
    .map((id) => colleges.find((college) => college.id === id))
    .filter((college): college is CompareCollege => Boolean(college));

  return NextResponse.json<CompareCollege[]>(ordered);
}
