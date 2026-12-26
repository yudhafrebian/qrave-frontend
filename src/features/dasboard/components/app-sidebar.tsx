import { Sidebar, SidebarRail } from "@/components/ui/sidebar";
import DashboardContent from "./content";
import { DashboardRole } from "./nav-content";
import DashboardHeader from "./header";
import DashboardFooter from "./footer";

interface AppSidebarProps {
  businessId: string;
  outletId?: string;
  role: DashboardRole;
  title?: string;
}

const AppSidebar: React.FC<AppSidebarProps> = ({
  businessId,
  role,
  outletId,
  title,
}) => {
  return (
    <Sidebar collapsible="icon">
      <DashboardHeader subtitle={title} />

      <DashboardContent
        businessId={businessId}
        role={role}
        outletId={outletId}
      />

      <DashboardFooter businessId={businessId} role={role} />
      <SidebarRail />
    </Sidebar>
  );
};

export default AppSidebar;
