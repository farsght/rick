import { SiteHeaderDropDown } from "@/components/nav/site-header-dropdown";
export const runtime = "edge";
interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default async function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteHeaderDropDown />

      <div className="flex-1">{children}</div>
    </div>
  );
}
