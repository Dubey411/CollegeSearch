import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: {
    id: string;
  };
};

export async function DELETE(_request: Request, { params }: RouteContext) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Authentication required" }, { status: 401 });
  }

  const deleted = await prisma.savedCollege.deleteMany({
    where: {
      id: params.id,
      userId: session.user.id
    }
  });

  if (deleted.count === 0) {
    return NextResponse.json({ message: "Saved college not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
