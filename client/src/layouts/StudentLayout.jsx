import Navbar from "../components/Navbar";
import "../styles/Layouts.css";

export default function StudentLayout({ children }) {
  return (
    <div className="layout-wrapper">
      <Navbar />
      <div className="student-layout-container">
        <aside className="student-sidebar">
          <div className="sidebar-header">
            <h3>📚 Student Panel</h3>
          </div>
          <nav className="sidebar-nav">
            <ul>
              <li>
                <a href="#dashboard" className="nav-link active">
                  📊 Dashboard
                </a>
              </li>
              <li>
                <a href="#jobs" className="nav-link">
                  💼 Job Opportunities
                </a>
              </li>
              <li>
                <a href="#applications" className="nav-link">
                  📋 My Applications
                </a>
              </li>
              <li>
                <a href="#resume" className="nav-link">
                  📄 Resume
                </a>
              </li>
              <li>
                <a href="#interviews" className="nav-link">
                  🎤 Interviews
                </a>
              </li>
              <li>
                <a href="#profile" className="nav-link">
                  👤 Profile
                </a>
              </li>
            </ul>
          </nav>
          <div className="sidebar-footer">
            <div className="student-info">
              <p className="student-name">Student Account</p>
              <p className="student-status">🟢 Active</p>
            </div>
          </div>
        </aside>
        <main className="student-main-content">{children}</main>
      </div>
    </div>
  );
}