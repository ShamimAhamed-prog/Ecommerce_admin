import React, { useState } from "react";
import { useRouter } from "next/navigation";

const ProfessionalDashboardSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const router = useRouter();

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
    if (!collapsed) {
      setActiveDropdown(null); // Close all dropdowns when collapsing
    }
  };

  const toggleDropdown = (index) => {
    if (collapsed) return;
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const handleLogout = () => {
    // Clear all auth tokens
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    // Navigate to login page using useRouter
    router.push("/login");

    // Alternative: Force page reload after clearing tokens
    // window.location.href = "/login";
  };

  const sidebarItems = [
    { icon: "fas fa-tachometer-alt", label: "Dashboard", path: "/admin" },
    { icon: "fas fa-chart-bar", label: "Analytics", path: "/analytics" },
    {
      icon: "fas fa-users",
      label: "Porduct",
      dropdown: true,
      subItems: [
        { label: "All Product", path: "/admin/pages/product/list" },
        { label: "Add Product", path: "/admin/pages/product/add_products" },
      ],
    },
    {
      icon: "fas fa-cog",
      label: "Category",
      dropdown: true,
      subItems: [
        { label: "Add Category", path: "/admin/pages/category/add" },
        { label: "Category List", path: "/admin/pages/category/list" },
      ],
    },
     {
      icon: "fas fa-cog",
      label: "Sub Category",
      dropdown: true,
      subItems: [
        { label: "Add Sub Category", path: "/admin/pages/subCategory/add" },
        { label: "Sub Category List", path: "/admin/pages/subCategory/list" },
      ],
    },

    { icon: "fas fa-file-alt", label: "Reports", path: "/reports" },
    { icon: "fas fa-bell", label: "Notifications", path: "/notifications" },
    { icon: "fas fa-question-circle", label: "Help & Support", path: "/help" },
  ];

  const NavLink = ({ href, children, className = "" }) => (
    <a href={href} className={`no-underline ${className}`}>
      {children}
    </a>
  );

  return (
    <div
      className={`flex flex-col min-h-screen bg-gradient-to-b from-slate-800 to-slate-900 text-white shadow-2xl transition-all duration-300 ease-in-out ${
        collapsed ? "w-[70px]" : "w-[280px]"
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-white/10 min-h-[70px]">
        {!collapsed && (
          <span className="font-bold text-lg text-white tracking-wide">
            Admin Panel
          </span>
        )}
        <button
          onClick={toggleSidebar}
          className="bg-white/10 border border-white/20 rounded-lg text-white w-9 h-9 flex items-center justify-center hover:bg-white/15 hover:scale-105 transition-all duration-200 text-sm"
        >
          <i
            className={`fas ${collapsed ? "fa-angle-right" : "fa-angle-left"}`}
          ></i>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-grow p-2">
        <div className="flex flex-col gap-1">
          {sidebarItems.map((item, idx) =>
            !item.dropdown ? (
              <NavLink
                key={idx}
                href={item.path}
                className="flex items-center p-3 rounded-xl text-white/80 hover:bg-white/8 hover:text-white hover:translate-x-1 transition-all duration-200 text-sm font-medium group"
              >
                <i
                  className={`${item.icon} w-[18px] text-center ${
                    collapsed ? "mr-0" : "mr-3"
                  } text-base`}
                ></i>
                {!collapsed && (
                  <span className="transition-opacity duration-200">
                    {item.label}
                  </span>
                )}
              </NavLink>
            ) : (
              <div key={idx} className="nav-dropdown">
                <div
                  onClick={() => toggleDropdown(idx)}
                  className={`flex items-center justify-between p-3 rounded-xl text-white/80 hover:bg-white/8 hover:text-white hover:translate-x-1 transition-all duration-200 cursor-pointer text-sm font-medium ${
                    activeDropdown === idx ? "bg-white/8" : ""
                  }`}
                >
                  <div className="flex items-center">
                    <i
                      className={`${item.icon} w-[18px] text-center ${
                        collapsed ? "mr-0" : "mr-3"
                      } text-base`}
                    ></i>
                    {!collapsed && <span>{item.label}</span>}
                  </div>
                  {!collapsed && (
                    <i
                      className={`fas fa-chevron-down text-xs transition-transform duration-200 ${
                        activeDropdown === idx ? "rotate-180" : "rotate-0"
                      }`}
                    ></i>
                  )}
                </div>

                {/* Dropdown Content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out mt-1 ${
                    activeDropdown === idx && !collapsed
                      ? "max-h-[200px]"
                      : "max-h-0"
                  }`}
                >
                  <div className="pl-5 flex flex-col gap-0.5">
                    {item.subItems.map((sub, sidx) => (
                      <NavLink
                        key={sidx}
                        href={sub.path}
                        className="flex items-center p-2.5 rounded-lg text-white/70 hover:bg-white/6 hover:text-white/90 hover:translate-x-1.5 transition-all duration-200 text-xs font-normal relative"
                      >
                        <div className="w-1 h-1 rounded-full bg-white/40 mr-3"></div>
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </nav>

      {/* Footer */}
      <div
        className={`p-6 border-t border-white/10 bg-black/10 flex items-center min-h-[70px] ${
          collapsed ? "justify-center" : "justify-between"
        }`}
      >
        {!collapsed ? (
          <>
            <div>
              <div className="text-[11px] text-white/60 mb-1 uppercase tracking-wider">
                Logged in as:
              </div>
              <div className="font-semibold text-sm text-white flex items-center">
                <i className="fas fa-user-circle mr-2 text-base"></i>
                Admin User
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-white/60 hover:text-white transition-colors duration-200 p-2 rounded-md hover:bg-white/10"
              title="Logout"
            >
              <i className="fas fa-sign-out-alt text-sm"></i>
            </button>
          </>
        ) : (
          <div className="relative group">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
              <i className="fas fa-user-circle text-lg text-white"></i>
            </div>
            <button
              onClick={handleLogout}
              className="absolute -top-1 -right-1 w-6 h-6 bg-red-500/80 hover:bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              title="Logout"
            >
              <i className="fas fa-sign-out-alt text-xs text-white"></i>
            </button>
          </div>
        )}
      </div>
      {/* Font Awesome CSS */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
      />
    </div>
  );
};

export default ProfessionalDashboardSidebar;
