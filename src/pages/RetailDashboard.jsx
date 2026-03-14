import { useEffect, useState } from "react";
import AnalyticsCard from "../components/AnalyticsCard";
import { getInventory, getOffers, getTransactions } from "../services/api";

export default function RetailDashboard() {

  const [inventory, setInventory] = useState([]);
  const [offers, setOffers] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // ---------------------------------------------------
  // Fetch Inventory
  // ---------------------------------------------------

  useEffect(() => {
    getInventory().then((res) => {
      setInventory(res.data);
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

  // ---------------------------------------------------
  // Fetch Transactions
  // ---------------------------------------------------

  useEffect(() => {
    getTransactions().then((res) => {
      setTransactions(res.data);
    });
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Retail Dashboard
      </h1>

      {/* Analytics Section */}

      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <AnalyticsCard
          title="Products in Inventory"
          value={inventory.length}
          icon="📦"
        />

        <AnalyticsCard
          title="Active Offers"
          value={offers.length}
          icon="🔥"
        />

        <AnalyticsCard
          title="Total Transactions"
          value={transactions.length}
          icon="💰"
        />

      </div>


      {/* Inventory Table */}

      <h2 className="text-2xl font-semibold mb-4">
        Inventory
      </h2>

      <div className="bg-white shadow rounded-lg overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
            </tr>
          </thead>

          <tbody>

            {inventory.map((item) => (

              <tr key={item.product_id} className="border-t">

                <td className="p-3">{item.product_name}</td>
                <td className="p-3">{item.category}</td>
                <td className="p-3">₹{item.price}</td>
                <td className="p-3">{item.stock_quantity}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}