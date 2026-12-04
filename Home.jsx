import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Store,
  Users,
  ShoppingBag,
  ShieldCheck,
  Globe,
  Code2
} from "lucide-react";

const Home = () => {

  const commitments = [
   
    {
      icon: <Store />,
      title: "Business Empowerment",
      desc: "Digital tools that help independent businesses grow."
    },
    {
      icon: <Users />,
      title: "Connected Communities",
      desc: "Technology that connects people, services and opportunities."
    },
    {
      icon: <ShoppingBag />,
      title: "Smart Commerce",
      desc: "Intelligent experiences for buyers and sellers."
    },
    {
      icon: <ShieldCheck />,
      title: "Trust & Security",
      desc: "Building secure, reliable and responsible digital experiences."
    },
    {
      icon: <Globe />,
      title: "Built for India",
      desc: "Technology designed to serve India's diverse communities."
    }
  ];

  return (
    <div>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <span className="eyebrow">
            <span className="live-dot"></span>
            TECHNOLOGY THAT MOVES PEOPLE FORWARD
          </span>

          <h1>
            S3 DATACOM
            <br />
            SOLUTIONS
            <br />
           
          </h1>

          <p>
            AI-driven applications that simplify everyday life
            for citizens and give local businesses the tools
            to thrive.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="primary-button">
              Explore Solutions <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="secondary-button">
              Discover S3
            </Link>
          </div>

          <div className="hero-location">
            <span>01 / INNOVATION</span>
            <span>HYDERABAD, INDIA</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="visual-core">
            <BrainCircuit size={65} />
            <h2>S3</h2>
            <span>INTELLIGENCE</span>
          </div>

          <div className="floating-card card-one">
            <Code2 size={19} />
            <span>Smart Technology</span>
          </div>

          <div className="floating-card card-two">
            <Globe size={19} />
            <span>Connected World</span>
          </div>

          <div className="floating-card card-three">
            <ShieldCheck size={19} />
            <span>Built on Trust</span>
          </div>

        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="intro section-padding">

        <span className="section-label">WHO WE ARE</span>

        <h2>
          Technology that brings
          <span> people and business closer.</span>
        </h2>

        <p>
          S3 DataCom Solutions builds AI-driven applications
          that make everyday activities simpler and strengthen
          local businesses with intelligent digital tools.
        </p>

        <Link to="/about" className="text-link">
          Discover our story <ArrowRight size={17} />
        </Link>

      </section>

      {/* COMMITMENTS */}

      <section className="commitments section-padding">

        <div className="section-heading">
          <div>
            <span className="section-label">WHAT WE BUILD</span>
            <h2>Six commitments. One vision.</h2>
          </div>

          <p>
            We combine technology, intelligence and
            innovation to create meaningful experiences.
          </p>
        </div>

        <div className="commitment-grid">

          {commitments.map((item, index) => (

            <div className="commitment-card" key={index}>

              <span className="card-number">
                0{index + 1}
              </span>

              <div className="commitment-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <span className="card-arrow">↗</span>

            </div>

          ))}

        </div>

      </section>

      {/* PROCESS */}

      <section className="process section-padding">

        <span className="section-label">HOW WE BUILD</span>

        <h2>From an idea to an intelligent product.</h2>

        <p className="process-description">
          We follow a structured approach to understand
          problems, create solutions and continuously improve.
        </p>

        <div className="process-grid">

          {["Listen", "Imagine", "Build", "Prove", "Launch", "Evolve"].map(
            (step, index) => (

              <div className="process-item" key={step}>
                <span>0{index + 1}</span>
                <h3>{step}</h3>
              </div>

            )
          )}

        </div>

      </section>

      {/* TRAINING */}

      <section className="training-banner">

        <div>
          <span className="section-label">CAREERS & LEARNING</span>

          <h2>
            Train. Build.
            <br />
            <span>Evolve.</span>
          </h2>

          <p>
            Learn engineering skills and gain experience
            through practical project work.
          </p>

          <Link to="/training" className="primary-button">
            Explore Training <ArrowRight size={18} />
          </Link>
        </div>

        <div className="training-number">
          <strong>06</strong>
          <span>MONTH PROGRAMME</span>
        </div>

      </section>

      {/* CONTACT CTA */}

      <section className="contact-banner section-padding">

        <span className="section-label">BUILD WITH S3</span>

        <h2>
          Let's build
          <br />
          <span>what's next.</span>
        </h2>

        <p>
          Have an idea, a business challenge or an opportunity
          to collaborate? Let's start a conversation.
        </p>

        <Link to="/contact" className="primary-button">
          Talk to Us <ArrowRight size={18} />
        </Link>

      </section>

    </div>
  );
};

export default Home;