import { ReactNode, Suspense } from "react";
import Profile from "@/components/profile";
import Nav from "@/components/nav";
import SidebarNav from "@/components/nav/sidebar-nav";
import { UserAccountNav } from "@/components/user/user-account-nav";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import TabNav from "@/components/nav/tab-nav";
import { ModeToggle } from "@/components/mode-toggle";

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

  return (
    <div>
      <SidebarNav>
        <Suspense fallback={<div>Loading...</div>}>
          <UserAccountNav
            user={{
              name: session.user.name,
              image: session.user.image,
              email: session.user.email,
            }}
          />
        </Suspense>
      </SidebarNav>

      <div className="min-h-screen bg-background sm:pl-60">
        <header className="sticky top-0 z-40 w-full border-b bg-background">
          <div className="container flex h-16 items-center ">
            <div className="flex flex-1 items-center justify-end space-x-4 ">
              <nav className="mt-4 flex items-end space-x-8 px-8 ">
                <ExamplesNav />
                <ModeToggle />
              </nav>
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
