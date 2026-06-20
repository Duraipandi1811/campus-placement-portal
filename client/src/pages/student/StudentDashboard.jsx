import { useState } from "react";
import "../../styles/StudentDashboard.css";

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [savedJobs, setSavedJobs] = useState([]);

  const studentStats = {
    appliedJobs: 8,
    viewedJobs: 24,
    savedJobs: savedJobs.length,
    interviews: 2,
  };

  const availableJobs = [
    {
      id: 1,
      title: "Software Engineer",
      company: "Tech Corp",
      location: "New York",
      salary: "$80K - $120K",
      description: "Build scalable software solutions...",
      isSaved: savedJobs.some(j => j.id === 1),
    },
    {
      id: 2,
      title: "Data Scientist",
      company: "Data Inc",
      location: "San Francisco",
      salary: "$100K - $150K",
      description: "Work with large datasets and ML...",
      isSaved: savedJobs.some(j => j.id === 2),
    },
    {
      id: 3,
      title: "Frontend Developer",
      company: "Web Solutions",
      location: "Remote",
      salary: "$70K - $110K",
      description: "Create beautiful user interfaces...",
      isSaved: savedJobs.some(j => j.id === 3),
    },
    {
      id: 4,
      title: "Product Manager",
      company: "Startup Hub",
      location: "Boston",
      salary: "$90K - $140K",
      description: "Lead product strategy and vision...",
      isSaved: savedJobs.some(j => j.id === 4),
    },
  ];

  const myApplications = [
    {
      id: 1,
      jobTitle: "Software Engineer",
      company: "Tech Corp",
      status: "under-review",
      appliedDate: "2024-01-15",
      message: "Your application is under review",
    },
    {
      id: 2,
      jobTitle: "Frontend Developer",
      company: "Web Solutions",
      status: "shortlisted",
      appliedDate: "2024-01-10",
      message: "Congratulations! You've been shortlisted for an interview",
    },
    {
      id: 3,
      jobTitle: "Data Scientist",
      company: "Data Inc",
      status: "rejected",
      appliedDate: "2024-01-05",
      message: "Unfortunately, you weren't selected for this role",
    },
  ];

  const upcomingInterviews = [
    {
      id: 1,
      company: "Web Solutions",
      jobTitle: "Frontend Developer",
      date: "2024-01-25",
      time: "10:00 AM",
      type: "Technical Interview",
    },
    {
      id: 2,
      company: "Tech Corp",
      jobTitle: "Software Engineer",
      date: "2024-01-28",
      time: "2:00 PM",
      type: "HR Round",
    },
  ];

  const handleSaveJob = (jobId) => {
    const job = availableJobs.find(j => j.id === jobId);
    if (savedJobs.find(j => j.id === jobId)) {
      setSavedJobs(savedJobs.filter(j => j.id !== jobId));
    } else {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "shortlisted":
        return "status-green";
      case "under-review":
        return "status-blue";
      case "rejected":
        return "status-red";
      case "interview":
        return "status-yellow";
      default:
        return "status-gray";
    }
  };

  return (
    <div className="student-dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>👨‍🎓 Student Dashboard</h1>
          <p>Discover opportunities and manage your applications</p>
        </div>
        <div className="upload-resume-btn">
          <a href="/resume-upload" className="btn-upload">📤 Upload Resume</a>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="dashboard-tabs">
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
          💼 Available Jobs
        </button>
        <button
          className={`tab-btn ${activeTab === "applications" ? "active" : ""}`}
          onClick={() => setActiveTab("applications")}
        >
          📋 My Applications ({studentStats.appliedJobs})
        </button>
        <button
          className={`tab-btn ${activeTab === "saved" ? "active" : ""}`}
          onClick={() => setActiveTab("saved")}
        >
          ❤️ Saved Jobs ({savedJobs.length})
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="tab-content">
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📨</div>
              <div className="stat-content">
                <h3>Applications</h3>
                <p className="stat-number">{studentStats.appliedJobs}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">👁️</div>
              <div className="stat-content">
                <h3>Viewed Jobs</h3>
                <p className="stat-number">{studentStats.viewedJobs}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">❤️</div>
              <div className="stat-content">
                <h3>Saved Jobs</h3>
                <p className="stat-number">{studentStats.savedJobs}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🎤</div>
              <div className="stat-content">
                <h3>Interviews</h3>
                <p className="stat-number">{studentStats.interviews}</p>
              </div>
            </div>
          </div>

          {/* Upcoming Interviews */}
          {upcomingInterviews.length > 0 && (
            <div className="upcoming-interviews">
              <h2>📅 Upcoming Interviews</h2>
              <div className="interviews-grid">
                {upcomingInterviews.map((interview) => (
                  <div key={interview.id} className="interview-card">
                    <div className="interview-header">
                      <h3>{interview.company}</h3>
                      <span className="interview-type">{interview.type}</span>
                    </div>
                    <p className="interview-job">{interview.jobTitle}</p>
                    <div className="interview-details">
                      <span>📅 {interview.date}</span>
                      <span>🕒 {interview.time}</span>
                    </div>
                    <button className="btn-action btn-primary">
                      Join Interview
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Applications */}
          <div className="recent-applications">
            <h2>Recent Applications</h2>
            <div className="applications-list-overview">
              {myApplications.slice(0, 3).map((app) => (
                <div key={app.id} className="app-item">
                  <div className="app-info">
                    <h4>{app.jobTitle}</h4>
                    <p>{app.company}</p>
                    <span className="app-date">Applied: {app.appliedDate}</span>
                  </div>
                  <div className={`status-badge ${getStatusColor(app.status)}`}>
                    {app.status.replace("-", " ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Available Jobs Tab */}
      {activeTab === "jobs" && (
        <div className="tab-content">
          <div className="section-header">
            <h2>Available Job Opportunities</h2>
            <input
              type="text"
              placeholder="Search jobs..."
              className="search-input"
            />
          </div>

          <div className="jobs-grid">
            {availableJobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h3>{job.title}</h3>
                  <button
                    className={`btn-save ${job.isSaved ? "saved" : ""}`}
                    onClick={() => handleSaveJob(job.id)}
                  >
                    {job.isSaved ? "❤️" : "🤍"}
                  </button>
                </div>

                <div className="job-company">
                  <p className="company-name">{job.company}</p>
                  <span className="job-location">📍 {job.location}</span>
                </div>

                <p className="job-salary">{job.salary}</p>
                <p className="job-description">{job.description}</p>

                <div className="job-actions">
                  <button className="btn-action btn-view">View Details</button>
                  <button className="btn-action btn-apply">Apply Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Applications Tab */}
      {activeTab === "applications" && (
        <div className="tab-content">
          <div className="section-header">
            <h2>My Job Applications</h2>
            <select className="filter-select">
              <option>All Applications</option>
              <option>Under Review</option>
              <option>Shortlisted</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="applications-cards">
            {myApplications.map((app) => (
              <div key={app.id} className="application-detail-card">
                <div className="app-detail-header">
                  <div className="app-detail-info">
                    <h3>{app.jobTitle}</h3>
                    <p>{app.company}</p>
                  </div>
                  <div className={`status-badge-large ${getStatusColor(app.status)}`}>
                    {app.status.replace("-", " ")}
                  </div>
                </div>

                <p className="app-message">💬 {app.message}</p>

                <div className="app-meta">
                  <span>📅 Applied on {app.appliedDate}</span>
                </div>

                <div className="app-detail-actions">
                  <button className="btn-action btn-view">View Job</button>
                  <button className="btn-action btn-message">Contact Company</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Saved Jobs Tab */}
      {activeTab === "saved" && (
        <div className="tab-content">
          <div className="section-header">
            <h2>Saved Jobs ({savedJobs.length})</h2>
          </div>

          {savedJobs.length > 0 ? (
            <div className="jobs-grid">
              {savedJobs.map((job) => (
                <div key={job.id} className="job-card">
                  <div className="job-header">
                    <h3>{job.title}</h3>
                    <button
                      className="btn-save saved"
                      onClick={() => handleSaveJob(job.id)}
                    >
                      ❤️
                    </button>
                  </div>

                  <div className="job-company">
                    <p className="company-name">{job.company}</p>
                    <span className="job-location">📍 {job.location}</span>
                  </div>

                  <p className="job-salary">{job.salary}</p>
                  <p className="job-description">{job.description}</p>

                  <div className="job-actions">
                    <button className="btn-action btn-view">View Details</button>
                    <button className="btn-action btn-apply">Apply Now</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">❤️</div>
              <h3>No saved jobs yet</h3>
              <p>Save jobs to view them later</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}