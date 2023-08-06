"use client";

import { MainNavItem } from "@/types/nav";
import { CommandMenu } from "@/components/nav/command-menu";

import { MobileNav } from "@/components/nav/mobile-nav";
import { ModeToggle } from "@/components/mode-toggle";

import { NavMenuDropDown } from "./menu-dropdown-nav";
import { UserAccountNav } from "./user-account-nav";

interface SideHeaderProps {
  items?: MainNavItem[];
}

export function SiteHeaderDropDown({ items }: SideHeaderProps) {
  return (
    <header className="supports-backdrop-blur:bg-background/60 sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-14 items-center">
        <NavMenuDropDown />
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <CommandMenu />
          </div>

          <UserAccountNav
            user={{
              name: "Lola",
              email: "lola@gmail.com",
              image: "/avatars/03.png",
            }}
          />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
