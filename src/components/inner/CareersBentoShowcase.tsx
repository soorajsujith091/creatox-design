"use client";

import React, { useState, useRef, useEffect, FormEvent } from "react";
import { ArrowUpRight, Fingerprint, CheckCircle2, Upload } from "lucide-react";
import { sendEmailJs } from "@/lib/emailjs";
import "./careers-showcase.css";

const departments = [
  { id: "all", label: "All" },
  { id: "business", label: "Business & Accounts" },
  { id: "video", label: "Video" },
  { id: "social-media", label: "Social Media" },
  { id: "digital-marketing", label: "Digital Marketing" },
] as const;

type Department = typeof departments[number]["id"];
interface JobItem {
  id: string;
  title: string;
  experience?: string;
  department: Exclude<Department, "all">;
}

const JOBS_DATA: JobItem[] = [
  { id: "business-development-executive", title: "Business Development Executive", department: "business" },
  { id: "social-media-copywriter", title: "Social Media Copywriter", department: "social-media" },
  { id: "account-manager", title: "Account Manager", department: "business" },
  { id: "sr-video-editor", title: "Senior Video Editor", experience: "2+ years experience", department: "video" },
  { id: "video-editor", title: "Video Editor", experience: "6 months to 1 year experience", department: "video" },
  { id: "digital-marketing-intern", title: "Digital Marketing Intern", experience: "Internship", department: "digital-marketing" },
  { id: "social-media-exec", title: "Social Media Executive", experience: "1+ years experience", department: "social-media" },
];

