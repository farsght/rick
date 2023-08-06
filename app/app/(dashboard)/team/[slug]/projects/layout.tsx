import { ReactNode } from "react";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import SiteSettingsNav from "./nav";
import SidebarNav from "@/components/nav/sidebar-nav";
export default async function SiteAnalyticsLayout({
  params,
  children,
}: {
  params: { slug: string };
  children: ReactNode;
}) {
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

  const url = `${data.slug}.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`;

  return (
    <>
      <div className="flex flex-col items-center space-x-4 space-y-2 sm:flex-row sm:space-y-0">
        <h1 className="font-cal text-xl font-bold dark:text-white sm:text-3xl">
          {data.name} - Projects
        </h1>
      </div>
      <SiteSettingsNav />
      {children}
    </>
  );
}
