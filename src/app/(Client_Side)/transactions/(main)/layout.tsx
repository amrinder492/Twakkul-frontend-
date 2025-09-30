import DeveloperNavbar from "@/components/Developer/small-components/DownNavbar";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  const navItems = [
    {
      label: "Dashboard",
      href: "/transactions/dasboard",
    },
    {
      label: "Properties",
      href: "/transactions/properties",
    },
    {
      label: "Active",
      href: "/transactions/active",
    },
    {
      label: "Complete",
      href: "/transactions/complete",
    },
  ];

  const routeList = [
    "available-unit-details",
    "sold-unit-details",
    "reserved-unit-details",
  ];

  return (
    <div className="w-full">
      <DeveloperNavbar
        navItems={navItems}
        routeList={routeList}
        invertRoutes={false}
      />
      {/* invertRoutes is false so our navbar will be hidden from routeList routes*/}
      {children}
    </div>
  );
};

export default layout;
