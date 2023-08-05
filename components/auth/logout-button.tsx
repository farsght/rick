"use client";

import { ExitIcon } from "@radix-ui/react-icons";
import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut()}
      className="rounded-lg p-1.5 text-stone-700 transition-all duration-150 ease-in-out hover:bg-muted active:bg-muted   dark:text-white dark:hover:bg-background/80 dark:active:bg-background"
    >
      <ExitIcon width={18} />
    </button>
  );
}
