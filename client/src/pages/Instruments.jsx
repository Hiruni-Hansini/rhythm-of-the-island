import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  Home,
  ArrowLeft,
  ArrowRight,
  PlayCircle,
  MapPin,
  Music,
  Drum
} from "lucide-react";

import getaBera from "../assets/images/geta-bera.webp";
import thammettama from "../assets/images/thammettama.webp";
import yakBera from "../assets/images/yak-bera.webp";
import dawula from "../assets/images/dawula.webp";
import sabaragamuwaDancer from "../assets/images/sabaragamuwa-dancer.webp";

import yakBeraDancer from "../assets/images/yak-bera-dancer.webp";

import "../styles/Instruments.css";

/* Instrument Images */

const instrumentImages = {
  "geta-bera": getaBera,
  "thammettama": thammettama,
  "yak-bera": yakBera,
  "dawula": dawula
};

/* Tradition Names */

const traditionNames = {
  "up-country": "Up-Country",
  "low-country": "Low-Country",
  "sabaragamuwa": "Sabaragamuwa"
};

/* Cultural Heritage Information */

const culturalHeritage = {
  "low-country": {
    title: "The Low-Country Tradition",

    image: yakBeraDancer,

    description:
      "Discover a rich cultural heritage rooted in ritual ceremonies, masked dances and expressive drumming. The Low-Country tradition reflects the unique artistic identity of Sri Lanka's coastal communities.",

    region: "Southern & Western Coastal Regions",

    performances: "Tovil Rituals & Masked Dances",

    featuredInstrument: "Yak Bera"
  },

  "sabaragamuwa": {
    title: "The Sabaragamuwa Tradition",

    image: sabaragamuwaDancer,

    description:
      "Explore the rich cultural heritage of Sabaragamuwa, where traditional drumming, graceful dance movements and ceremonial performances reflect generations of artistic expression.",

    region: "Sabaragamuwa Province",

    performances: "Traditional Dances & Ritual Ceremonies",

    featuredInstrument: "Dawula"
  }
};

