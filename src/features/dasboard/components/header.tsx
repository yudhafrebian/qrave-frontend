import { SidebarHeader, SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";
import Image from "next/image";
import Link from "next/link";

interface DashboardHeaderProps {
  href?: string;
  subtitle?: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  href = "/dashboard",
  subtitle,
}) => {
  return (
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <Link href={href} className="flex flex-col gap-1 px-2 py-1">
            <Image
              src={
                "/qrave-brand-kit/logo/svg/qrave-horizontal-reversed.svg"
              }
              alt="Qrave"
              width={160}
              height={46}
              className="h-8 w-auto"
            />
            {subtitle ? (
              <span className="truncate text-xs text-sidebar-foreground/70">
                {subtitle}
              </span>
            ) : null}
          </Link>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
};

export default DashboardHeader;
