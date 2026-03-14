import { useEffect, useState } from "react";
import { getInventory } from "../services/api";

export default function SupplyDashboard() {

  const [inventory, setInventory] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);

  // ---------------------------------------------------
  // Fetch Inventory
  // ---------------------------------------------------

  useEffect(() => {
    getInventory().then((res) => {

      const items = res.data;
      setInventory(items);

      // Identify low stock products
      const lowStock = items.filter((item) => item.stock_quantity < 20);
      setLowStockItems(lowStock);

    });
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Supply Dashboard
      </h1>

      {/* Low Stock Alerts */}

      <h2 className="text-2xl font-semibold mb-4">
        Low Stock Alerts
      </h2>

      <div className="grid md:grid-cols-3 gap-6 mb-8">

        {lowStockItems.length === 0 ? (
          <p className="text-gray-600">
            No low stock alerts
          </p>
        ) : (
          lowStockItems.map((item) => (

            <div
              key={item.product_id}
              className="bg-red-100 border border-red-300 p-4 rounded-lg"
            >

              <h3 className="font-bold text-red-700">
                {item.product_name}
              </h3>

              <p className="text-sm">
                Category: {item.category}
              </p>

              <p className="text-sm">
                Remaining Stock: {item.stock_quantity}
              </p>

            </div>

          ))
        )}

      </div>


      {/* Inventory Overview */}

      <h2 className="text-2xl font-semibold mb-4">
        Inventory Overview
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