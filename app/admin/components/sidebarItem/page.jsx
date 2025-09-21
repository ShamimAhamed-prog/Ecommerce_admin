const sidebarItems = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: "fa-tachometer-alt",
  },
  {
    label: "Users",
    path: "/admin/users",
    icon: "fas fa-users",
  },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: "fas fa-chart-line",
  },
  {
    label: "Settings",
    icon: "fas fa-gear",
    dropdown: true,
    subItems: [
      { label: "Profile Settings", path: "/admin/settings/profile" },
      { label: "Security", path: "/admin/settings/security" },
    ],
  },
];

export default sidebarItems;
