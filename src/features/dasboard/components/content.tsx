"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DashboardRole, getNavigationContent } from "./nav-content";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

interface DashboardContentProps {
  businessId: string;
  outletId?: string;
  role: DashboardRole;
}

const DashboardContent: React.FC<DashboardContentProps> = ({
  businessId,
  role,
  outletId,
}) => {
  const pathname = usePathname();

  const navigation = getNavigationContent({ businessId, role, outletId });

  return (
    <SidebarContent>
      {navigation.map((group) => (
        <Collapsible
          key={group.label}
          defaultOpen
          className="group/collapsible"
        >
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger>{group.label}</CollapsibleTrigger>
            </SidebarGroupLabel>

            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => {
                    const isActive = item.exact
                      ? pathname === item.url
                      : pathname === item.url ||
                        pathname.startsWith(`${item.url}/`);

                    return (
                      <SidebarMenuItem key={item.url}>
                        <SidebarMenuButton asChild isActive={isActive}>
                          <Link href={item.url}>
                            <item.icon /> <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      ))}
    </SidebarContent>
  );
};

export default DashboardContent;
