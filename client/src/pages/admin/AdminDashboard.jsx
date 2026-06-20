import { useState } from "react";
import "../../styles/AdminDashboard.css";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [jobs, setJobs] = useState([
    { id: 1, title: "Software Engineer", company: "Tech Corp", location: "New York", applications: 45, status: "active" },
    { id: 2, title: "Data Scientist", company: "Data Inc", location: "San Francisco", applications: 32, status: "active" },
    { id: 3, title: "Product Manager", company: "Startup Hub", location: "Remote", applications: 28, status: "closed" },
  ]);

  const [applications, setApplications] = useState([
    { id: 1, studentName: "John Doe", jobTitle: "Software Engineer", status: "pending", appliedDate: "2024-01-15" },
    { id: 2, studentName: "Jane Smith", jobTitle: "Data Scientist", status: "reviewed", appliedDate: "2024-01-14" },
    { id: 3, studentName: "Mike Johnson", jobTitle: "Software Engineer", status: "shortlisted", appliedDate: "2024-01-13" },
    { id: 4, studentName: "Sarah Williams", jobTitle: "Product Manager", status: "rejected", appliedDate: "2024-01-12" },
  ]);

  const [users] = useState([
    { id: 1, name: "Admin User", email: "admin@example.com", role: "admin", joinDate: "2023-01-01" },
    { id: 2, name: "Company A", email: "company@example.com", role: "company", joinDate: "2023-06-15" },
  ]);

  const stats = {
    totalJobs: jobs.length,
    activeJobs: jobs.filter(j => j.status === "active").length,
    totalApplications: applications.length,
    pendingApplications: applications.filter(a => a.status === "pending").length,
    totalUsers: users.length,
    totalCompanies: 15,
  };

  const handleStatusChange = (appId, newStatus) => {
    setApplications(
      applications.map((app) =>
        app.id === appId ? { ...app, status: newStatus } : app
      )
    );
  };

  const handleDeleteJob = (jobId) => {
    setJobs(jobs.filter((job) => job.id !== jobId));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
      case "shortlisted":
        return "status-green";
      case "pending":
        return "status-yellow";
      case "reviewed":
        return "status-blue";
      case "rejected":
      case "closed":
        return "status-red";
      default:
        return "status-gray";
    }
  };

  return (
    <div className="admin-dashboard-container">
      <div className="admin-header">
        <h1>🏢 Admin Dashboard</h1>
        <p>Manage jobs, applications, and platform activities</p>
      </div>

      {/* Navigation Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          📊 Overview
        </button>
        <button
          className={`tab-btn ${activeTab === "jobs" ? "active" : ""}`}
          onClick={() => setActiveTab("jobs")}
        >
          💼 Jobs ({jobs.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "applications" ? "active" : ""}`}
          onClick={() => setActiveTab("applications")}
        >
          📋 Applications ({applications.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          👥 Users ({users.length})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="tab-content">
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">💼</div>
              <div className="stat-content">
                <h3>Total Jobs</h3>
                <p className="stat-number">{stats.totalJobs}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <h3>Active Jobs</h3>
                <p className="stat-number">{stats.activeJobs}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📨</div>
              <div className="stat-content">
                <h3>Total Applications</h3>
                <p className="stat-number">{stats.totalApplications}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">⏳</div>
              <div className="stat-content">
                <h3>Pending Review</h3>
                <p className="stat-number">{stats.pendingApplications}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3>Total Users</h3>
                <p className="stat-number">{stats.totalUsers}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🏢</div>
              <div className="stat-content">
                <h3>Companies</h3>
                <p className="stat-number">{stats.totalCompanies}</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              <button className="action-btn">
                <span className="action-icon">➕</span>
                Post New Job
              </button>
              <button className="action-btn">
                <span className="action-icon">📊</span>
                View Analytics
              </button>
              <button className="action-btn">
                <span className="action-icon">📧</span>
                Send Notifications
              </button>
              <button className="action-btn">
                <span className="action-icon">⚙️</span>
                Platform Settings
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="recent-activity">
            <h2>Recent Applications</h2>
            <div className="activity-list">
              {applications.slice(0, 5).map((app) => (
                <div key={app.id} className="activity-item">
                  <div className="activity-info">
                    <h4>{app.studentName}</h4>
                    <p>{app.jobTitle}</p>
                    <span className="activity-date">{app.appliedDate}</span>
                  </div>
                  <div className={`status-badge ${getStatusColor(app.status)}`}>
                    {app.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Jobs Tab */}
      {activeTab === "jobs" && (
        <div className="tab-content">
          <div className="section-header">
            <h2>Job Postings</h2>
            <button className="btn-create">➕ Post New Job</button>
          </div>

          <div className="jobs-table-container">
            <table className="jobs-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Applications</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td className="job-title">{job.title}</td>
                    <td>{job.company}</td>
                    <td>{job.location}</td>
                    <td>
                      <span className="app-count">{job.applications}</span>
                    </td>
                    <td>
                      <div className={`status-badge ${getStatusColor(job.status)}`}>
                        {job.status}
                      </div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-small btn-view">View</button>
                        <button className="btn-small btn-edit">Edit</button>
                        <button
                          className="btn-small btn-delete"
                          onClick={() => handleDeleteJob(job.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Applications Tab */}
      {activeTab === "applications" && (
        <div className="tab-content">
          <div className="section-header">
            <h2>Job Applications</h2>
            <select className="filter-select">
              <option>All Status</option>
              <option>Pending</option>
              <option>Reviewed</option>
              <option>Shortlisted</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="applications-list">
            {applications.map((app) => (
              <div key={app.id} className="application-card">
                <div className="app-header">
                  <div className="app-student-info">
                    <h3>{app.studentName}</h3>
                    <p>{app.jobTitle}</p>
                  </div>
                  <div className={`status-badge ${getStatusColor(app.status)}`}>
                    {app.status}
                  </div>
                </div>

                <div className="app-meta">
                  <span>Applied: {app.appliedDate}</span>
                </div>

                <div className="app-actions">
                  <button className="btn-small btn-view">View Resume</button>
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <button className="btn-small btn-delete">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === "users" && (
        <div className="tab-content">
          <div className="section-header">
            <h2>Platform Users</h2>
            <button className="btn-create">➕ Add User</button>
          </div>

          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Join Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="role-badge">{user.role}</span>
                    </td>
                    <td>{user.joinDate}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-small btn-view">View</button>
                        <button className="btn-small btn-edit">Edit</button>
                        <button className="btn-small btn-delete">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}