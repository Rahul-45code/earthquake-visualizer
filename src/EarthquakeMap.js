import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function getColor(mag) {
  if (mag >= 6) return "red";
  if (mag >= 4) return "orange";
  return "green";
}

export default function EarthquakeMap({ earthquakes }) {
  return (
    <MapContainer center={[20, 0]} zoom={2} style={{ height: "100vh", width: "100%" }}>
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {earthquakes.map((eq) => {
        const [lng, lat] = eq.geometry.coordinates;
        const magnitude = eq.properties.mag;

        return (
          <CircleMarker
            key={eq.id}
            center={[lat, lng]}
            radius={magnitude * 4}
            color={getColor(magnitude)}
            fillOpacity={0.7}
          >
            <Popup>
              <strong>Location:</strong> {eq.properties.place} <br />
              <strong>Magnitude:</strong> {magnitude} <br />
              <strong>Time:</strong>{" "}
              {new Date(eq.properties.time).toLocaleString()}
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
