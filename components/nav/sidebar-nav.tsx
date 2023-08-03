"use client";

import { siteConfig } from "@/config/site";
import {
  ArrowLeftIcon,
  BarChartIcon,
  CameraIcon,
  DashboardIcon,
  EnvelopeClosedIcon,
  FaceIcon,
  GearIcon,
  GitHubLogoIcon,
  GlobeIcon,
  HomeIcon,
  ImageIcon,
  LightningBoltIcon,
  MixIcon,
  PaperPlaneIcon,
  Pencil2Icon,
  ReaderIcon,
  ReloadIcon,
  SunIcon,
} from "@radix-ui/react-icons";
import {
  ArrowLeft,
  FileCode,
  Github,
  Globe,
  LayoutDashboard,
  Menu,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useParams,
  usePathname,
  useSelectedLayoutSegments,
} from "next/navigation";
import React, { ReactNode, useEffect, useMemo, useState } from "react";

interface NavProps {
  children: ReactNode;
}
const SidebarNav = ({ children }: NavProps) => {
  const childrenArray = React.Children.toArray(children);

  const segments = useSelectedLayoutSegments();
  const { id } = useParams() as { id?: string };

  const [siteId, setSiteId] = useState<string | null>();

  useEffect(() => {
    if (segments[0] === "post") {
    }
  }, [segments]);

  const tabs = useMemo(() => {
    if (segments[0] === "account") {
      return [
        {
          name: "Home",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Projects",
          href: `/dash/projects`,
          isActive: segments.includes("projects"),
          icon: <ReaderIcon width={18} />,
        },
        {
          name: "Database",
          href: `/dash/database`,
          isActive: segments.includes("database"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },

        {
          name: "Email",
          href: `/dash/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "Account",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "projects") {
      return [
        {
          name: "Home",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Projects",
          href: `/dash/projects`,
          isActive: segments.includes("projects"),
          icon: <ReaderIcon width={18} />,
        },
        {
          name: "Database",
          href: `/dash/database`,
          isActive: segments.includes("database"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },

        {
          name: "Email",
          href: `/dash/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "Account",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "database") {
      return [
        {
          name: "Home",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Projects",
          href: `/dash/projects`,
          isActive: segments.includes("projects"),
          icon: <ReaderIcon width={18} />,
        },
        {
          name: "Database",
          href: `/dash/database`,
          isActive: segments.includes("database"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },

        {
          name: "Email",
          href: `/dash/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "Account",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "email") {
      return [
        {
          name: "Home",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Projects",
          href: `/dash/projects`,
          isActive: segments.includes("projects"),
          icon: <ReaderIcon width={18} />,
        },
        {
          name: "Database",
          href: `/dash/database`,
          isActive: segments.includes("database"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },

        {
          name: "Email",
          href: `/dash/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "Account",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "dashboard") {
      return [
        {
          name: "Home",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Projects",
          href: `/dash/projects`,
          isActive: segments.includes("projects"),
          icon: <ReaderIcon width={18} />,
        },
        {
          name: "Database",
          href: `/dash/database`,
          isActive: segments.includes("database"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Email",
          href: `/dash/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "Account",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "bots") {
      return [
        {
          name: "Home",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Projects",
          href: `/dash/projects`,
          isActive: segments.includes("projects"),
          icon: <ReaderIcon width={18} />,
        },
        {
          name: "Database",
          href: `/dash/database`,
          isActive: segments.includes("database"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },

        {
          name: "Email",
          href: `/dash/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "account",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "dev") {
      return [
        {
          name: "Home",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Forms",
          href: "/dash/dev/forms",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Projects",
          href: `/dash/projects`,
          isActive: segments.includes("projects"),
          icon: <ReaderIcon width={18} />,
        },
        {
          name: "Database",
          href: `/dash/database`,
          isActive: segments.includes("database"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },

        {
          name: "Email",
          href: `/dash/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "account",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    }
    return [
      {
        name: "Dashboard",
        href: "/dash/dashboard",
        isActive: segments.includes("dashboard"),
        icon: <DashboardIcon width={16} />,
      },
      {
        name: "Projects",
        href: `/dash/projects`,
        isActive: segments.includes("projects"),
        icon: <ReaderIcon width={18} />,
      },
      {
        name: "Database",
        href: `/dash/database`,
        isActive: segments.includes("database"),
        icon: <LightningBoltIcon width={18} />,
      },
      {
        name: "Bots",
        href: `/dash/bots`,
        isActive: segments.includes("bots"),
      },

      {
        name: "Email",
        href: "/dash/email",
        isActive: segments[0] === "emails",
        icon: <EnvelopeClosedIcon width={18} />,
      },

      {
        name: "Account",
        href: `/dash/account`,
        isActive: segments.includes("account"),
        icon: <GearIcon width={16} />,
      },
    ];
  }, [segments]);

  const externalLinks = useMemo(() => {
    if (segments[0] === "dev") {
      return [
        {
          name: "Dev",
          href: "/dash/dev",
          isActive: segments[0] === "dev",
          icon: <GitHubLogoIcon width={16} />,
        },
        {
          name: "Settings",
          href: "/dash/settings",
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "dev") {
      return [
        {
          name: "Back to production",
          href: siteId ? `/dev/${siteId}` : "/sites",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Editor",
          href: `/post/${id}`,
          isActive: segments.length === 2,
          icon: <Pencil2Icon width={16} />,
        },
        {
          name: "Settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    }

    return [
      {
        name: "Dev",
        href: "/dev",
        isActive: segments[0] === "dev",
        icon: <GitHubLogoIcon width={16} />,
      },
      {
        name: "Settings",
        href: "/dash/settings",
        isActive: segments[0] === "settings",
        icon: <GearIcon width={16} />,
      },
    ];
  }, [segments, id, siteId]);

  const [showSidebar, setShowSidebar] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // hide sidebar on path change
    setShowSidebar(false);
  }, [pathname]);

  return (
    <>
      <button
        className={`fixed z-50 ${
          // left align for Editor, right align for other pages
          segments[0] === "dashboard" && segments.length === 2 && !showSidebar
            ? "left-5 top-5"
            : "right-5 top-7"
        } sm:hidden`}
        onClick={() => setShowSidebar(!showSidebar)}
      >
        <Menu width={20} />
      </button>

      <div
        className={`transform ${
          showSidebar ? "translate-x-0" : "-translate-x-full"
        } border-muted bg-background container fixed z-20 flex h-full w-full flex-col justify-between border-r transition-all   sm:w-60 sm:translate-x-0`}
      >
        <div className="grid gap-2">
          <div className="flex items-center space-x-2 rounded-md  ">
            <div className="border-muted h-16 rotate-[30deg] border-l" />
            <Link href="/" className=" items-center space-x-1 md:flex">
              <span className=" text-3xl font-extrabold leading-tight tracking-tighter sm:text-2xl md:text-2xl lg:text-2xl">
                {siteConfig.name}
              </span>
            </Link>
          </div>
          <div className="grid gap-1">
            {tabs.map(({ name, href, isActive, icon }) => (
              <Link
                key={name}
                href={href}
                className={`flex items-center space-x-4 ${
                  isActive ? "bg-muted " : ""
                } hover:bg-muted active:bg-muted rounded-md px-3  py-1.5 transition-all ease-in-out `}
              >
                {icon}
                <span className="text-sm font-medium">{name}</span>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="grid gap-1">
            {externalLinks.map(({ name, href, icon, isActive }) => (
              <Link
                key={name}
                href={href}
                className={`flex items-center space-x-4 ${
                  isActive ? "bg-muted " : ""
                } hover:bg-muted active:bg-muted rounded-md px-3  py-1.5 transition-all ease-in-out `}
              >
                {icon}
                <span className="text-sm font-medium">{name}</span>
              </Link>
            ))}
          </div>
          <div className="border-muted my-2 border-t " />
          {children}
        </div>
      </div>
    </>
  );
};

export default SidebarNav;
