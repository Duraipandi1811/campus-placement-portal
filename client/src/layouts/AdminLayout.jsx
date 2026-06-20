import Navbar from "../components/Navbar";
import "../styles/Layouts.css";

export default function AdminLayout({ children }) {
  return (
    <div className="layout-wrapper">
      <Navbar />
      <div className="admin-layout-container">
        <aside className="admin-sidebar">
          <div className="sidebar-header">
            <h3>🔧 Admin Panel</h3>
          </div>
          <nav className="sidebar-nav">
            <ul>
              <li>
                <a href="#overview" className="nav-link active">
                  📊 Overview
                </a>
              </li>
              <li>
                <a href="#jobs" className="nav-link">
                  💼 Jobs
                </a>
              </li>
              <li>
                <a href="#applications" className="nav-link">
                  📋 Applications
                </a>
              </li>
              <li>
                <a href="#users" className="nav-link">
                  👥 Users
                </a>
              </li>
              <li>
                <a href="#companies" className="nav-link">
                  🏢 Companies
                </a>
              </li>
              <li>
                <a href="#settings" className="nav-link">
                  ⚙️ Settings
                </a>
              </li>
            </ul>
          </nav>
          <div className="sidebar-footer">
            <div className="admin-info">
              <p className="admin-role">Administrator</p>
              <p className="admin-status">🟢 Active</p>
            </div>
          </div>
        </aside>
        <main className="admin-main-content">{children}</main>
      </div>
    </div>
  );
}