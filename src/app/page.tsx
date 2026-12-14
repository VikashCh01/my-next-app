'use client';
import {
  FaGitlab,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaDownload,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaInfoCircle,
  FaUser,
  FaExternalLinkAlt,
  FaShareAlt,
  FaGlobe,
} from "react-icons/fa";

const PORTFOLIO_URL = "https://vikash-portfolio-sage.vercel.app/";
const RESUME_PDF_URL = "/Vikash_Kumar_Resume.pdf";

const Resume = () => {
  return (
    <>
      <div className="resume-page">
        {/* Header Section */}
        <header className="resume-header">
          <div className="container">
            <div className="header-content">
              <div className="name-title">
                <h1>VIKASH KUMAR</h1>
                <h2>Full-Stack Developer</h2>
              </div>

              <div className="contact-info">
                <a href="mailto:vk643478@gmail.com" className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>vk643478@gmail.com</span>
                </a>
                <a href="tel:+917668160587" className="contact-item">
                  <FaPhone className="contact-icon" />
                  <span>+91 7668160587</span>
                </a>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item contact-item-highlight"
                >
                  <FaGlobe className="contact-icon" />
                  <span>Portfolio</span>
                  <FaExternalLinkAlt className="mini-ext-icon" />
                </a>
                <a
                  href={RESUME_PDF_URL}
                  download="Vikash_Kumar_Resume.pdf"
                  className="header-download-btn"
                >
                  <FaDownload className="btn-icon" />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="resume-content container">
          <div className="resume-grid">
            {/* Left Column */}
            <div className="left-column">
              {/* Summary Section */}
              <section className="resume-section">
                <div className="section-header">
                  <div className="section-title section-title-inline">
                    <FaUser className="title-icon" />
                    <h3>Professional Summary</h3>
                  </div>
                  <div className="portfolio-link">
                    <a
                      href={PORTFOLIO_URL}
                      className="portfolio-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaExternalLinkAlt className="btn-icon" />
                      Visit Portfolio
                    </a>
                  </div>
                </div>
                <p className="summary-text">
                  Full-Stack Developer with 2+ years of experience building scalable web applications using React.js, Next.js, Node.js, PHP (Laravel), and MySQL.
                  Proficient in both frontend and backend development, REST API integration, and responsive UI design.
                </p>
              </section>

              {/* Work Experience Section  */}
              <section className="resume-section">
                <div className="section-title">
                  <FaBriefcase className="title-icon" />
                  <h3>Work Experience</h3>
                </div>

                <div className="experience-item">
                  <div className="experience-header">
                    <div className="company-info">
                      <h4>Software Developer</h4>
                      <p className="company-location">iNextErp Solutions Pvt. Ltd. (Noida Sector - 63)</p>
                    </div>
                    <span className="experience-date experience-date-active">January 2025 – Present</span>
                  </div>
                  <ul className="experience-list">
                    <li>Engineer full-stack web applications using React.js on the frontend and Node.js with MySQL on the backend.</li>
                    <li>Deliver scalable, dynamic features with a focus on performance, maintainability, and code reusability.</li>
                    <li>Integrate REST APIs, form validations, and backend business logic for complex enterprise modules.</li>
                  </ul>
                </div>

                <div className="experience-item">
                  <div className="experience-header">
                    <div className="company-info">
                      <h4>Web Developer</h4>
                      <p className="company-location">Maxtra Technologies (Noida Sector - 67)</p>
                    </div>
                    <span className="experience-date">June 2024 – December 2024</span>
                  </div>
                  <ul className="experience-list">
                    <li>Built web applications using PHP, Laravel, and phpMyAdmin for database management.</li>
                    <li>Designed and maintained backend APIs while handling MySQL database operations.</li>
                    <li>Created responsive user interfaces and managed asynchronous requests using AJAX and jQuery.</li>
                  </ul>
                </div>
              </section>

              {/* Projects Section */}
              <section className="resume-section">
                <div className="section-title">
                  <FaCode className="title-icon" />
                  <h3>Projects</h3>
                </div>

                <div className="experience-item">
                  <div className="experience-header">
                    <div className="company-info">
                      <h4>iNext Online Portal</h4>
                      <p className="company-location">Next.js, JavaScript, Node.js, MS SQL</p>
                    </div>
                    <span className="experience-date experience-date-active">January 2025 – Present</span>
                  </div>
                  <ul className="experience-list">
                    <li>Architected complex stored procedures in MS SQL Server to handle business logic at the database level, reducing API response overhead.</li>
                    <li>Exposed RESTful APIs consuming MS SQL stored procedures and wired them into the Next.js frontend.</li>
                    <li>Engineered a reporting system for the ERP platform enabling dynamic, filterable, and paginated business report views.</li>
                  </ul>
                </div>

                <div className="experience-item">
                  <div className="experience-header">
                    <div className="company-info">
                      <h4>In-House CRM Portal</h4>
                      <p className="company-location">Next.js, JavaScript, Node.js, MySQL</p>
                    </div>
                    <span className="experience-date experience-date-active">January 2025 – Present</span>
                  </div>
                  <ul className="experience-list">
                    <li>Constructed a comprehensive CRM portal to manage customers, sales pipelines, purchases, payments, and user permissions in one platform.</li>
                    <li>Enforced role-based access control (RBAC) across modules and departments to secure data and workflows.</li>
                    <li>Delivered dynamic data tables and tracking workflows for customer interactions, sales orders, and payment statuses via real-time API integration.</li>
                  </ul>
                </div>

                <div className="experience-item">
                  <div className="experience-header">
                    <div className="company-info">
                      <h4>HR Management Portal</h4>
                      <p className="company-location">PHP, Laravel, AJAX, jQuery, MySQL</p>
                    </div>
                    <span className="experience-date">June 2024 – November 2024</span>
                  </div>
                  <ul className="experience-list">
                    <li>Built an end-to-end HR system covering the full employee lifecycle — onboarding, attendance, payroll, and exit management.</li>
                    <li>Automated attendance tracking by wiring biometric/punching machine data imports directly into MySQL.</li>
                    <li>Configured a cron job-based payroll engine to dynamically calculate salaries, deductions, and disbursements on schedule.</li>
                  </ul>
                </div>
              </section>

              {/* Education Section */}
              <section className="resume-section">
                <div className="section-title">
                  <FaGraduationCap className="title-icon" />
                  <h3>Education</h3>
                </div>

                <div className="education-item">
                  <h4>Bachelor of Technology — Computer Science &amp; Engineering</h4>
                  <p className="institution">Maharaja Agrasen Himalayan Garhwal University, Uttarakhand</p>
                  <div className="education-details">
                    <span className="education-year"><strong>2024 – 2027</strong></span>
                    <span className="education-score">70% (Ongoing)</span>
                  </div>
                </div>

                <div className="education-item">
                  <h4>Diploma — Computer Science Engineering</h4>
                  <p className="institution">PK University, Mathura</p>
                  <div className="education-details">
                    <span className="education-year"><strong>2021 – 2024</strong></span>
                    <span className="education-score">72%</span>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="right-column">
              {/* Direct Download Card */}
              <section className="resume-section download-section">
                <a
                  href={RESUME_PDF_URL}
                  download="Vikash_Kumar_Resume.pdf"
                  className="download-btn"
                >
                  <FaDownload className="btn-icon" />
                  Download Resume PDF
                </a>
                <a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-btn-secondary"
                >
                  <FaGlobe className="btn-icon" />
                  Open Live Portfolio
                </a>
              </section>

              {/* Technical Skills Section */}
              <section className="resume-section">
                <div className="section-title">
                  <FaCode className="title-icon" />
                  <h3>Technical Skills</h3>
                </div>

                <div className="skills-category">
                  <h4>Frontend</h4>
                  <div className="skills-list">
                    <span className="skill-tag">HTML5</span>
                    <span className="skill-tag">CSS3</span>
                    <span className="skill-tag">JavaScript</span>
                    <span className="skill-tag">jQuery</span>
                    <span className="skill-tag">AJAX</span>
                    <span className="skill-tag">React.js</span>
                    <span className="skill-tag">Next.js</span>
                  </div>
                </div>

                <div className="skills-category">
                  <h4>Backend</h4>
                  <div className="skills-list">
                    <span className="skill-tag">Node.js</span>
                    <span className="skill-tag">PHP</span>
                    <span className="skill-tag">Laravel</span>
                    <span className="skill-tag">CodeIgniter</span>
                  </div>
                </div>

                <div className="skills-category">
                  <h4>Database</h4>
                  <div className="skills-list">
                    <span className="skill-tag">MySQL</span>
                    <span className="skill-tag">MS SQL</span>
                  </div>
                </div>

                <div className="skills-category">
                  <h4>Tools &amp; IDEs</h4>
                  <div className="skills-list">
                    <span className="skill-tag">VS Code</span>
                    <span className="skill-tag">Postman</span>
                    <span className="skill-tag">Git</span>
                    <span className="skill-tag">GitHub</span>
                    <span className="skill-tag">GitLab</span>
                  </div>
                </div>

                <div className="skills-category">
                  <h4>Concepts</h4>
                  <div className="skills-list">
                    <span className="skill-tag">REST APIs</span>
                    <span className="skill-tag">JSON</span>
                    <span className="skill-tag">MVC Architecture</span>
                    <span className="skill-tag">Responsive Design</span>
                  </div>
                </div>
              </section>

              {/* Additional Information Section */}
              <section className="resume-section">
                <div className="section-title">
                  <FaInfoCircle className="title-icon" />
                  <h3>Additional Information</h3>
                </div>

                <div className="additional-info">
                  <div className="info-item">
                    <h4>Languages</h4>
                    <p>English (Professional), Hindi (Native)</p>
                  </div>

                  <div className="info-item">
                    <h4>Certification</h4>
                    <p><strong>Full Stack Developer</strong></p>
                    <p>Ducat IT Training School, Noida (Sector-63)</p>
                    <p><strong>ID:</strong> Nl63J5819</p>
                  </div>
                </div>
              </section>

              {/* Social Links */}
              <section className="resume-section">
                <div className="section-title">
                  <FaShareAlt className="title-icon" />
                  <h3>Connect With Me</h3>
                </div>
                <div className="social-links-mini">
                  <a
                    href={PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <FaGlobe className="social-icon-mini" />
                    <span>Portfolio Website</span>
                    <FaExternalLinkAlt className="link-arrow" />
                  </a>
                  <a
                    href="https://gitlab.com/vk643478"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <FaGitlab className="social-icon-mini" />
                    <span>GitLab</span>
                    <FaExternalLinkAlt className="link-arrow" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/vikash-chaudhary-3b3926285/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <FaLinkedin className="social-icon-mini" />
                    <span>LinkedIn</span>
                    <FaExternalLinkAlt className="link-arrow" />
                  </a>
                  <a href="mailto:vk643478@gmail.com" className="social-link">
                    <FaEnvelope className="social-icon-mini" />
                    <span>vk643478@gmail.com</span>
                  </a>
                </div>
              </section>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="resume-footer">
          <div className="container footer-inner">
            <p className="footer-text">Thank you for reviewing my resume!</p>
            <div className="social-links">
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-footer"
                aria-label="Portfolio"
              >
                <FaGlobe />
              </a>
              <a
                href="https://gitlab.com/vk643478"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-footer"
                aria-label="GitLab"
              >
                <FaGitlab />
              </a>
              <a
                href="https://www.linkedin.com/in/vikash-chaudhary-3b3926285/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-footer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:vk643478@gmail.com"
                className="social-icon-footer"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        .resume-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #eef2f9;
          font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
          color: #334155;
          line-height: 1.55;
          font-size: 12px;
        }

        .container {
          max-width: 960px;
          width: 100%;
          margin: 0 auto;
          padding: 0 16px;
        }

        /* Header Styles */
        .resume-header {
          background: linear-gradient(135deg, #0b1120 0%, #172554 55%, #1e1b4b 100%);
          color: #f8fafc;
          padding: 32px 0 38px 0;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .resume-header::before {
          content: '';
          position: absolute;
          top: -60%;
          left: -40%;
          width: 180%;
          height: 220%;
          background: radial-gradient(circle, rgba(34, 211, 238, 0.16) 0%, rgba(15, 23, 42, 0) 60%);
          z-index: 1;
        }

        .header-content {
          position: relative;
          z-index: 2;
        }

        .name-title h1 {
          font-size: 2.15rem;
          margin-bottom: 4px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
        }

        .name-title h2 {
          font-size: 1.05rem;
          margin-bottom: 14px;
          font-weight: 500;
          color: #7dd3fc;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .contact-info {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 10px;
        }

        .contact-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 500;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(148, 163, 184, 0.25);
          padding: 7px 13px;
          border-radius: 999px;
          backdrop-filter: blur(10px);
          transition: all 0.25s ease;
          color: #e2e8f0;
          text-decoration: none;
        }

        .contact-item:hover {
          background: rgba(255, 255, 255, 0.16);
          transform: translateY(-2px);
          border-color: rgba(56, 189, 248, 0.6);
          color: #ffffff;
        }

        .contact-item-highlight {
          background: rgba(14, 165, 233, 0.18);
          border-color: rgba(56, 189, 248, 0.45);
          color: #e0f2fe;
        }

        .contact-icon {
          font-size: 0.85rem;
          color: #38bdf8;
        }

        .mini-ext-icon {
          font-size: 0.68rem;
          opacity: 0.85;
        }

        .header-download-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.82rem;
          font-weight: 600;
          background: linear-gradient(135deg, #06b6d4 0%, #2563eb 100%);
          color: #ffffff;
          padding: 8px 16px;
          border-radius: 999px;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.35);
          transition: all 0.25s ease;
        }

        .header-download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(6, 182, 212, 0.45);
        }

        /* Main Content */
        .resume-content {
          flex: 1;
          padding: 0 16px 20px 16px;
          margin-top: -22px;
          position: relative;
          z-index: 10;
        }

        .resume-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 16px;
          align-items: start;
        }

        /* Section Styles */
        .resume-section {
          background: #ffffff;
          border-radius: 12px;
          padding: 18px 20px;
          margin-bottom: 14px;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
          border: 1px solid #e2e8f0;
          transition: all 0.25s ease;
        }

        .resume-section:last-child {
          margin-bottom: 0;
        }

        .resume-section:hover {
          box-shadow: 0 8px 22px rgba(37, 99, 235, 0.08);
          border-color: #bfdbfe;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          flex-wrap: wrap;
          gap: 8px;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .section-title-inline {
          margin-bottom: 0;
        }

        .section-title h3 {
          font-size: 1.08rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .title-icon {
          box-sizing: content-box;
          width: 15px;
          height: 15px;
          background: #eff6ff;
          color: #2563eb;
          padding: 7px;
          border-radius: 8px;
          border: 1px solid #dbeafe;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Summary & Portfolio CTA */
        .portfolio-link {
          flex-shrink: 0;
        }

        .portfolio-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(135deg, #1d4ed8 0%, #0284c7 100%);
          color: #ffffff;
          padding: 7px 14px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 0.78rem;
          font-weight: 600;
          transition: all 0.25s ease;
          box-shadow: 0 3px 10px rgba(37, 99, 235, 0.22);
        }

        .portfolio-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 5px 14px rgba(37, 99, 235, 0.35);
        }

        .btn-icon {
          font-size: 0.78rem;
        }

        .summary-text {
          font-size: 0.88rem;
          line-height: 1.65;
          color: #475569;
          margin: 0;
        }

        /* Experience & Project Items */
        .experience-item {
          margin-bottom: 16px;
          padding-bottom: 14px;
          border-bottom: 1px solid #f1f5f9;
          position: relative;
        }

        .experience-item:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
          flex-wrap: wrap;
          gap: 8px;
        }

        .company-info h4 {
          font-size: 0.98rem;
          color: #0f172a;
          font-weight: 700;
          margin: 0 0 2px 0;
          letter-spacing: -0.01em;
        }

        .company-location {
          font-size: 0.82rem;
          color: #2563eb;
          margin: 0;
          font-weight: 600;
        }

        .experience-date {
          background: #f1f5f9;
          color: #475569;
          border: 1px solid #e2e8f0;
          padding: 3px 10px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2px;
        }

        .experience-date-active {
          background: #ecfdf5;
          color: #047857;
          border-color: #a7f3d0;
        }

        .experience-list {
          padding-left: 0;
          margin: 0;
          list-style: none;
        }

        .experience-list li {
          margin-bottom: 5px;
          line-height: 1.55;
          color: #475569;
          font-size: 0.84rem;
          position: relative;
          padding-left: 16px;
        }

        .experience-list li:last-child {
          margin-bottom: 0;
        }

        .experience-list li::before {
          content: '•';
          color: #2563eb;
          font-size: 1.15rem;
          position: absolute;
          left: 0;
          top: -3px;
        }

        /* Education Section */
        .education-item {
          margin-bottom: 12px;
          padding: 14px;
          background: #f8fafc;
          border-radius: 10px;
          border: 1px solid #e2e8f0;
        }

        .education-item:last-child {
          margin-bottom: 0;
        }

        .education-item h4 {
          font-size: 0.92rem;
          color: #0f172a;
          font-weight: 700;
          margin: 0 0 4px 0;
          line-height: 1.4;
        }

        .institution {
          color: #64748b;
          margin: 0 0 8px 0;
          font-size: 0.82rem;
          font-weight: 500;
        }

        .education-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          border-top: 1px solid #e2e8f0;
          padding-top: 8px;
        }

        .education-year {
          font-size: 0.78rem;
          color: #475569;
        }

        .education-score {
          font-size: 0.76rem;
          font-weight: 600;
          color: #1d4ed8;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          padding: 2px 9px;
          border-radius: 999px;
        }

        /* Skills Section */
        .skills-category {
          margin-bottom: 14px;
        }

        .skills-category:last-child {
          margin-bottom: 0;
        }

        .skills-category h4 {
          font-size: 0.86rem;
          color: #0f172a;
          font-weight: 700;
          margin: 0 0 7px 0;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .skill-tag {
          background: #f8fafc;
          padding: 5px 10px;
          border-radius: 6px;
          font-size: 0.76rem;
          color: #334155;
          font-weight: 500;
          transition: all 0.2s ease;
          border: 1px solid #e2e8f0;
        }

        .skill-tag:hover {
          border-color: #3b82f6;
          color: #1d4ed8;
          background: #eff6ff;
          transform: translateY(-1px);
        }

        /* Additional Information */
        .info-item {
          margin-bottom: 12px;
        }

        .info-item:last-child {
          margin-bottom: 0;
        }

        .info-item h4 {
          font-size: 0.88rem;
          color: #0f172a;
          font-weight: 700;
          margin: 0 0 4px 0;
        }

        .info-item p {
          margin: 2px 0;
          color: #475569;
          font-size: 0.82rem;
          line-height: 1.5;
        }

        /* Social Links Mini */
        .social-links-mini {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .social-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          background: #f8fafc;
          border-radius: 8px;
          text-decoration: none;
          color: #334155;
          transition: all 0.2s ease;
          border: 1px solid #e2e8f0;
          font-size: 0.82rem;
          font-weight: 500;
        }

        .social-link:hover {
          background: #eff6ff;
          border-color: #93c5fd;
          color: #1d4ed8;
          transform: translateY(-1px);
        }

        .social-icon-mini {
          font-size: 0.95rem;
          color: #2563eb;
          flex-shrink: 0;
        }

        .link-arrow {
          margin-left: auto;
          font-size: 0.68rem;
          opacity: 0.65;
        }

        /* Download & Portfolio Card */
        .download-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 14px;
          background: linear-gradient(135deg, #eff6ff 0%, #f0f9ff 100%);
          border-color: #bfdbfe;
        }

        .download-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: linear-gradient(135deg, #2563eb 0%, #0284c7 100%);
          color: #ffffff;
          padding: 10px 16px;
          border-radius: 8px;
          text-decoration: none;
          font-size: 0.84rem;
          font-weight: 600;
          transition: all 0.25s ease;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.28);
          width: 100%;
        }

        .download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
        }

        .portfolio-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #ffffff;
          color: #0f172a;
          padding: 9px 16px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          text-decoration: none;
          font-size: 0.82rem;
          font-weight: 600;
          transition: all 0.25s ease;
          width: 100%;
        }

        .portfolio-btn-secondary:hover {
          border-color: #2563eb;
          color: #1d4ed8;
          transform: translateY(-1px);
        }

        /* Footer */
        .resume-footer {
          background: #0b1120;
          color: #ffffff;
          text-align: center;
          padding: 20px 0;
          margin-top: 0;
          border-top: 1px solid #1e293b;
        }

        .footer-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .footer-text {
          font-size: 0.85rem;
          font-weight: 500;
          margin: 0;
          color: #94a3b8;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .social-icon-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 50%;
          color: #e2e8f0;
          transition: all 0.25s ease;
          font-size: 0.95rem;
        }

        .social-icon-footer:hover {
          background: #2563eb;
          border-color: #3b82f6;
          color: #ffffff;
          transform: translateY(-2px);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .resume-grid {
            gap: 14px;
          }

          .name-title h1 {
            font-size: 1.95rem;
          }
        }

        @media (max-width: 768px) {
          .resume-grid {
            grid-template-columns: 1fr;
          }

          .resume-header {
            padding: 26px 0 32px 0;
          }

          .resume-content {
            margin-top: -16px;
            padding-bottom: 16px;
          }

          .name-title h1 {
            font-size: 1.7rem;
          }

          .name-title h2 {
            font-size: 0.95rem;
          }

          .section-header,
          .experience-header,
          .education-details {
            flex-direction: column;
            align-items: flex-start;
          }

          .resume-section {
            padding: 16px;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 0 12px;
          }

          .name-title h1 {
            font-size: 1.45rem;
          }

          .contact-item,
          .header-download-btn,
          .portfolio-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
};

export default Resume;
