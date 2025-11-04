import axios from "axios";
import { useEffect, useState } from "react";

const Equipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/equipment`);
        console.log(response.data);
        setEquipment(response.data);
      } catch (error) {
        console.error("Error fetching equipment:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipment();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-blue-700 font-semibold text-lg animate-pulse">
        Loading equipment...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-8">
      <h1 className="text-center font-extrabold text-4xl text-blue-800 mb-8 drop-shadow-sm">
        Equipments
      </h1>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {equipment.map((eq) => (
          <div
            key={eq.id}
            className="bg-white border border-gray-200 shadow-md hover:shadow-lg transition-all duration-200 rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-2xl font-bold text-blue-700">{eq.sportName}</h2>
              <span
                className={`px-3 py-1 text-sm font-semibold rounded-full ${
                  eq.status === "Available"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-400"
                }`}
              >
                {eq.status}
              </span>
            </div>

            <p className="text-gray-700 mb-1">
              <span className="font-semibold">Equipment:</span> {eq.nameOfEquipment}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-semibold">Issuer:</span> {eq.issuer}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-semibold">Available Quantity:</span> {eq.quantityAvailable} /{" "}
              {eq.totalQuantity}
            </p>

            <div>
              <p className="font-semibold text-gray-800 mb-2">Items Included:</p>
              <ul className="flex flex-wrap gap-2">
                {eq.items?.map((item, index) => (
                  <li
                    key={index}
                    className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {eq.available ? (
              <p className="mt-4 text-green-600 font-semibold">✅ Currently Available</p>
            ) : (
              <p className="mt-4 text-red-400 font-semibold">❌ Not Available</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Equipment;
