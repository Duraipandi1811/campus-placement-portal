import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/Home.css";

export default function Home() {
  const { user } = useContext(AuthContext) || {};

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Campus Placement Portal</h1>
          <p className="hero-subtitle">
            Connect students with opportunities and build the future workforce
          </p>
          <div className="hero-buttons">
            {!user ? (
              <>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-secondary">
                  Sign In
                </Link>
              </>
            ) : (
              <Link
                to={user.role === "student" ? "/student" : "/admin"}
                className="btn btn-primary"
              >
                Go to Dashboard
              </Link>
            )}
          </div>
        </div>
        <div className="hero-background"></div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <h2 className="section-title">How It Works</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👨‍🎓</div>
              <h3>For Students</h3>
              <p>
                Browse job opportunities, apply to positions that match your
                skills, and track your applications in real-time.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🏢</div>
              <h3>For Companies</h3>
              <p>
                Post job openings, review student applications, and connect with
                top talent from our campus.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>Easy Management</h3>
              <p>
                Manage job postings, applications, and interviews all in one
                centralized platform.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Analytics</h3>
              <p>
                Track placement metrics, application statistics, and monitor
                hiring trends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="section-container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Active Students</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">100+</div>
              <div className="stat-label">Partner Companies</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">2500+</div>
              <div className="stat-label">Job Openings</div>
            </div>

            <div className="stat-card">
              <div className="stat-number">85%</div>
              <div className="stat-label">Placement Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="section-container">
          <h2>Ready to Find Your Next Opportunity?</h2>
          <p>Join thousands of students who have landed their dream jobs</p>
          {!user && (
            <Link to="/register" className="btn btn-primary btn-large">
              Create Your Account Today
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}