import { useState } from "react";
import "../styles/ResumeUpload.css";

export default function ResumeUpload() {
  const [resumes, setResumes] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
  const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

  const validateFile = (file) => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return "File size must be less than 5MB";
    }

    // Check file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return "Only PDF and Word documents are allowed";
    }

    // Check extension
    const fileName = file.name.toLowerCase();
    const isValidExt = ALLOWED_EXTENSIONS.some(ext => fileName.endsWith(ext));
    if (!isValidExt) {
      return "Invalid file extension. Use .pdf, .doc, or .docx";
    }

    return null;
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setUploadError("");

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const handleChange = (e) => {
    setUploadError("");
    const files = e.target.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const processFile = (file) => {
    const error = validateFile(file);
    if (error) {
      setUploadError(error);
      return;
    }

    const newResume = {
      id: Date.now(),
      name: file.name,
      size: (file.size / 1024).toFixed(2),
      type: file.type,
      uploadDate: new Date().toLocaleDateString(),
      uploadTime: new Date().toLocaleTimeString(),
      isPrimary: resumes.length === 0,
    };

    setResumes([...resumes, newResume]);
    setUploadSuccess(`Resume "${file.name}" uploaded successfully!`);

    // Clear success message after 3 seconds
    setTimeout(() => setUploadSuccess(""), 3000);
  };

  const handlePrimaryToggle = (id) => {
    setResumes(
      resumes.map((resume) => ({
        ...resume,
        isPrimary: resume.id === id,
      }))
    );
  };

  const handleDelete = (id) => {
    const resumeToDelete = resumes.find((r) => r.id === id);
    setResumes(resumes.filter((resume) => resume.id !== id));

    // If deleted resume was primary, make the first one primary
    if (resumeToDelete.isPrimary && resumes.length > 1) {
      setResumes((prev) =>
        prev.map((resume, index) => ({
          ...resume,
          isPrimary: index === 0,
        }))
      );
    }
  };

  const getFileIcon = (type) => {
    if (type === "application/pdf") {
      return "📄";
    } else if (type.includes("word")) {
      return "📝";
    }
    return "📋";
  };

  return (
    <div className="resume-upload-container">
      <div className="resume-upload-wrapper">
        <div className="upload-header">
          <h1>📄 Resume Management</h1>
          <p>Upload and manage your resume(s) for job applications</p>
        </div>

        {/* Upload Section */}
        <div className="upload-section">
          <div
            className={`upload-area ${dragActive ? "active" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="upload-icon">📤</div>
            <h3>Drag your resume here</h3>
            <p>or click to browse</p>
            <p className="file-info">Supported: PDF, DOC, DOCX (Max 5MB)</p>
            <input
              type="file"
              id="file-input"
              className="file-input"
              onChange={handleChange}
              accept=".pdf,.doc,.docx"
            />
          </div>

          {/* Upload Status Messages */}
          {uploadError && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>{uploadError}</span>
            </div>
          )}

          {uploadSuccess && (
            <div className="alert alert-success">
              <span className="alert-icon">✅</span>
              <span>{uploadSuccess}</span>
            </div>
          )}
        </div>

        {/* Resumes List Section */}
        {resumes.length > 0 && (
          <div className="resumes-section">
            <h2>Your Resumes ({resumes.length})</h2>
            <div className="resumes-list">
              {resumes.map((resume) => (
                <div key={resume.id} className="resume-card">
                  <div className="resume-info">
                    <div className="resume-header">
                      <div className="resume-icon-name">
                        <span className="resume-icon">{getFileIcon(resume.type)}</span>
                        <div className="resume-details">
                          <h4>{resume.name}</h4>
                          <p>{resume.size} KB</p>
                        </div>
                      </div>
                      {resume.isPrimary && (
                        <span className="primary-badge">Primary</span>
                      )}
                    </div>

                    <div className="resume-meta">
                      <span>Uploaded: {resume.uploadDate} at {resume.uploadTime}</span>
                    </div>
                  </div>

                  <div className="resume-actions">
                    {!resume.isPrimary && (
                      <button
                        className="btn-action btn-primary-resume"
                        onClick={() => handlePrimaryToggle(resume.id)}
                        title="Set as primary resume"
                      >
                        Set Primary
                      </button>
                    )}
                    <a
                      href="#"
                      className="btn-action btn-view"
                      title="Download resume"
                    >
                      Download
                    </a>
                    <button
                      className="btn-action btn-delete"
                      onClick={() => handleDelete(resume.id)}
                      title="Delete resume"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {resumes.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📑</div>
            <h3>No resumes uploaded yet</h3>
            <p>Upload your first resume to get started with job applications</p>
          </div>
        )}

        {/* Tips Section */}
        <div className="tips-section">
          <h3>📋 Resume Tips</h3>
          <ul className="tips-list">
            <li>Use a clear, professional format</li>
            <li>Include your contact information at the top</li>
            <li>Highlight relevant work experience and skills</li>
            <li>Keep it to 1-2 pages for better readability</li>
            <li>Use standard fonts and avoid excessive formatting</li>
            <li>Proofread for spelling and grammar errors</li>
          </ul>
        </div>
      </div>
    </div>
  );
}