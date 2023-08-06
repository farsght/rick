import { ReactNode, Suspense } from "react";

import SidebarNav from "./sidebar-nav";
import { UserAccountNav } from "./user-account-nav";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import TeamSwitcher from "@/components/team/team-switcher";
import { ExamplesNav } from "@/components/nav/examples-nav";
export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();
  if (!session?.user) {
    redirect("/login");
  }
  const teams = await prisma.team.findMany({
    where: {
      users: {
        some: {
          userId: session.user.id,
          role: "member",
        },
      },
    },
  });
  const team = teams;

  return (
    <div>
      <header className="sticky top-0 z-40 w-full border-b bg-background">
        <div className="container flex h-20 items-center ">
          <div className="flex flex-1 items-end justify-start space-x-1 ">
            <Link href="/" className=" items-center  md:flex">
              <span className="  text-3xl font-extrabold leading-tight tracking-tighter sm:text-2xl md:text-2xl lg:text-2xl">
                {siteConfig.name}
              </span>
            </Link>
            <nav className="mt-6 flex items-end space-x-8 px-8 ">
              <TeamSwitcher className="ml-20 mr-10" />
              <ExamplesNav />
              <ModeToggle />
              <Suspense fallback={<div>Loading...</div>}>
                <UserAccountNav
                  user={{
                    name: session.user.name,
                    image: session.user.image,
                    email: session.user.email,
                  }}
                />
              </Suspense>
            </nav>
          </div>
        </div>
      </header>
      <SidebarNav>
        <div></div>
      </SidebarNav>
      <div className="min-h-screen bg-background sm:pl-72">{children}</div>
    </div>
  );
}
