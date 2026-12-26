import React, { useState } from "react";
import DonarList from "../donar/DonarList";
import AdminCashEntry from "./AdminCashEntry";
import AdminStatsDashboard from "./AdminStatsDashboard";
import AdminRecordsPanel from "./AdminRecordsPanel";
import { ngoCollections } from "./ngoCollections";

const menuItems = [
  { key: "dashboard", icon: "📊", label: "Dashboard" },
  { key: "donor-list", icon: "👥", label: "Donor List" },
  { key: "donation-entry", icon: "💰", label: "Donation Entry" },
  { key: "children", icon: "👧", label: "Children Records" },
  { key: "employees", icon: "🧑‍🏫", label: "Employee Records" },
  { key: "duties", icon: "📅", label: "Duty Roster" },
  { key: "programs", icon: "🧭", label: "Programs" },
];

export default function AdminDashboard({ onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRecordAdded = () => {
    setRefreshKey((prevKey) => prevKey + 1);
  };

  const handleLogout = () => {
    localStorage.clear();
    delete window.axios?.defaults.headers.common["Authorization"];
    onLogout();
  };

  const getPageTitle = () => {
    const matched = menuItems.find((item) => item.key === activeMenu);
    return matched ? matched.label : "Admin Dashboard";
  };

  const handleMenuSelect = (key) => {
    setActiveMenu(key);
    if (window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="admin-dashboard-wrapper">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? "visible" : ""}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-brand-icon">💚</div>
            <div className="sidebar-brand-copy">
              <div className="sidebar-title">Look4Child CMS</div>
              <div className="sidebar-subtitle">Admin Control</div>
            </div>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            title="Close sidebar"
            aria-label="Close sidebar"
          >
            ×
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Admin menu">
          {menuItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`sidebar-item ${activeMenu === item.key ? "active" : ""}`}
              onClick={() => handleMenuSelect(item.key)}
              title={item.label}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              <span className="sidebar-item-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <span>🚪</span>
            <span className="logout-label">Logout</span>
          </button>
        </div>
      </aside>

      <div className="admin-main-content">
        <header className="admin-top-header">
          <button
            className="hamburger-toggle"
            onClick={() => setSidebarOpen((prev) => !prev)}
            title="Toggle sidebar"
            aria-label="Toggle sidebar"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <h1 className="page-title">{getPageTitle()}</h1>
          <div className="header-right">
            <span className="user-email">
              <span className="live-dot" />
              {localStorage.getItem("adminEmail") || "admin@look4child.ngo"}
            </span>
          </div>
        </header>

        <main className="admin-content-area">
          {activeMenu === "dashboard" && (
            <div className="content-section fade-in">
              <AdminStatsDashboard onNavigate={handleMenuSelect} />
            </div>
          )}

          {activeMenu === "donor-list" && (
            <div className="content-section fade-in">
              <DonarList key={refreshKey} />
            </div>
          )}

          {activeMenu === "donation-entry" && (
            <div className="content-section fade-in">
              <AdminCashEntry onRecordAdded={handleRecordAdded} />
            </div>
          )}

          {activeMenu === "children" && (
            <div className="content-section fade-in">
              <AdminRecordsPanel config={ngoCollections.children} />
            </div>
          )}

          {activeMenu === "employees" && (
            <div className="content-section fade-in">
              <AdminRecordsPanel config={ngoCollections.employees} />
            </div>
          )}

          {activeMenu === "duties" && (
            <div className="content-section fade-in">
              <AdminRecordsPanel config={ngoCollections.duties} />
            </div>
          )}

          {activeMenu === "programs" && (
            <div className="content-section fade-in">
              <AdminRecordsPanel config={ngoCollections.programs} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
