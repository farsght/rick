import { ReactNode } from "react";
import TeamNav from "./nav";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";

interface TeamLayoutProps {
  params: { slug: string };
  children: ReactNode;
}

export default async function SiteLayout({ params, children }) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  const data = await prisma.team.findUnique({
    where: {
      slug: params.slug,
      users: {
        some: {
          userId: session.user.id,
          role: "member",
        },
      },
    },
  });

  const members = await prisma.teamUser.findMany({
    where: {
      teamId: data.id,
    },
    include: {
      user: true,
    },
  });

  if (!data) {
    notFound();
  }

  return (
    <div className="flex max-w-screen-xl flex-col space-y-12 p-8">
      <div className="flex flex-col space-y-6">{children}</div>
    </div>
  );
}