function Instruments() {

  const { traditionSlug } = useParams();

  const [tradition, setTradition] = useState(null);
  const [instruments, setInstruments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* Fetch Tradition and Instruments */

  useEffect(() => {

    const controller = new AbortController();

    const fetchInstruments = async () => {

      setLoading(true);
      setError("");
      setTradition(null);
      setInstruments([]);

      try {

        const traditionResponse = await fetch(
          "http://localhost:5000/api/traditions",
          { signal: controller.signal }
        );

        if (!traditionResponse.ok) {
          throw new Error("Failed to load traditions");
        }

        const traditions = await traditionResponse.json();

        const selectedTradition = traditions.find(
          (item) => item.slug === traditionSlug
        );

        if (!selectedTradition) {
          throw new Error("Tradition not found");
        }

        setTradition(selectedTradition);

        const instrumentResponse = await fetch(
          `http://localhost:5000/api/instruments/tradition/${selectedTradition._id}`,
          { signal: controller.signal }
        );

        if (!instrumentResponse.ok) {
          throw new Error("Failed to load instruments");
        }

        const data = await instrumentResponse.json();

        if (controller.signal.aborted) return;

        setInstruments(data);

      } catch (error) {

        if (error.name !== "AbortError") {
          setError(error.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchInstruments();

    return () => controller.abort();

  }, [traditionSlug]);

  /* Cultural Heritage Panel Condition */

  const heritage = culturalHeritage[traditionSlug];

  const showHeritage =
    instruments.length === 1 && Boolean(heritage);

  return (

    <main className="instruments-page">

      <div className="instruments-background" />

      <div className="instruments-container">

        {/* Navigation */}

        <header className="instruments-header">

          <nav className="instruments-breadcrumb">

            <Link to="/">Home</Link>

            <span>›</span>

            <Link to="/traditions">Regions</Link>

            <span>›</span>

            <span className="current-region">

              {traditionNames[traditionSlug] || "Region"}

            </span>

          </nav>

          <Link
            to="/"
            className="instruments-home-button"
            aria-label="Home"
          >

            <Home size={18} />

          </Link>

        </header>

        {/* Loading State */}

        {loading && (
          <p>Loading instruments...</p>
        )}

        {/* Error State */}

        {error && (
          <p role="alert">{error}</p>
        )}

        {!loading && !error && tradition && (

          <>

            {/* Page Heading */}

            <section className="instruments-heading">

              <div className="instruments-heading-text">

                <span className="instruments-eyebrow">

                  {tradition.name} • Select an Instrument

                </span>

                <h1>Select an Instrument</h1>

                <p>{tradition.description}</p>

              </div>

              <button
                type="button"
                className="intro-button"
                disabled
                title="Intro audio coming soon"
              >

                <PlayCircle size={16} />

                Listen to Intro

              </button>

            </section>

            {/* Instrument Cards */}

            {instruments.length === 0 && (

              <p>No instruments found.</p>

            )}

            <div
              className={`instruments-grid ${
                showHeritage
                  ? "heritage-layout"
                  : instruments.length === 1
                  ? "single-instrument"
                  : ""
              }`}
            >

              {/* Dynamic Instrument Cards */}

              {instruments.map((instrument) => (

                <article
                  className="instrument-card"
                  key={instrument._id}
                >

                  <h2>{instrument.name}</h2>

                  <div className="instrument-image">

                    {instrumentImages[instrument.slug] ||
                    instrument.imageUrl ? (

                      <img
                        src={
                          instrumentImages[instrument.slug] ||
                          instrument.imageUrl
                        }
                        alt={instrument.name}
                      />

                    ) : (

                      <span>Image unavailable</span>

                    )}

                  </div>

                  <p className="instrument-description">

                    {instrument.description}

                  </p>

                  <div className="instrument-card-footer">

                    <Link
                      to={`/studio/${instrument.slug}`}
                      className="enter-studio-button"
                    >

                      Enter Studio

                      <ArrowRight size={17} />

                    </Link>

                  </div>

                </article>

              ))}

              {/* Cultural Heritage Panel */}

              {showHeritage && (

                <article className="cultural-heritage-card">

                  <span className="heritage-eyebrow">

                    Cultural Heritage

                  </span>

                  <h2>{heritage.title}</h2>

                  {/* Heritage Image */}

                  <div className={`heritage-image ${traditionSlug}-heritage-image`}>

                    <img
                      src={heritage.image}
                      alt={heritage.title}
                    />

                  </div>

                  {/* Heritage Description */}

                  <p className="heritage-description">

                    {heritage.description}

                  </p>

                  {/* Heritage Details */}

                  <div className="heritage-details">

                    {/* Region */}

                    <div className="heritage-detail">

                      <div className="heritage-icon">

                        <MapPin size={20} />

                      </div>

                      <div>

                        <span>Region</span>

                        <p>{heritage.region}</p>

                      </div>

                    </div>

                    {/* Traditional Performances */}

                    <div className="heritage-detail">

                      <div className="heritage-icon">

                        <Music size={20} />

                      </div>

                      <div>

                        <span>Traditional Performances</span>

                        <p>{heritage.performances}</p>

                      </div>

                    </div>

                    {/* Featured Instrument */}

                    <div className="heritage-detail">

                      <div className="heritage-icon">

                        <Drum size={20} />

                      </div>

                      <div>

                        <span>Featured Instrument</span>

                        <p>{heritage.featuredInstrument}</p>

                      </div>

                    </div>

                  </div>

                </article>

              )}

            </div>

          </>

        )}

        {/* Back Button */}

        <Link
          to="/traditions"
          className="instruments-back-button"
        >

          <ArrowLeft size={16} />

          Back

        </Link>

      </div>

    </main>

  );
}

export default Instruments;