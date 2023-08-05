import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function SitePosts({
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

  const url = `${data.slug}.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}`;

  return (
    <>
      <div className="flex flex-col items-center justify-between space-y-4 sm:flex-row sm:space-y-0">
        <div className="flex  items-center space-y-2 sm:flex-row sm:space-x-4 sm:space-y-0">
          <h1 className="w-60 truncate font-cal text-xl font-bold dark:text-white sm:w-auto sm:text-3xl">
            {data.name}
          </h1>
          <span className="gap-1 text-lg text-gray-500">Overview</span>
          <div className=" items-center space-x-2">
            {members.map((member) => (
              <>
                <div key={member.userId}>
                  {/*}   {member.userId} */}

                  <div className="gap-1">{member.user.name}</div>
                  <div>{member.user.email}</div>
                  <div>{member.role}</div>
                  <div>Total Member: {members.length}</div>
                </div>
                <Avatar>
                  <AvatarImage src={member.user.image} />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
              </>
            ))}
          </div>
          <a
            href={
              process.env.NEXT_PUBLIC_VERCEL_ENV
                ? `https://${url}`
                : `http://${data.slug}.localhost:3000`
            }
            target="_blank"
            rel="noreferrer"
            className="truncate rounded-md bg-gray-100 px-2 py-1 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
          >
            {url} ↗
          </a>
        </div>
      </div>
    </>
  );
}
