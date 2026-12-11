import "../style/home.scss"
import { useEffect, useRef, useState } from "react"
import { useInterview } from "../hooks/useInterview.js"
import { useNavigate } from "react-router"

function Home() {
  const { loading, generateReport, getReports, reports } = useInterview()
  const [jobDescription, setJobDescription] = useState("")
  const [selfDescription, setSelfDescription] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const resumeInputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    getReports().catch(error => {
      setErrorMessage(
        error.response?.data?.message || error.message || "Could not load recent interview plans."
      )
    })
  }, [getReports])

  const handleGenerateReport = async () => {
    setErrorMessage("")
    const resumeFile = resumeInputRef.current?.files?.[0]

    if (!jobDescription.trim()) {
      setErrorMessage("Enter the target job description.")
      return
    }

    if (!resumeFile && !selfDescription.trim()) {
      setErrorMessage("Upload a PDF resume or enter a self-description.")
      return
    }

    if (resumeFile && resumeFile.size > 3 * 1024 * 1024) {
      setErrorMessage("The PDF resume must be 3 MB or smaller.")
      return
    }

    try {
      const report = await generateReport({ jobDescription, selfDescription, resumeFile })
      navigate(`/interview/${report._id}`)
    } catch (error) {
      const serverError = error.response?.data
      setErrorMessage(
        serverError?.stage
          ? `${serverError.message} (stage: ${serverError.stage})`
          : serverError?.message || error.message || "Could not generate the interview strategy."
      )
    }
  }

  if (loading) {
    return (
      <main className="interview-page loading-screen">
        <h1>Generating your interview strategy...</h1>
      </main>
    )
  }

  return (
    <main className="interview-page">
      <header className="page-heading">
        <h1>
          Create Your Custom <span>Interview Plan</span>
        </h1>
        <p>
          Let our AI analyze the job requirements and your unique profile to build a
          <br className="desktop-break" /> winning strategy.
        </p>
      </header>

      <section className="interview-card" aria-label="Interview plan details">
        <div className="interview-fields">
          <section className="job-section">
            <div className="section-heading">
              <h2>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
                  <path d="M5.5 2v3M10.5 2v3" />
                </svg>
                Target Job Description
              </h2>
              <span className="tag required-tag">Required</span>
            </div>
            <div className="job-textarea-wrap">
              <textarea
                onChange={(e) => setJobDescription(e.target.value)}
                id="jobDescription"
                name="jobDescription"
                maxLength={5000}
                placeholder={"Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design..."}
              />
              <span className="character-count" aria-hidden="true">
                0 / 5000 chars
              </span>
            </div>
          </section>

          <section className="profile-section">
            <div className="section-heading profile-heading">
              <h2>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="8" cy="4.5" r="2" />
                  <path d="M3.5 13c.3-2.2 2-3.5 4.5-3.5s4.2 1.3 4.5 3.5z" />
                </svg>
                Your Profile
              </h2>
            </div>

            <div className="upload-section">
              <div className="upload-label-row">
                <label htmlFor="resume">Upload Resume (optional)</label>
                <span className="tag best-results-tag">Best Results</span>
              </div>
              <label className="upload-dropzone" htmlFor="resume">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.5 18.5h-2a4 4 0 0 1-.2-8 6.8 6.8 0 0 1 13.2 1.4 3.4 3.4 0 0 1-.5 6.6h-1.5M12 19V11m0 0-3 3m3-3 3 3" />
                </svg>
                <span className="upload-primary">Click to upload or drag &amp; drop</span>
                <span className="upload-secondary">PDF only (Max 3MB)</span>
              </label>
              <input
                className="visually-hidden"
                ref={resumeInputRef}
                type="file"
                name="resume"
                id="resume"
                accept=".pdf,application/pdf"
              />
            </div>

            <div className="or-divider">
              <span>OR</span>
            </div>

            <div className="description-section">
              <label htmlFor="selfDescription">Quick Self-Description</label>
              <textarea
                onChange={(e) => setSelfDescription(e.target.value)}
                id="selfDescription"
                name="selfDescription"
                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
              />
            </div>

            <aside className="info-note">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" />
                <path d="M8 7v4M8 4.7v.1" />
              </svg>
              <p>
                Either a <strong>Resume</strong> or a <strong>Self Description</strong> is
                required to generate a personalized plan.
              </p>
            </aside>
            {errorMessage && (
              <p className="form-error" role="alert">
                {errorMessage}
              </p>
            )}
          </section>
        </div>

        <footer className="card-footer">
          <p>AI-Powered Strategy Generation · Approx 30s</p>
          <button
            onClick={handleGenerateReport}
            className="generate-button"
            type="button"
            disabled={loading}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m8 1.5 1.8 4 4.4.5-3.3 2.9.9 4.3L8 11l-3.8 2.2.9-4.3-3.3-2.9 4.4-.5z" />
            </svg>
            Generate My Interview Strategy
          </button>
        </footer>
      </section>

            {reports.length>0 && (
              <section className="recent-reports">
                <h2>My Recent Interview Plans</h2>
                <ul className="report-list">
                  {reports.map(report=>(
                    <li key={report._id} className="report-item" onClick={()=>navigate(`/interview/${report._id}`)}>
                      <h3>{report.title || 'untitled position'}</h3>
                      <p className="report-meta">
                        Generated on {new Date(report.createdAt).toLocaleDateString()}
                      </p>
                      <p className={`match-score ${report.matchScore>=80 ?'score-high':report.matchScore>=60 ? 'score-mid' :'score-low'}`}>
                        Match Score: {report.matchScore}%
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
      <nav className="page-links" aria-label="Footer">
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms of Service</a>
        <a href="#help">Help Center</a>
      </nav>
    </main>
  )
}

export default Home
