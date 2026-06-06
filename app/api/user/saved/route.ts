import { Prisma } from "@prisma/client";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { collegeListInclude } from "@/lib/college-query";
import { prisma } from "@/lib/prisma";
import type { SavedCollegeResponse } from "@/lib/types";

const saveSchema = z.object({
  collegeId: z.string().min(1)
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  const saved = await prisma.savedCollege.findMany({
    where: { userId: session.user.id },
    include: {
      college: {
        include: collegeListInclude
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json<SavedCollegeResponse[]>(saved);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  const parsed = saveSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ message: "collegeId is required" }, { status: 400 });
  }

  try {
    const saved = await prisma.savedCollege.create({
      data: {
        userId: session.user.id,
        collegeId: parsed.data.collegeId
      }
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ message: "College already saved" }, { status: 409 });
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      return NextResponse.json({ message: "College not found" }, { status: 404 });
    }

    throw error;
  }
}
