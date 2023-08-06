import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import AnalyticsMockup from "@/components/analytics";

export default async function SiteAnalytics({
  params,
}: {
  params: { slug: string };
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
      <div className="flex items-center justify-center sm:justify-start">
        <div className="flex flex-col items-center space-x-0 space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0"></div>
      </div>
      <AnalyticsMockup />
    </>
  );
}
