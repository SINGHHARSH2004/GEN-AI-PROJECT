import { useState } from "react"
import "../style/interview.scss"

const demoReport = {
  matchScore: 78,
  technicalQuestions: [
    {
      question: "How does the Node.js event loop handle asynchronous work?",
      intention: "Check understanding of Node.js concurrency and non-blocking I/O.",
      answer:
        "The event loop coordinates callbacks and asynchronous operations so Node.js can perform non-blocking I/O on a single JavaScript thread.",
    },
    {
      question: "How would you design a reliable message queue consumer?",
      intention: "Assess understanding of delivery guarantees and failure handling.",
      answer:
        "Use acknowledgements, retry with backoff, idempotent handlers, and a dead-letter strategy for messages that repeatedly fail.",
    },
  ],
  behavioralQuestions: [
    {
      question: "Tell me about a time you had to debug a difficult production issue.",
      intention: "Understand the candidate's approach to investigation and communication.",
      answer:
        "Describe the symptoms, how you narrowed down the cause, the fix you applied, and what you changed to prevent a repeat.",
    },
  ],
  skillGaps: [
    { skill: "Redis", severity: "medium" },
    { skill: "Message queue", severity: "high" },
    { skill: "Event loop", severity: "low" },
  ],
  preparationPlan: [
    {
      day: 1,
      focus: "Node.js fundamentals",
      tasks: [
        "Review the event loop and asynchronous patterns.",
        "Practice explaining promises, async/await, and error handling.",
      ],
    },
    {
      day: 2,
      focus: "Caching and messaging",
      tasks: [
        "Review Redis data structures and common caching strategies.",
        "Study message delivery, retries, and dead-letter queues.",
      ],
    },
  ],
}

function Interview({ report = demoReport }) {
  const [activeSection, setActiveSection] = useState("technical")
  const technicalQuestions = report?.technicalQuestions ?? []
  const behavioralQuestions = report?.behavioralQuestions ?? []
  const preparationPlan = report?.preparationPlan ?? []
  const skillGaps = report?.skillGaps ?? []
  const matchScore = report?.matchScore
  const sectionOptions = [
    { id: "technical", label: "Technical questions", count: technicalQuestions.length },
    { id: "behavioral", label: "Behavioral questions", count: behavioralQuestions.length },
    { id: "roadmap", label: "Road map", count: preparationPlan.length },
  ]

  return (
    <main className="interview-results">
      <div className="results-shell">
        <aside className="results-sidebar" aria-label="Interview report sections">
          <div className="sidebar-brand">
            <span className="brand-mark" aria-hidden="true">IP</span>
            <div>
              <strong>Interview Plan</strong>
              <span>Personalized strategy</span>
            </div>
          </div>

          <nav className="section-nav">
            {sectionOptions.map((section) => (
              <button
                className={activeSection === section.id ? "is-active" : ""}
                type="button"
                key={section.id}
                aria-pressed={activeSection === section.id}
                onClick={() => setActiveSection(section.id)}
              >
                <span className="nav-indicator" />
                {section.label}
                <span className="nav-count">{section.count}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-caption">
            <span className="status-dot" />
            Your report is ready
          </div>
        </aside>

        <section className="report-main" aria-label="Interview preparation report">
          <header className="report-header">
            <div>
              <span className="eyebrow">YOUR PERSONALIZED REPORT</span>
              <h1>Interview strategy</h1>
              <p>Review your questions and follow the preparation roadmap.</p>
            </div>
            {typeof matchScore === "number" && (
              <div className="match-score" aria-label={`Match score ${matchScore} percent`}>
                <span>Match score</span>
                <strong>{matchScore}<small>%</small></strong>
              </div>
            )}
          </header>

          <div className="report-sections" aria-live="polite">
            {activeSection === "technical" && (
              <section className="report-section" id="technical-questions">
              <div className="content-section-heading">
                <span className="section-icon" aria-hidden="true">01</span>
                <div>
                  <h2>Technical questions</h2>
                  <p>Practice explaining your thinking clearly.</p>
                </div>
              </div>
              {technicalQuestions.length ? (
                <div className="question-list">
                  {technicalQuestions.map((item, index) => (
                    <article className="question-card" key={`technical-${index}`}>
                      <span className="question-number">QUESTION {String(index + 1).padStart(2, "0")}</span>
                      <h3>{item.question}</h3>
                      <p className="question-intention">
                        <strong>What this tests</strong>
                        {item.intention}
                      </p>
                      <details>
                        <summary>Review a suggested answer</summary>
                        <p>{item.answer}</p>
                      </details>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="empty-section">Technical questions will appear here.</p>
              )}
              </section>
            )}

            {activeSection === "behavioral" && (
              <section className="report-section" id="behavioral-questions">
              <div className="content-section-heading">
                <span className="section-icon" aria-hidden="true">02</span>
                <div>
                  <h2>Behavioral questions</h2>
                  <p>Prepare examples from your own experience.</p>
                </div>
              </div>
              {behavioralQuestions.length ? (
                <div className="question-list">
                  {behavioralQuestions.map((item, index) => (
                    <article className="question-card" key={`behavioral-${index}`}>
                      <span className="question-number">QUESTION {String(index + 1).padStart(2, "0")}</span>
                      <h3>{item.question}</h3>
                      <p className="question-intention">
                        <strong>What this tests</strong>
                        {item.intention}
                      </p>
                      <details>
                        <summary>Review a suggested answer</summary>
                        <p>{item.answer}</p>
                      </details>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="empty-section">Behavioral questions will appear here.</p>
              )}
              </section>
            )}

            {activeSection === "roadmap" && (
              <section className="report-section" id="roadmap">
              <div className="content-section-heading">
                <span className="section-icon" aria-hidden="true">03</span>
                <div>
                  <h2>Preparation road map</h2>
                  <p>A focused plan to guide your next steps.</p>
                </div>
              </div>
              {preparationPlan.length ? (
                <ol className="roadmap-list">
                  {preparationPlan.map((day) => (
                    <li className="roadmap-card" key={`day-${day.day}`}>
                      <span className="day-label">DAY {day.day}</span>
                      <div>
                        <h3>{day.focus}</h3>
                        <ul>
                          {(day.tasks ?? []).map((task, index) => (
                            <li key={`task-${day.day}-${index}`}>{task}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="empty-section">Your preparation roadmap will appear here.</p>
              )}
              </section>
            )}
          </div>
        </section>

        <aside className="skills-sidebar" aria-labelledby="skill-gaps-heading">
          <div className="skills-heading">
            <div>
              <span className="eyebrow">FOCUS AREAS</span>
              <h2 id="skill-gaps-heading">Skill gaps</h2>
            </div>
            <span className="skills-count">{skillGaps.length}</span>
          </div>
          <p className="skills-description">
            Topics to strengthen before your interview.
          </p>

          {skillGaps.length ? (
            <ul className="skill-list">
              {skillGaps.map((gap, index) => (
                <li className="skill-item" key={`${gap.skill}-${index}`}>
                  <span className="skill-name">{gap.skill}</span>
                  {gap.severity && (
                    <span className={`severity severity-${gap.severity.toLowerCase()}`}>
                      {gap.severity}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-skills">No skill gaps to show yet.</p>
          )}

          <div className="skills-tip">
            <span aria-hidden="true">✦</span>
            <p>Use your roadmap to work through these topics one day at a time.</p>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default Interview
