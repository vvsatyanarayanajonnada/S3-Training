import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Code2, BriefcaseBusiness, ArrowRight } from "lucide-react";
import "./Training.css";

const PHASES = [
  {
    icon: <BookOpen size={35} />,
    label: "PHASE 01 / 3 MONTHS",
    title: "Training",
    badge: "FREE",
    text: "Structured learning, guided practice, engineering fundamentals and regular evaluations.",
  },
  {
    icon: <Code2 size={35} />,
    label: "SELECTION REQUIRED",
    title: "Internship",
    badge: "₹15,000 / MONTH",
    text: "Selected trainees participate in a three-month internship and work on supervised real projects.",
  },
  {
    icon: <BriefcaseBusiness size={35} />,
    label: "NEXT OPPORTUNITY",
    title: "Employment",
    badge: "Performance Based",
    text: "Interns selected at the end of the internship are offered employment with the company.",
  },
];

const INFO = [
  "Training is free of charge.",
  "Internship selection is based on performance.",
  "Applicants need their own laptop and reliable internet.",
  "Completing training does not guarantee internship selection or employment.",
];

const Training = () => {
  return (
    <section className="inner-page">
      <div className="page-hero">
        <span className="section-label">TRAINING PROGRAMME</span>

        <h1>
          Learn deeply.
          <br />
          <span>Build responsibly.</span>
        </h1>

        <p>
          A six-month programme with three months of free training followed by a
          selection-based three-month paid internship.
        </p>

        <a
          href="https://www.s3datacomsolutions.com/trainee-programme"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          Official Programme Details <ArrowRight size={18} />
        </a>
      </div>

      <div className="training-phases">
        {PHASES.map((p) => (
          <div className="phase-card" key={p.title}>
            {p.icon}
            <span>{p.label}</span>
            <h2>{p.title}</h2>
            <h3>{p.badge}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>

      <div className="training-note">
        <h3>Important programme information</h3>
        <ul>
          {INFO.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <Link to="/careers" className="text-link">
          Explore Careers <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
};

export default Training;