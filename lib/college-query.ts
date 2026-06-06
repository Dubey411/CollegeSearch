import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export type CollegeQueryParams = {
  search?: string;
  state?: string;
  type?: string;
  minFee?: string;
  maxFee?: string;
  sort?: string;
  page?: string;
  limit?: string;
};

export const collegeListInclude = {
  fees: true,
  courses: {
    select: { id: true, name: true, duration: true },
    take: 3
  },
  placements: {
    select: { id: true, year: true, avgPackage: true, highestPackage: true, placementRate: true },
    orderBy: { year: "desc" as const },
    take: 1
  }
};

export function buildCollegeWhere(params: CollegeQueryParams): Prisma.CollegeWhereInput {
  const minFee = params.minFee ? Number(params.minFee) : undefined;
  const maxFee = params.maxFee ? Number(params.maxFee) : undefined;

  return {
    AND: [
      params.search
        ? {
            OR: [
              { name: { contains: params.search, mode: "insensitive" } },
              { city: { contains: params.search, mode: "insensitive" } },
              { state: { contains: params.search, mode: "insensitive" } }
            ]
          }
        : {},
      params.state ? { state: params.state } : {},
      params.type ? { type: params.type } : {},
      minFee || maxFee
        ? {
            fees: {
              is: {
                ...(minFee ? { maxFee: { gte: minFee } } : {}),
                ...(maxFee ? { minFee: { lte: maxFee } } : {})
              }
            }
          }
        : {}
    ]
  };
}

export function buildCollegeOrder(sort?: string): Prisma.CollegeOrderByWithRelationInput {
  switch (sort) {
    case "fees-low":
      return { fees: { minFee: "asc" } };
    case "fees-high":
      return { fees: { maxFee: "desc" } };
    case "rating":
      return { rating: "desc" };
    case "newest":
      return { createdAt: "desc" };
    default:
      return { name: "asc" };
  }
}

export async function getCollegeList(params: CollegeQueryParams) {
  const page = Math.max(Number(params.page ?? 1), 1);
  const limit = Math.min(Math.max(Number(params.limit ?? 12), 1), 24);
  const where = buildCollegeWhere(params);

  const [data, total] = await prisma.$transaction([
    prisma.college.findMany({
      where,
      include: collegeListInclude,
      orderBy: buildCollegeOrder(params.sort),
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.college.count({ where })
  ]);

  return { data, total, page, limit };
}
