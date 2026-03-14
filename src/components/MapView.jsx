import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView({ customerLocation, stores }) {

  const defaultPosition = customerLocation || [17.385, 78.486]; // fallback

  return (
    <div className="w-full h-[500px] rounded-xl overflow-hidden shadow-lg">

      <MapContainer
        center={defaultPosition}
        zoom={14}
        scrollWheelZoom={true}
        className="h-full w-full"
      >

        {/* Map tiles */}
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Customer Marker */}
        {customerLocation && (
          <>
            <Marker position={customerLocation}>
              <Popup>
                You are here
              </Popup>
            </Marker>

            {/* Geofence Radius */}
            <Circle
              center={customerLocation}
              radius={300}
              pathOptions={{ color: "blue" }}
            />
          </>
        )}

        {/* Store Markers */}
        {stores && stores.map((store) => (
          <Marker
            key={store.store_id}
            position={[store.latitude, store.longitude]}
          >
            <Popup>
              <div>
                <h3 className="font-bold">{store.store_name}</h3>
                <p>Geofence: {store.geofence_radius}m</p>
              </div>
            </Popup>
          </Marker>
        ))}

      </MapContainer>

    </div>
  );
}