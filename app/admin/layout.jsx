"use client";

import Sidebar from "./components/sidebar/page";

export default function AdminLayout({ children }) {
  return (
    <div id="layoutSidenav">
      {/* Sidebar */}
      <div id="layoutSidenav_nav">
        <Sidebar />
      </div>

      {/* Content */}
      <div id="layoutSidenav_content">
        {children}
      </div>
    </div>
  );
}
