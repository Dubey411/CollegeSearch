import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import type { CollegeDetail } from "@/lib/types";

type RouteContext = {
  params: {
    slug: string;
  };
};

export async function GET(_request: Request, { params }: RouteContext) {
  const college = await prisma.college.findUnique({
    where: { slug: params.slug },
    include: {
      fees: true,
      courses: { orderBy: { name: "asc" } },
      placements: { orderBy: { year: "desc" } },
      reviews: { orderBy: { createdAt: "desc" } }
    }
  });

  if (!college) {
    return NextResponse.json({ message: "College not found" }, { status: 404 });
  }

  return NextResponse.json<CollegeDetail>(college);
}
