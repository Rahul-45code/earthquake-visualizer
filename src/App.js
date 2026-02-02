import { useEffect, useState } from "react";
import EarthquakeMap from "./EarthquakeMap";
import "./App.css";

function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // NEW: minimum magnitude filter
  const [minMag, setMinMag] = useState(0);

  useEffect(() => {
    fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch earthquake data");
        }
        return res.json();
      })
      .then((data) => {
        setEarthquakes(data.features);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // NEW: filter earthquakes by magnitude
  const filteredEarthquakes = earthquakes.filter(
    (eq) => eq.properties.mag >= minMag
  );

  if (loading) return <h2 className="status">Loading earthquake data...</h2>;
  if (error) return <h2 className="status error">Error: {error}</h2>;

  return (
    <div>
      <header className="header">🌍 Earthquake Visualizer</header>

      {/* NEW: slider control */}
      <div className="controls">
        <label>Minimum Magnitude: {minMag}</label>
        <br />
        <input
          type="range"
          min="0"
          max="8"
          step="0.5"
          value={minMag}
          onChange={(e) => setMinMag(e.target.value)}
        />
      </div>

      {/* send filtered data to map */}
      <EarthquakeMap earthquakes={filteredEarthquakes} />
    </div>
  );
}

export default App;
