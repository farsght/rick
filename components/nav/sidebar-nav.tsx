"use client";
import { PiRobot } from "react-icons/pi";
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
  BoxModelIcon,
  ReaderIcon,
  ReloadIcon,
  SunIcon,
} from "@radix-ui/react-icons";
import {
  ArrowLeft,
  BarChart3,
  Globe,
  Layout,
  LayoutDashboard,
  Megaphone,
  Menu,
  Newspaper,
  Settings,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import {
  useParams,
  usePathname,
  useSelectedLayoutSegments,
} from "next/navigation";
import React, { ReactNode, useEffect, useMemo, useState } from "react";
import { getSiteFromPostId } from "@/lib/actions";
interface NavProps {
  children: ReactNode;
}
const SidebarNav = ({ children }: NavProps) => {
  const childrenArray = React.Children.toArray(children);

  const segments = useSelectedLayoutSegments();
  const { id } = useParams() as { id?: string };
  const { slug } = useParams() as { slug?: string };
  const [siteId, setSiteId] = useState<string | null>();

  useEffect(() => {
    if (segments[0] === "post" && id) {
      getSiteFromPostId(id).then((id) => {
        setSiteId(id);
      });
    }
  }, [segments, id]);

  const tabs = useMemo(() => {
    if (segments[0] === "site" && id) {
      return [
        {
          name: "Back to All Sites",
          href: "/sites",
          icon: <ArrowLeftIcon width={18} />,
        },
        {
          name: "Posts",
          href: `/site/${id}`,
          isActive: segments.length === 2,
          icon: <Pencil2Icon width={18} />,
        },
        {
          name: "Email",
          href: `/site/${id}/email`,
          isActive: segments.includes("email"),
          icon: <EnvelopeClosedIcon width={18} />,
        },
        {
          name: "AI",
          href: `/site/${id}/ai`,
          isActive: segments.includes("ai"),
          icon: <PiRobot width={18} />,
        },
        {
          name: "Analytics",
          href: `/site/${id}/analytics`,
          isActive: segments.includes("analytics"),
          icon: <BarChartIcon width={18} />,
        },
        {
          name: "Settings",
          href: `/site/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={18} />,
        },
      ];
    } else if (segments[0] === "team" && slug) {
      return [
        {
          name: "Back to Teams",
          href: "/teams",
          icon: <ArrowLeftIcon width={18} />,
        },
        {
          name: `${slug}`,
          href: `/team/${slug}`,
          isActive: segments.length === 2,
          icon: <Pencil2Icon width={18} />,
        },
        {
          name: "Projects",
          href: `/team/${slug}/projects`,
          isActive: segments.includes("projects"),
          icon: <BoxModelIcon width={18} />,
        },

        {
          name: "Email",
          href: `/team/${id}/email`,
          isActive: segments.includes("email"),
          icon: <PaperPlaneIcon width={18} />,
        },
        {
          name: "AI",
          href: `/team/${id}/ai`,
          isActive: segments.includes("ai"),
          icon: <PiRobot width={18} />,
        },
        {
          name: "Flows",
          href: `/team/${id}/flows`,
          isActive: segments.includes("flows"),
          icon: <LightningBoltIcon width={18} />,
        },
        {
          name: "Analytics",
          href: `/team/${slug}/analytics`,
          isActive: segments.includes("analytics"),
          icon: <BarChartIcon width={18} />,
        },
        {
          name: "Settings",
          href: `/team/${slug}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={18} />,
        },
      ];
    } else if (segments[0] === "post" && id) {
      return [
        {
          name: "Back to All Posts",
          href: siteId ? `/site/${siteId}` : "/sites",
          icon: <ArrowLeftIcon width={18} />,
        },
        {
          name: "Editor",
          href: `/post/${id}`,
          isActive: segments.length === 2,
        },
        {
          name: "Settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={18} />,
        },
      ];
    }
    return [
      {
        name: "Overview",
        href: "/",
        isActive: segments.length === 0,
        icon: <HomeIcon width={18} height={18} fill="true" />,
      },
      {
        name: "Team",
        href: "/teams",
        isActive: segments[0] === "teams",
        icon: <DashboardIcon width={18} />,
      },
      {
        name: "Sites",
        href: "/sites",
        isActive: segments[0] === "sites",
        icon: <Pencil2Icon width={18} />,
      },
      {
        name: "Settings",
        href: "/settings",
        isActive: segments[0] === "settings",
        icon: <GearIcon width={18} />,
      },
    ];
  }, [segments, id, siteId, slug]);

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
          icon: <ArrowLeftIcon width={16} />,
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
        name: "Account",
        href: "/account",
        isActive: segments[0] === "account",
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
        } container fixed z-20 flex h-full w-full flex-col justify-between border-r border-muted bg-background transition-all   sm:w-60 sm:translate-x-0`}
      >
        <div className="grid gap-2">
          <div className="flex items-center space-x-2 rounded-md  ">
            <div className="h-24 rotate-[30deg]  border-muted" />
            <Link href="/" className=" items-center space-x-1 md:flex">
              <span className=" ml-2 text-3xl font-extrabold leading-tight tracking-tighter sm:text-2xl md:text-2xl lg:text-2xl">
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
                } rounded-md px-3 py-1.5 transition-all  ease-in-out hover:bg-muted active:bg-muted `}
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
                } rounded-md px-3 py-1.5 transition-all  ease-in-out hover:bg-muted active:bg-muted `}
              >
                {icon}
                <span className="text-sm font-medium">{name}</span>
              </Link>
            ))}
          </div>
          <div className="my-2 border-t border-muted " />
          {children}
        </div>
      </div>
    </>
  );
};

export default SidebarNav;
