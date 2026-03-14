import { useEffect, useState } from "react";
import MapView from "../components/MapView";
import OfferCard from "../components/OfferCard";
import { getStores, getOffers } from "../services/api";

export default function CustomerDashboard() {

  const [customerLocation, setCustomerLocation] = useState(null);
  const [stores, setStores] = useState([]);
  const [offers, setOffers] = useState([]);

  // ---------------------------------------------------
  // Get Customer Location
  // ---------------------------------------------------

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      setCustomerLocation([lat, lon]);

    });
  }, []);


  // ---------------------------------------------------
  // Fetch Stores
  // ---------------------------------------------------

  useEffect(() => {
    getStores().then((res) => {
      setStores(res.data);
    });
  }, []);


  // ---------------------------------------------------
  // Fetch Offers
  // ---------------------------------------------------

  useEffect(() => {
    getOffers().then((res) => {
      setOffers(res.data);
    });
  }, []);


  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Customer Dashboard
      </h1>

      {/* Map Section */}

      <div className="mb-8">
        <MapView
          customerLocation={customerLocation}
          stores={stores}
        />
      </div>


      {/* Offers Section */}

      <h2 className="text-2xl font-semibold mb-4">
        Available Offers
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {offers.map((offer) => (
          <OfferCard key={offer.offer_id} offer={offer} />
        ))}

      </div>

    </div>
  );
}