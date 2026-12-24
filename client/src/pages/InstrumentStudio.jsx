import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  Home,
  ArrowLeft,
  PlayCircle,
  PauseCircle
} from "lucide-react";

import getaBera from "../assets/images/geta-bera.webp";
import thammettama from "../assets/images/thammettama.webp";
import yakBera from "../assets/images/yak-bera.webp";
import dawula from "../assets/images/dawula.webp";

import "../styles/InstrumentStudio.css";

const instrumentImages = {
  "geta-bera": getaBera,
  "thammettama": thammettama,
  "yak-bera": yakBera,
  "dawula": dawula
};

const traditionNames = {
  "up-country": "Up-Country",
  "low-country": "Low-Country",
  "sabaragamuwa": "Sabaragamuwa"
};

/* Anatomy order for Geta Bera */

const getaBeraOrder = [
  "Kanda",
  "Wedi Haada",
  "Bera Esa"
];

/* Temporary hotspot positions */

const hotspotPositions = {
  "geta-bera": {
    "Kanda": { x: 50, y: 48 },
    "Wedi Haada": { x: 65, y: 35 },
    "Bera Esa": { x: 20, y: 58 }
  }
};

/* Anatomy display titles */

const anatomyTitles = {
  "Kanda": "Kanda: Timber Body",
  "Wedi Haada": "Wedi Haada: Hide Tension Straps",
  "Bera Esa": "Bera Esa: Left & Right Drum Heads"
};

/* Instrument type labels */

const instrumentTypes = {
  "thammettama": "Twin Kettle-Drum • Stick Percussion",
  "yak-bera": "Cylindrical • Bare-Hand Percussion",
  "dawula": "Barrel Drum • Stick & Hand"
};

/* Sound pad labels */

const soundPadLabels = {
  "geta-bera": [
    "Left Pad (Bass)",
    "Right Pad (Treble)"
  ],

  "thammettama": [
    "Thama (Bass)",
    "Metta (Treble)"
  ],

  "yak-bera": [
    "Strike Left Head (Thon - Deep Bass)",
    "Strike Right Head (Jith - Sharp Slap)"
  ],

  "dawula": [
    "Strike Left Head (Bare Hand Bass)",
    "Strike Right Head (Kadippuwa Stick)"
  ]
};

