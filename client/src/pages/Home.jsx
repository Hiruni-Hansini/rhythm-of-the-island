import { Link } from "react-router-dom";
import { ArrowRight, VolumeX, Drum } from "lucide-react";

import "../styles/Home.css";

function Home() {
  return (
    <main className="home-page">

      {/* Background Layers */}
      <div className="home-background" aria-hidden="true"></div>
      <div className="home-overlay" aria-hidden="true"></div>
      <div className="home-drummer" aria-hidden="true"></div>

      {/* Header */}
      <header className="home-header">

        <Link to="/" className="home-brand">
          <div className="brand-icon">
            <Drum size={21} />
          </div>

          <span>Rhythm of the Island</span>
        </Link>

        <button
          className="ambient-button"
          type="button"
          disabled
        >
          <span>Ambient Sound:</span>
          <VolumeX size={15} />
          <span>OFF</span>
        </button>

      </header>

      {/* Hero Section */}
      <section className="home-hero">

        <div className="hero-content">

          <div className="hero-tag">
            <span className="tag-dot"></span>
            Cultural Audio Explorer & Organology Guide
          </div>

          <h1 className="hero-title">
            Rhythm of the Island:{" "}
            <span>Traditional Sri Lankan Drums</span>
          </h1>

          <p className="hero-description">
            Explore the Organology, Ritual Rhythms,
            and Regional Heritage of Sri Lankan Percussion
          </p>

          <Link
            to="/traditions"
            className="explore-button"
          >
            Start Exploring
            <ArrowRight size={19} />
          </Link>

          <div className="hero-meta">
            <span>3 Regional Traditions</span>
            <span className="meta-dot"></span>
            <span>Interactive Audio Studio</span>
          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;