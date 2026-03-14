export default function OfferCard({ offer }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition">

      {/* Offer Title */}
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        🔥 {offer.discount}% OFF
      </h2>

      {/* Product Name */}
      <p className="text-lg text-gray-700 mb-1">
        {offer.product_name || "Product"}
      </p>

      {/* Store Name */}
      <p className="text-gray-500 mb-2">
        Store: {offer.store_name || "Retail Store"}
      </p>

      {/* Validity */}
      <p className="text-sm text-gray-400">
        Valid from {offer.valid_from} to {offer.valid_to}
      </p>

      {/* Action Button */}
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        View Offer
      </button>

    </div>
  );
}