function InstrumentStudio() {

  const { instrumentSlug } = useParams();

  const [instrument, setInstrument] = useState(null);
  const [anatomy, setAnatomy] = useState([]);
  const [rhythms, setRhythms] = useState([]);

  const [activePart, setActivePart] = useState(null);
  const [selectedRhythm, setSelectedRhythm] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* Audio states */

  const [audioError, setAudioError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(1);

  const rhythmAudioRef = useRef(null);
  const padAudioRef = useRef({});

  /* Stop sound pads when leaving the studio */

  useEffect(() => {

    const pads = padAudioRef.current;

    return () => {

      Object.values(pads).forEach((audio) => {
        audio.pause();
      });

      Object.keys(pads).forEach((key) => {
        delete pads[key];
      });

    };

  }, [instrumentSlug]);

  /* Fetch studio data */

  useEffect(() => {

    const controller = new AbortController();

    const fetchStudioData = async () => {

      setLoading(true);
      setError("");
      setInstrument(null);
      setAnatomy([]);
      setRhythms([]);
      setActivePart(null);
      setSelectedRhythm("");

      try {

        /* Get instrument */

        const instrumentResponse = await fetch(
          `http://localhost:5000/api/instruments/${instrumentSlug}`,
          { signal: controller.signal }
        );

        if (!instrumentResponse.ok) {
          throw new Error("Failed to load instrument");
        }

        const instrumentData =
          await instrumentResponse.json();

        /* Get anatomy and rhythms */

        const [anatomyResponse, rhythmResponse] =
          await Promise.all([

            fetch(
              `http://localhost:5000/api/anatomy/instrument/${instrumentData._id}`,
              { signal: controller.signal }
            ),

            fetch(
              `http://localhost:5000/api/rhythms/instrument/${instrumentData._id}`,
              { signal: controller.signal }
            )

          ]);

        if (!anatomyResponse.ok) {
          throw new Error("Failed to load anatomy");
        }

        if (!rhythmResponse.ok) {
          throw new Error("Failed to load rhythms");
        }

        const anatomyData =
          await anatomyResponse.json();

        const rhythmData =
          await rhythmResponse.json();

        /* Sort Geta Bera anatomy */

        if (instrumentSlug === "geta-bera") {

          const getOrder = (name) => {

            const index = getaBeraOrder.indexOf(name);

            return index === -1
              ? Number.MAX_SAFE_INTEGER
              : index;

          };

          anatomyData.sort(
            (a, b) =>
              getOrder(a.name) - getOrder(b.name)
          );

        }

        if (controller.signal.aborted) return;

        setInstrument(instrumentData);
        setAnatomy(anatomyData);
        setRhythms(rhythmData);

        setActivePart(
          anatomyData[0]?._id || null
        );

        setSelectedRhythm(
          rhythmData[0]?._id || ""
        );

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

    fetchStudioData();

    return () => controller.abort();

  }, [instrumentSlug]);

  const traditionSlug =
    instrument?.traditionId?.slug;

  const backUrl = traditionSlug
    ? `/traditions/${traditionSlug}`
    : "/traditions";

  const padLabels =
    soundPadLabels[instrumentSlug] ||
    ["Left Pad", "Right Pad"];

  const currentRhythm = rhythms.find(
    (rhythm) => rhythm._id === selectedRhythm
  );

  const rhythmUrl = currentRhythm?.audioUrl;

  /* Initialize rhythm audio and beat cycle */

  useEffect(() => {

    setIsPlaying(false);
    setCurrentBeat(1);
    setAudioError("");

    if (!rhythmUrl) return;

    const audio = new Audio(rhythmUrl);

    rhythmAudioRef.current = audio;

    const bpm = Number(currentRhythm?.bpm) || 100;

    const secondsPerBeat = 60 / bpm;

    const updateBeat = () => {

      const beat =
        Math.floor(
          audio.currentTime / secondsPerBeat
        ) % 4 + 1;

      setCurrentBeat(beat);

    };

    const onPlay = () => {
      setIsPlaying(true);
    };

    const onStop = () => {
      setIsPlaying(false);
    };

    const onEnded = () => {
      setIsPlaying(false);
      setCurrentBeat(1);
    };

    const onError = () => {
      setIsPlaying(false);
      setAudioError("Unable to load rhythm audio.");
    };

    audio.addEventListener("playing", onPlay);
    audio.addEventListener("pause", onStop);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audio.addEventListener("timeupdate", updateBeat);

    return () => {

      audio.removeEventListener("playing", onPlay);
      audio.removeEventListener("pause", onStop);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("timeupdate", updateBeat);

      audio.pause();

      rhythmAudioRef.current = null;

    };

  }, [instrumentSlug, rhythmUrl, currentRhythm?.bpm]);

  /* Play individual drum sounds */

  const playPad = async (url) => {

    if (!url) return;

    setAudioError("");

    const pads = padAudioRef.current;

    const audio =
      pads[url] || (pads[url] = new Audio(url));

    try {

      if (!audio.paused) {

        audio.pause();
        audio.currentTime = 0;

        return;

      }

      audio.currentTime = 0;

      await audio.play();

    } catch (error) {

      if (error.name !== "AbortError") {
        setAudioError("Unable to play drum sound.");
      }

    }

  };

  /* Play and pause rhythm */

  const toggleRhythm = async () => {

    const audio = rhythmAudioRef.current;

    if (!audio) return;

    setAudioError("");

    if (!audio.paused) {

      audio.pause();

      return;

    }

    try {

      await audio.play();

    } catch (error) {

      if (
        error.name !== "AbortError" &&
        rhythmAudioRef.current === audio
      ) {

        setAudioError(
          "Unable to play rhythm. Check the audio file path."
        );

      }

    }

  };

  /* Get hotspot positions */

  const getHotspotPosition = (part) => {

    if (
      Number.isFinite(part.positionX) &&
      Number.isFinite(part.positionY)
    ) {

      return {
        x: part.positionX,
        y: part.positionY
      };

    }

    return hotspotPositions[instrumentSlug]?.[part.name]
      || null;

  };

  return (

    <main
      className={`studio-page ${
        instrumentSlug === "thammettama"
          ? "thammettama-studio"
          : instrumentSlug === "yak-bera"
          ? "yak-bera-studio"
          : instrumentSlug === "dawula"
          ? "dawula-studio"
          : ""
      }`}
    >

      <div className="studio-container">

        {/* Navigation */}

        <header className="studio-header">

          <nav className="studio-breadcrumb">

            <Link to="/">Home</Link>

            <span>›</span>

            <Link to="/traditions">Regions</Link>

            {traditionSlug && (

              <>

                <span>›</span>

                <Link to={backUrl}>

                  {traditionNames[traditionSlug] ||
                    instrument?.traditionId?.name}

                </Link>

              </>

            )}

            <span>›</span>

            <span className="studio-current">

              {instrument
                ? `${instrument.name} Studio`
                : "Studio"}

            </span>

          </nav>

          <Link
            to="/"
            className="studio-home-button"
            aria-label="Home"
          >

            <Home size={18} />

          </Link>

        </header>

        {loading && <p>Loading studio...</p>}

        {error && <p role="alert">{error}</p>}

        {!loading && !error && instrument && (

          <>

            {/* Page Heading */}

            <section className="studio-heading">

              <h1>{instrument.name} Studio</h1>

              <span>
                Interactive Organology & Sound Lab
              </span>

            </section>

            {/* Studio Layout */}

            <div className="studio-layout">

              {/* LEFT: Anatomy Panel */}

              <section className="studio-panel anatomy-panel">

                <h2>Craftsmanship & Anatomy</h2>

                <p className="studio-panel-subtitle">

                  Toggle hotspot pins to inspect
                  traditional materials.

                </p>

                <div className="anatomy-list">

                  {anatomy.length === 0 && (

                    <p>No anatomy information found.</p>

                  )}

                  {anatomy.map((part, index) => (

                    <button
                      type="button"
                      key={part._id}
                      aria-pressed={activePart === part._id}
                      className={`anatomy-card ${
                        activePart === part._id
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        setActivePart(part._id)
                      }
                    >

                      <div className="anatomy-card-header">

                        <span className="anatomy-title">

                          {index + 1}.{" "}

                          {anatomyTitles[part.name] ||
                            part.name}

                        </span>

                        <span className="anatomy-number">

                          {index + 1}

                        </span>

                      </div>

                      <p>{part.description}</p>

                    </button>

                  ))}

                </div>

              </section>

              {/* CENTER: Instrument Panel */}

              <section className="studio-panel sound-panel">

                {/* Instrument title and type */}

                {(
                  instrumentSlug === "thammettama" ||
                  instrumentSlug === "yak-bera" ||
                  instrumentSlug === "dawula"
                ) && (

                  <div className="thammettama-card-header">

                    <h1>{instrument.name}</h1>

                    <span className="thammettama-type">

                      {instrumentTypes[instrumentSlug]}

                    </span>

                  </div>

                )}

                {/* Instrument Image */}

                <div className="studio-instrument-image">

                  <img
                    src={
                      instrumentImages[instrument.slug] ||
                      instrument.imageUrl
                    }
                    alt={instrument.name}
                  />

                  {/* Interactive Hotspots */}

                  {instrumentSlug !== "dawula" &&
                    anatomy.map((part, index) => {

                      const position =
                        getHotspotPosition(part);

                      if (!position) return null;

                      return (

                        <button
                          type="button"
                          key={part._id}
                          className={`studio-hotspot ${
                            activePart === part._id
                              ? "active"
                              : ""
                          }`}
                          style={{
                            left: `${position.x}%`,
                            top: `${position.y}%`
                          }}
                          title={part.name}
                          aria-label={`Inspect ${part.name}`}
                          aria-pressed={
                            activePart === part._id
                          }
                          onClick={() =>
                            setActivePart(part._id)
                          }
                        >

                          {index + 1}

                        </button>

                      );

                    })
                  }

                </div>

                {/* Interactive Sound Pads */}

                <div className="studio-sound-pads">

                  <button
                    type="button"
                    className="sound-pad left-pad"
                    disabled={!instrument.leftSoundUrl}
                    onClick={() =>
                      playPad(instrument.leftSoundUrl)
                    }
                    title={
                      instrument.leftSoundUrl
                        ? "Play drum sound"
                        : "Audio coming soon"
                    }
                  >

                    {padLabels[0]}

                  </button>

                  <button
                    type="button"
                    className="sound-pad right-pad"
                    disabled={!instrument.rightSoundUrl}
                    onClick={() =>
                      playPad(instrument.rightSoundUrl)
                    }
                    title={
                      instrument.rightSoundUrl
                        ? "Play drum sound"
                        : "Audio coming soon"
                    }
                  >

                    {padLabels[1]}

                  </button>

                </div>

                {/* Materials Section */}

                {(
                  instrumentSlug === "thammettama" ||
                  instrumentSlug === "yak-bera" ||
                  instrumentSlug === "dawula"
                ) && (

                  <div className="thammettama-materials">

                    <strong>Materials: </strong>

                    {instrument.materials?.join(", ")}

                  </div>

                )}

              </section>

              {/* RIGHT: Rhythm Player */}

              <section
                className={`studio-panel rhythm-panel ${
                  instrumentSlug === "geta-bera"
                    ? "geta-bera-rhythm"
                    : ""
                }`}
              >

                <h2>Ceremonial Cadence Player</h2>

                <p className="studio-panel-subtitle">

                  {instrumentSlug === "dawula"
                    ? "Select a Sabaragamuwa dance or processional rhythm."
                    : "Select a traditional rhythm cycle."}

                </p>

                <div className="rhythm-selection">

                  <label htmlFor="rhythm-select">

                    {instrumentSlug === "dawula"
                      ? "Rhythm Cycle"
                      : "Preset Rhythm Beat"}

                  </label>

                  <select
                    id="rhythm-select"
                    value={selectedRhythm}
                    onChange={(event) =>
                      setSelectedRhythm(event.target.value)
                    }
                    disabled={rhythms.length === 0}
                  >

                    {rhythms.length === 0 && (

                      <option value="">

                        No rhythms available

                      </option>

                    )}

                    {rhythms.map((rhythm) => (

                      <option
                        key={rhythm._id}
                        value={rhythm._id}
                      >

                        {rhythm.name}

                      </option>

                    ))}

                  </select>

                </div>

                {/* Animated Rhythm Visualizer */}

                <div
                  className={`rhythm-visualizer ${
                    isPlaying ? "playing" : ""
                  }`}
                  aria-hidden="true"
                >

                  {[32, 48, 24, 56, 40, 48, 28, 44]
                    .map((height, index) => (

                      <span
                        key={index}
                        className="rhythm-bar"
                        style={{
                          height: `${height}px`,
                          animationDelay: `${index * 0.09}s`
                        }}
                      />

                    ))}

                </div>

                {/* Beat Cycle Preview */}

                <div className="beat-cycle-section">

                  <span className="beat-cycle-label">

                    Beat Cycle (1 - 2 - 3 - 4)

                  </span>

                  <div className="beat-cycle">

                    {[1, 2, 3, 4].map((beat) => (

                      <div
                        key={beat}
                        className={`beat-item ${
                          beat === currentBeat
                            ? "active"
                            : ""
                        }`}
                      >

                        <span className="beat-dot" />

                        <span>{beat}</span>

                      </div>

                    ))}

                  </div>

                </div>

                {/* Play / Pause Button */}

                <button
                  type="button"
                  className="rhythm-play-button"
                  disabled={!rhythmUrl}
                  onClick={toggleRhythm}
                  title={
                    rhythmUrl
                      ? "Play or pause rhythm"
                      : "Rhythm audio coming soon"
                  }
                >

                  {isPlaying
                    ? <PauseCircle size={18} />
                    : <PlayCircle size={18} />
                  }

                  {isPlaying ? "Pause" : "Play"}

                </button>

                {/* Audio Status */}

                <p
                  className="studio-audio-note"
                  role="status"
                >

                  {audioError || (
                    rhythmUrl
                      ? (
                        isPlaying
                          ? "Now playing"
                          : "Ready to play"
                      )
                      : (
                        currentRhythm
                          ? "Audio playback coming soon"
                          : "No rhythm selected"
                      )
                  )}

                </p>

              </section>

            </div>

          </>

        )}

        {/* Back Button */}

        <Link
          to={backUrl}
          className="studio-back-button"
        >

          <ArrowLeft size={16} />

          Back

        </Link>

      </div>

    </main>

  );

}

export default InstrumentStudio;