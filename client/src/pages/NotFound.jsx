import { Link } from "react-router-dom";
import "../styles/NotFound.css";

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1 className="error-title">Page Not Found</h1>
        <p className="error-description">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="error-illustration">
          <div className="illustration-icon">🔍</div>
        </div>

        <div className="error-actions">
          <Link to="/" className="btn btn-primary">
            Go Back Home
          </Link>
          <Link to="/student" className="btn btn-secondary">
            Visit Dashboard
          </Link>
        </div>

        <div className="error-suggestions">
          <h3>Here are some helpful links:</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
            <li>
              <a href="mailto:support@campusplacements.com">Contact Support</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Decorative Background */}
      <div className="not-found-background"></div>
    </div>
  );
}