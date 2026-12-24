import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  ArrowLeft,
  ArrowRight,
  Landmark,
  Drum,
  Music
} from "lucide-react";

import "../styles/Traditions.css";

function Traditions() {

  const [traditions, setTraditions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchTraditions = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/traditions"
        );

        if (!response.ok) {
          throw new Error("Failed to load traditions");
        }

        const data = await response.json();

        setTraditions(data);

      } catch (error) {
        setError(error.message);

      } finally {
        setLoading(false);
      }
    };

    fetchTraditions();

  }, []);

  const traditionDetails = {
    "up-country": {
      subtitle: "Royal & Temple Ceremonial Percussion",
      instruments: "Geta Bera, Thammettama",
      icon: Landmark
    },

    "low-country": {
      subtitle: "Folk Healing & Ritual Percussion",
      instruments: "Yak Bera",
      icon: Drum
    },

    "sabaragamuwa": {
      subtitle: "Traditional Dance & Ceremonial Percussion",
      instruments: "Dawula",
      icon: Music
    }
  };

  return (
    <main className="traditions-page">

      <div className="traditions-background" />

      <div className="traditions-container">

        {/* Navigation */}
        <header className="traditions-header">

          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Regions</span>
          </div>

          <Link
            to="/"
            className="traditions-home-button"
            aria-label="Home"
          >
            <Home size={18} />
          </Link>

        </header>

        {/* Page Heading */}
        <section className="traditions-heading">

          <h1>Explore Regional Traditions</h1>

          <p>
            Select a geographical percussion lineage
            to inspect its ceremonial drums, rhythms,
            and regional craftsmanship.
          </p>

        </section>

        {/* Main Layout */}
        <div className="traditions-layout">

          {/* Map */}
<div className="traditions-map-card">

  <div className="traditions-map-image">

    <Link
      to="/traditions/up-country"
      className="map-marker marker-kandy"
    >
      <span className="marker-dot" />
      <span className="marker-label">
        Kandy
      </span>
    </Link>

    <Link
      to="/traditions/low-country"
      className="map-marker marker-southern"
    >
      <span className="marker-dot" />
      <span className="marker-label">
        Southern Coast
      </span>
    </Link>

    <Link
      to="/traditions/sabaragamuwa"
      className="map-marker marker-ratnapura"
    >
      <span className="marker-dot" />
      <span className="marker-label">
        Ratnapura
      </span>
    </Link>

  </div>

</div>

          {/* Tradition Cards */}
          <div className="traditions-cards">

            {loading && <p>Loading traditions...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error &&
              traditions.map((tradition) => {

                const details =
                  traditionDetails[tradition.slug];

                const Icon = details?.icon || Drum;

                return (
                  <article
                    className="tradition-card"
                    key={tradition._id}
                  >

                    <div className="tradition-card-header">

                      <div>
                        <span className="tradition-region">
                          {tradition.region}
                        </span>

                        <h2>{tradition.name}</h2>

                        <p className="tradition-subtitle">
                          {details?.subtitle}
                        </p>
                      </div>

                      <div className="tradition-icon">
                        <Icon size={22} />
                      </div>

                    </div>

                    <p className="tradition-description">
                      {tradition.description}
                    </p>

                    <div className="tradition-card-footer">

                      <span className="primary-instruments">
                        Primary Instruments:{" "}
                        {details?.instruments}
                      </span>

                      <Link
                        to={`/traditions/${tradition.slug}`}
                        className="tradition-explore-button"
                      >
                        Explore
                        <ArrowRight size={16} />
                      </Link>

                    </div>

                  </article>
                );
              })
            }

          </div>

        </div>

        {/* Back Button */}
        <Link to="/" className="traditions-back-button">
          <ArrowLeft size={16} />
          Back
        </Link>

      </div>

    </main>
  );
}

export default Traditions;