export function CareersBentoShowcase() {
  const [activeFilter, setActiveFilter] = useState<Department>("all");
  const [selectedRole, setSelectedRole] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const wrapperRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const applySectionRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver driven scroll reveal mechanics
  useEffect(() => {
    const root = wrapperRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    root.classList.add("careers-motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.1,
      }
    );

    const revealElements = root.querySelectorAll(".fade-up");
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("careers-motion-ready");
    };
  }, []);

  const filteredJobs = JOBS_DATA.filter((job) => {
    if (activeFilter === "all") return true;
    return job.department === activeFilter;
  });

  const handleJobSelect = (jobTitle: string) => {
    setSelectedRole(jobTitle);
    if (applySectionRef.current) {
      applySectionRef.current.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setStatusMessage("");

    const formData = new FormData(formRef.current);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      service: `Career Application: ${formData.get("role") || selectedRole || "General Application"}`,
      message: [String(formData.get("message") || ""), formData.get("portfolio") ? "Portfolio / CV: " + formData.get("portfolio") : ""].filter(Boolean).join("\n\n"),
      website: String(formData.get("website") || ""),
    };

    try {
      const cv = formData.get("cv");
      const requestBody = new FormData();
      if (cv instanceof File && cv.size > 0) {
        if (!cv.name.toLowerCase().endsWith(".pdf") || cv.size > 2 * 1024 * 1024) {
          throw new Error("Please upload a PDF CV no larger than 2 MB.");
        }
        requestBody.set("cv", cv);
      }
      await sendEmailJs("career", {
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        service: payload.service,
        role: String(formData.get("role") || selectedRole || "General Application"),
        portfolio: String(formData.get("portfolio") || ""),
        message: payload.message,
      }, cv instanceof File ? cv : null);
      Object.entries(payload).forEach(([key, value]) => requestBody.set(key, value));
      try {
        const res = await fetch("/api/leads/", { method: "POST", body: requestBody });
        if (!res.ok) console.warn("Career email sent, but lead storage returned an error.");
      } catch {
        console.warn("Career email sent, but lead storage is unavailable.");
      }

      setSubmitStatus("success");
      setStatusMessage("Thank you! Your application has been received. Our team will review your portfolio and get in touch.");
      formRef.current.reset();
      setSelectedRole("");
    } catch (err) {
      setSubmitStatus("error");
      setStatusMessage(
        (err as Error).message || "Unable to send right now. Please email us directly at hello@creatoxdesigns.com"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div ref={wrapperRef} className="careers-bento-wrapper">
      {/* =========================================================================
          SECTION 2: OPPORTUNITIES - FILTERABLE JOBS LIST
      ========================================================================= */}
      <section className="careers-section" id="open-roles">
        <div className="careers-container">
          <div className="careers-header-block fade-up">
            <span className="careers-tag-eyebrow">OPPORTUNITIES</span>
          </div>

          <div className="careers-opportunities-grid">
            {/* Left Col: Title & Department Filter Pills */}
            <div className="opportunities-sidebar fade-up">
              <h2 className="careers-main-title">Find your place.</h2>

              <div className="filter-pills-group" role="group" aria-label="Filter job openings by department">
                {departments.map(department => (
                  <button
                    key={department.id}
                    type="button"
                    aria-pressed={activeFilter === department.id}
                    onClick={() => setActiveFilter(department.id)}
                    className={`filter-pill ${activeFilter === department.id ? "is-active" : ""}` }
                  >
                    {department.label}
                  </button>
                ))}
              </div>
              
            </div>

            {/* Right Col: Top Explanation & Job Items */}
            <div className="opportunities-content fade-up">
              <p className="opportunities-lead-text">
                Explore the roles below. Get in touch with our team to confirm current availability and share your portfolio.
              </p>

              <p className="careers-results" role="status">{filteredJobs.length} {filteredJobs.length === 1 ? "opening" : "openings"}</p>
              <div className="jobs-stack-list">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    role="button"
                    tabIndex={0}
                    onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); handleJobSelect(job.title); } }}
                    onClick={() => handleJobSelect(job.title)}
                    className="job-item-card group"
                    title={`Apply for ${job.title}`}
                  >
                    <div className="card-laser-glow" />
                    <div className="job-meta-wrap">
                      <h3 className="job-role-title">{job.title}</h3>
                      <span className="job-experience-badge">{job.experience ?? departments.find(department => department.id === job.department)?.label}</span>
                    </div>

                    <span className="job-apply-label">Apply now</span>
                    <div className="job-arrow-circle">
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </div>
                  </div>
                ))}

                {filteredJobs.length === 0 && (
                  <div className="no-jobs-card">
                    <p>No active openings currently under this department. Feel free to submit an open application below.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: WHY CREATOX - BENTO GRID CULTURE
      ========================================================================= */}
      <section className="careers-section">
        <div className="careers-container">
          <div className="careers-header-block fade-up">
            <span className="careers-tag-eyebrow">WHY CREATOX</span>
            <h2 className="careers-main-title">Create boldly. Grow together.</h2>
          </div>

          <div className="careers-bento-grid">
            {/* Left Column */}
            <div className="careers-bento-col">
              {/* Card 01 - Creative Freedom (Tall Spotlight) */}
              <div className="careers-bento-card card-spotlight fade-up">
                <div className="card-laser-glow" />
                <div className="card-icon-pill">
                  <Fingerprint size={24} className="card-icon-svg" />
                </div>
                <div className="card-content-bottom">
                  <h3 className="card-title-lg">Creative freedom</h3>
                  <p className="card-desc">Original thinking and space to do your best work.</p>
                </div>
              </div>

              {/* Card 03 - Growth & Learning */}
              <div className="careers-bento-card card-standard fade-up">
                <div className="card-laser-glow" />
                <div className="card-header-row">
                  <h3 className="card-title-md">Growth & learning</h3>
                  <span className="card-number-tag">03</span>
                </div>
                <p className="card-desc">Learn continuously alongside a team of creative specialists.</p>
              </div>
            </div>

            {/* Right Column */}
            <div className="careers-bento-col">
              {/* Card 02 - Flexible Work Culture */}
              <div className="careers-bento-card card-standard fade-up">
                <div className="card-laser-glow" />
                <div className="card-header-row">
                  <h3 className="card-title-md">Flexible work culture</h3>
                  <span className="card-number-tag">02</span>
                </div>
                <p className="card-desc">A balanced environment that supports productivity and flexibility.</p>
              </div>

              {/* Card 04 - A Passionate Team */}
              <div className="careers-bento-card card-standard card-team fade-up">
                <div className="card-laser-glow" />
                <div className="card-header-row">
                  <h3 className="card-title-md">A passionate team</h3>
                  <span className="card-number-tag">04</span>
                </div>
                <p className="card-desc">
                  Build impactful digital experiences with designers, developers and marketers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: JOIN THE TEAM - STUDIO APPLICATION FORM
      ========================================================================= */}
      <section className="careers-section" ref={applySectionRef} id="apply">
        <div className="careers-container">
          <div className="careers-header-block fade-up">
            <span className="careers-tag-eyebrow">JOIN THE TEAM</span>
            <h2 className="careers-main-title">We’d love to meet you.</h2>
          </div>

          <div className="application-dual-card fade-up">
            <div className="card-laser-glow" />

            {/* Left Glass Visual Panel */}
            <div className="application-visual-panel">
              <div className="visual-panel-ambient" />
              <div className="visual-panel-content">
                <h3 className="visual-panel-title">We’d love to meet you.</h3>
                <p className="visual-panel-desc">
                  Tell us about your experience, share your work, and choose the role that interests you.
                </p>
              </div>
            </div>

            {/* Right Interactive Form Panel */}
            <div className="application-form-panel">
              <form ref={formRef} onSubmit={handleSubmit} className="application-form">
                {/* Honeypot for spam bots */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />

                <div className="form-row">
                  <div className="form-field">
                    <label className="field-label" htmlFor="applicant-name">Your name *</label>
                    <input
                      id="applicant-name"
                      type="text"
                      name="name"
                      required
                      placeholder=""
                      className="form-input-pill"
                    />
                  </div>
                  <div className="form-field">
                    <label className="field-label" htmlFor="applicant-email">Email address *</label>
                    <input
                      id="applicant-email"
                      type="email"
                      name="email"
                      required
                      placeholder=""
                      className="form-input-pill"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label className="field-label" htmlFor="applicant-phone">Phone number</label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      name="phone"
                      placeholder=""
                      className="form-input-pill"
                    />
                  </div>
                  <div className="form-field">
                    <label className="field-label" htmlFor="applicant-role">Position</label>
                    <select id="applicant-role" name="role" value={selectedRole} onChange={event => setSelectedRole(event.target.value)} className="form-input-pill">
                      <option value="">General application</option>
                      {JOBS_DATA.map(job => <option key={job.id} value={job.title}>{job.title}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-field full-width">
                  <label className="field-label" htmlFor="applicant-portfolio">Portfolio link (optional)</label>
                  <input id="applicant-portfolio" name="portfolio" type="url" placeholder="https://" className="form-input-pill" />
                </div>

                <div className="form-field full-width">
                  <label className="field-label" htmlFor="applicant-cv">Upload CV (optional)</label>
                  <div className="career-cv-upload">
                    <Upload size={20} aria-hidden="true" />
                    <input id="applicant-cv" name="cv" type="file" accept=".pdf,application/pdf" aria-describedby="applicant-cv-help" />
                  </div>
                  <p id="applicant-cv-help" className="form-footer-note">PDF file, up to 2 MB.</p>
                </div>
                <div className="form-field full-width">
                  <label className="field-label" htmlFor="applicant-message">Tell us about yourself *</label>
                  <textarea
                    id="applicant-message"
                    name="message"
                    rows={4}
                    required
                    placeholder=""
                    className="form-textarea-pill"
                  />
                </div>

                <div className="form-action-row">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="form-submit-button"
                  >
                    <span>{isSubmitting ? "Sending application..." : "Send application"}</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>

                <p className="form-footer-note">
                  Your details are used to review and respond to your application.
                </p>

                {submitStatus === "success" && (
                  <div className="form-alert-box alert-success" role="status">
                    <CheckCircle2 size={18} />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="form-alert-box alert-error" role="alert">
                    <span>{statusMessage}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CareersBentoShowcase;
