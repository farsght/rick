"use client"

import * as React from "react"
import Link from "next/link"
import { useSelectedLayoutSegment } from "next/navigation"


import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Icons } from "@/components/icons"

const features: { title: string; href: string; description: string }[] = [
  {
    title: "Ai Assistant",
    href: "/features/agents",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Knowledge Base",
    href: "/features/knowledge-base",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Live Chat",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "AI Email",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Marketing Automation",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Sales Automation",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
]

const solutions: { title: string; href: string; description: string }[] = [
  {
    title: "for Marketing",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "for Sales",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Live Chat",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "AI Email",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Marketing Automation",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Sales Automation",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
]

const navMenuData = [
  {
    title: "Getting started",
    special: true, // new property
    content: [
      // Removed the first item since it's handled separately
      {
        href: "/#",
        title: "Sign Up",
        description:
          "Re-usable components built using Radix UI and Tailwind CSS.",
      },
      {
        href: "/#",
        title: "Contact Us",
        description: "How to install dependencies and structure your app.",
      },
      {
        href: "/#",
        title: "Learn More",
        description: "Styles for headings, paragraphs, lists...etc",
      },
      {
        href: "/#",
        title: "Community",
        description: "Styles for headings, paragraphs, lists...etc",
      },
    ],
  },
  {
    title: "Features",
    content: features, // This is the array you already have
  },
  {
    title: "Solutions",
    content: solutions, // This is the array you already have
  },
  {
    title: "Docs",
    content: [
      {
        href: "/docs",
        title: "Docs",
        description: "Styles for headings, paragraphs, lists...etc",
      },
    ],
  },
]

export function NavMenuDropDown() {
  return (
    <div className="mr-4 hidden md:flex">
      <Link href="/" className="mr-6 flex items-center space-x-2">
        <span className="hidden text-xl font-extrabold leading-tight tracking-tighter sm:inline-block">
          {siteConfig.name}
        </span>
      </Link>
      <nav className="flex items-center space-x-6 text-sm font-medium">
        <NavigationMenu>
          <NavigationMenuList>
            {navMenuData.map((section, index) => (
              <NavigationMenuItem key={index}>
                <NavigationMenuTrigger className="text-muted-foreground">
                  {section.title}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul
                    className={`grid gap-3 p-4 ${
                      section.special
                        ? "md:w-[400px] lg:w-[600px] lg:grid-cols-[.75fr_1fr]"
                        : "md:w-[500px] md:grid-cols-2 lg:w-[600px]"
                    }`}
                  >
                    {section.special && (
                      <li className="row-span-4">
                        <NavigationMenuLink asChild>
                          <a
                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-tr from-primary/70 via-blue-400/70 to-pink-500 p-6 no-underline outline-none focus:shadow-md"
                            href="/"
                          >
                            <Icons.robotThree className="h-8 w-8 " />
                            <div className="mb-2 mt-4 text-lg font-extrabold leading-tight tracking-tighter">
                              farsight Blog
                            </div>
                            <p className="text-sm leading-tight text-foreground">
                              AI powered marketing and sales automation, built
                              for high growth teams.
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                    )}

                    {section.content.map((item) => (
                      <ListItem
                        key={item.title}
                        title={item.title}
                        href={item.href}
                      >
                        {item.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
    </div>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
