import React from "react";
import {
  BrainCircuit,
  Users,
  ShoppingCart,
  Tractor,
  Truck,
  Wallet,
  Building2,
  Plane,
  HeartPulse,
  Film,
  Lightbulb,
  Landmark,
} from "lucide-react";
import "./Services.css";

const INDUSTRIES = [
  { icon: Users, title: "Community Services", desc: "Connecting people with trusted local services and professionals." },
  { icon: ShoppingCart, title: "Food & Retail", desc: "Intelligent retail experiences and demand-driven commerce." },
  { icon: Tractor, title: "Agriculture", desc: "Technology for smarter farming and agricultural connections." },
  { icon: Truck, title: "Logistics & Mobility", desc: "Smarter routing, mobility and delivery experiences." },
  { icon: Wallet, title: "Fintech & Trust", desc: "Secure financial experiences and intelligent risk monitoring." },
  { icon: Building2, title: "Real Estate", desc: "Digital property experiences and intelligent operations." },
  { icon: Plane, title: "Eco Tourism", desc: "Personalised travel and connected local experiences." },
  { icon: HeartPulse, title: "Hospitality & Wellness", desc: "Better guest experiences and connected services." },
  { icon: Film, title: "Entertainment", desc: "Connecting content, creators and audiences." },
  { icon: Lightbulb, title: "Startups & Capital", desc: "Technology and infrastructure for growing ventures." },
  { icon: Landmark, title: "Public Infrastructure", desc: "Smarter citizen services and digital infrastructure." },
];

const Services = () => {
  return (
    <section className="inner-page">
      <div className="page-hero">
        <span className="section-label">OUR SOLUTIONS</span>

        <h1>
          We rebuild industries
          <br />
          <span>around intelligence.</span>
        </h1>

        <p>
          Exploring how AI and connected platforms can improve everyday
          experiences across industries.
        </p>
      </div>

      <div className="industry-grid">
        {INDUSTRIES.map(({ icon: Icon, title, desc }, index) => (
          <article className="industry-card" key={title}>
            <div className="industry-icon">
              <Icon />
            </div>
            <span className="industry-number">
              INDUSTRY {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>

      <div className="about-statement">
        <BrainCircuit size={40} />
        <h2>AI is not just a feature.</h2>
        <p>
          It is an intelligent foundation that helps products understand,
          recommend and improve.
        </p>
      </div>
    </section>
  );
};

export default Services;
