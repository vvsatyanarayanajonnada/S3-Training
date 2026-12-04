import React from "react";
import { Link } from "react-router-dom";
import { Users, Globe, BrainCircuit, ArrowRight } from "lucide-react";

const VALUES = [
  {
    icon: Users,
    title: "Listen first",
    text: "We start in the field with citizens, shoppers and shop owners to find friction worth removing.",
  },
  {
    icon: Globe,
    title: "Built for India",
    text: "Engineered in Hyderabad for many cities, languages and devices.",
  },
  {
    icon: BrainCircuit,
    title: "AI in every layer",
    text: "Understanding intent, recommending what fits and automating the routine.",
  },
];

const About = () => {
  return (
    <section className="inner-page">
      <div className="page-hero">
        <span className="section-label">ABOUT S3</span>

        <h1>
          Technology that brings
          <br />
          <span>people and business closer.</span>
        </h1>

        <p>
          S3 Datacom Solutions builds its own AI-driven applications for
          citizens and gives independent businesses the digital strength once
          reserved for large enterprises.
        </p>
      </div>

      <div className="value-grid">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <article className="value-card" key={title}>
            <div className="value-icon">
              <Icon />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <Link to="/contact" className="primary-button about-cta">
        Talk to us <ArrowRight size={18} />
      </Link>
    </section>
  );
};

export default About;