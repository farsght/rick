"use client";

import PageTemplates from "@/components/layouts/page-template";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  PlusIcon,
} from "@radix-ui/react-icons";

import DialogForm from "@/components/form/dialog-form";
import {
  ArrowLeft,
  FileCode,
  Github,
  Globe,
  LayoutDashboard,
  Menu,
} from "lucide-react";
import { Metadata } from "next";
import {
  useParams,
  usePathname,
  useSelectedLayoutSegments,
} from "next/navigation";
import { ReactNode, useEffect, useMemo, useState } from "react";

export default function TabNav({ children }: { children: ReactNode }) {
  const segments = useSelectedLayoutSegments();
  const { id } = useParams() as { id?: string };

  useEffect(() => {
    if (segments[0] === "post") {
    }
  }, [segments]);

  const metadata = useMemo(() => {
    if (segments[0] === "site") {
      return {
        title: "Site",

        description: "Manage your site",
      };
    } else if (segments[0] === "dashboard") {
      return {
        title: "Dashboard",
        new: "New Chart",
        description: "Manage your dashboard",
      };
    } else if (segments[0] === "bots") {
      return {
        title: "Bots",
        new: "New Bot",
        description: "Manage your bots",
      };
    } else if (segments[0] === "account") {
      return {
        title: "Account",
        new: "New Account",
        description: "Manage your Settings",
      };
    } else if (segments[0] === "settings") {
      return {
        title: "Settings",
        new: "New Setting",
        description: "Manage your Settings",
      };
    } else if (segments[0] === "email") {
      return {
        title: "Email",
        new: "New Email",
        description: "Manage your Emails",
      };
    } else if (segments[0] === "database") {
      return {
        title: "Database",
        new: "New Database",
        description: "Manage your Database",
      };
    } else if (segments[0] === "projects") {
      return {
        title: "Projects",
        new: "New Project",
        description: "Manage your Projects",
      };
    } else if (segments.includes("dev")) {
      return {
        title: "Dev",
        new: "New Dev",
        description: "Dev Environment",
      };
    } else if (segments[0] === "tables") {
      return {
        title: "Tables",
        new: "New Table",
        description: "Table Development",
      };
    } else if (segments[0] === "forms") {
      return {
        title: "Forms",
        new: "New Form",
        description: "Form Development",
      };
    } else if (segments[0] === "cards") {
      return {
        title: "Cards",
        new: "New Card",
        description: "Card Development",
      };
    } else {
      return {
        title: "Platform",
        new: "New Platform",
        description: "Manage your platform",
      };
    }
  }, [segments]);

  const tabs = useMemo(() => {
    if (segments[0] === "dashboard") {
      return [
        {
          name: "Overview",
          label: "overview",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Dashboard",
          label: "dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "Bots",
          label: "bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Settings",
          label: "settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "database") {
      return [
        {
          name: "Collections",
          label: "overview",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },

        {
          name: "Sources",
          label: "sources",
          href: `/dash/bots`,
          isActive: segments.includes("sources"),
        },
        {
          name: "Activity",
          label: "activity",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "Settings",
          label: "settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "email") {
      return [
        {
          name: "Activity",
          label: "overview",
          href: "/dash/email",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Templates",
          label: "templates",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "Flows",
          label: "bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Settings",
          label: "settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
        {
          name: "+ New",
          label: "new",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "projects") {
      return [
        {
          name: "Activity",
          label: "overview",
          href: "/dash/email",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Templates",
          label: "dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "Flows",
          label: "bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Settings",
          label: "settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
        {
          name: "+ New",
          label: "new",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments.includes("tables")) {
      return [
        {
          name: "Overview",
          label: "overview",
          href: "/dash/email",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Templates",
          label: "dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "Flows",
          label: "bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Settings",
          label: "settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
        {
          name: "+ New",
          label: "new",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments.includes("cards")) {
      return [
        {
          name: "Overview",
          label: "overview",
          href: "/dash/email",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Templates",
          label: "dashboard",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "Working",
          label: "bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Live Data",
          label: "settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
        {
          name: "+ New",
          label: "new",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments.includes("forms")) {
      return [
        {
          name: "Overview",
          label: "overview",
          href: "/dash/email",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Templates",
          label: "templates",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "Working",
          label: "bots",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Live Data",
          label: "settings",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
        {
          name: "+ New",
          label: "new",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "account") {
      return [
        {
          name: "Overview",
          label: "overview",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Profile",
          label: "profile",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Team",
          label: "team",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Appearance",
          label: "appearance",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Subscription",
          label: "subscription",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "bots") {
      return [
        {
          name: "Overview",
          label: "overview",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Bots",
          label: "bots",
          href: "/dash",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Settings",
          label: "settings",
          href: "/dash/bots",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Live",
          label: "live",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },

        {
          name: "New",
          label: "new",
          href: `/dash/account`,
          isActive: segments.includes("account"),
          icon: <GearIcon width={16} />,
        },
      ];
    } else if (segments[0] === "dev") {
      return [
        {
          name: "Overview",
          label: "overview",
          href: "/dev",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Profile",
          label: "profile",
          href: "/dev",
          icon: <ArrowLeft width={16} />,
        },
        {
          name: "Team",
          label: "team",
          href: "/dash/dashboard",
          isActive: segments.includes("dashboard"),
          icon: <DashboardIcon width={16} />,
        },
        {
          name: "Appearance",
          label: "appearance",
          href: `/dash/bots`,
          isActive: segments.includes("bots"),
        },
        {
          name: "Subscription",
          label: "subscription",
          href: `/post/${id}/settings`,
          isActive: segments.includes("settings"),
          icon: <GearIcon width={16} />,
        },
      ];
    }
    return [];
  }, [segments, id]);

  const [showSidebar, setShowSidebar] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    // hide sidebar on path change
    setShowSidebar(false);
  }, [pathname]);

  //if tabs is empty, then don't render the tabs

  if (tabs.length === 0) {
    return (
      <>
        <div className="container px-2">
          <ComponentPropTemplate
            metadata={metadata}
            title={metadata.title}
            description={metadata.description}
          >
            <TabContainer defaultValue="overview">{children}</TabContainer>
          </ComponentPropTemplate>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="container px-2">
        <ComponentPropTemplate
          metadata={metadata}
          title={metadata.title}
          description={metadata.description}
        >
          <TabContainer defaultValue="overview">
            <div className="flex items-center justify-between gap-2">
              <TabsList>
                {tabs.map((tab) => (
                  <TabsTrigger key={tab.label} value={tab.label}>
                    <div className="gap-1">{tab.name}</div>
                  </TabsTrigger>
                ))}
              </TabsList>
              <div className="mr-10">
                <DialogForm
                  buttonLabel={metadata.new}
                  dialogDescription={`Create a new ${metadata.title}`}
                  dialogTitle={`Create a new ${metadata.title}`}
                  key={metadata.new}
                  formFields={["name"]}
                />
              </div>
            </div>
            {children}
          </TabContainer>
        </ComponentPropTemplate>
      </div>
    </>
  );
}

interface PageTemplateProps {
  metadata: Metadata;
  title: string;
  description: string;
  children: ReactNode;
}

const ComponentPropTemplate: React.FC<PageTemplateProps> = ({
  metadata,
  title,
  description,
  children,
}) => (
  <PageTemplates title={title} description={description} metadata={metadata}>
    {children}
  </PageTemplates>
);

interface TabContainerProps {
  children: ReactNode;
  defaultValue: string;
}

// Function to get the default tab value for each segment

const TabContainer: React.FC<TabContainerProps> = ({
  children,
  defaultValue,
}) => (
  <>
    <Tabs defaultValue={defaultValue} className="space-y-0">
      {children}
    </Tabs>
  </>
);
