import React from "react";
import { MapPin, BriefcaseBusiness, ArrowUpRight } from "lucide-react";

const Careers = () => {
  return (
    <section className="inner-page">
      <div className="page-hero">
        <span className="section-label">CAREERS AT S3</span>

        <h1>
          Don't just start a career.
          <br />
          <span>Build what's next.</span>
        </h1>

        <p>
          Learn, innovate and contribute to meaningful technology through real
          product development.
        </p>
      </div>

      <div className="job-card">
        <div className="job-heading">
          <div>
            <span className="section-label">OPEN OPPORTUNITY</span>
            <h2>Trainee Software Engineer</h2>
          </div>

          <span className="job-status">Internship</span>
        </div>

        <p>
          Start your engineering journey through the six-month training
          programme.
        </p>

        <div className="job-details">
          <span><MapPin size={17} /> Hyderabad, India</span>
          <span><BriefcaseBusiness size={17} /> Freshers</span>
        </div>

        <a
          href="https://www.s3datacomsolutions.com/careers/trainee-software-engineer"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          View Official Job Details <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="career-bottom">
        <h2>Ready to build your future?</h2>

        <a
          href="https://www.s3datacomsolutions.com/careers"
          target="_blank"
          rel="noreferrer"
          className="text-link"
        >
          Apply through official portal <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
};

export default Careers;