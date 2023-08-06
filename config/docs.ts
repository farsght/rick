import { MainNavItem, SidebarNavItem } from "@/types/nav"

interface DocsConfig {
  mainNav: MainNavItem[]
  sidebarNav: SidebarNavItem[]
}

export const docsConfig: DocsConfig = {
  mainNav: [
    {
      title: "Documentation",
      href: "/docs",
    },
    {
      title: "Components",
      href: "/docs/components/accordion",
    },
    {
      title: "Examples",
      href: "/examples",
    },
  ],
  sidebarNav: [
    /*
      {
        title: "Forms",
        items: [
          {
            title: "Account",
            href: "/forms/account",
            items: [],
          },
          {
            title: "Profile",
            href: "/forms/profile",
            items: [],
          },
          {
            title: "Appearance",
            href: "/forms/appearance",
            items: [],
          },
          {
            title: "Display",
            href: "/forms/display",
            items: [],
          },
          {
            title: "Notifications",
            href: "/forms/notifications",
            items: [],
          },

        ],
      },
      */
    {
      title: "Integrations",
      href: "/psychic",
      items: [
        {
          title: "Psychic",
          href: "/psychic",
          items: [],
        },
      ],
    },
    {
      title: "Loaders",
      items: [
        {
          title: "Files",
          href: "/upload",
          label: "dev",
          items: [],
        },
      ],
    },
    {
      title: "Tools",
      items: [
        {
          title: "Home",
          href: "/",
          items: [],
        },
        {
          title: "AI Notes",
          href: "/notes",
          label: "New",
          items: [],
        },
        {
          title: "AI Chat",
          href: "/ai",
          label: "beta",
          items: [],
        },
        {
          title: "Detect Fonts",
          href: "/tools/detect-fonts",
          items: [],
        },
        {
          title: "Detect Technologies",
          href: "/tools/detect-tech",
          items: [],
        },
        {
          title: "Screenshots",
          href: "/tools/screenshots-for-dimensions",
          items: [],
        },
        {
          title: "Policy Generator",
          href: "/tools/privacy-policy-generator",
          items: [],
        },
        {
          title: "Action Plan Generator",
          href: "/tools/action-plan-generator",
          label: "New",
          items: [],
        },
        {
          title: "Summarize any Url",
          href: "/tools/summarize-any-url",
          items: [],
        },

        //      {
        //        title: "HTML Generator",
        //        href: "/tools/open-graph-image-template-generator",
        //       items: [],
        //     },
      ],
    },
  ],
}
