import React, { useState, useEffect } from 'react'

export default function AllSports() {
  const sports_list = [
    "Cricket", "Volleyball", "Basketball", "Badminton", "Kabaddi", "Kho-Kho", "Table Tennis" , "Swimming" , "Tennis"
  ]

  const [selectedSport, setSelectedSport] = useState(sports_list[0])
  const [equipmentList, setEquipmentList] = useState([]) // all equipment for a sport
  const [selectedItem, setSelectedItem] = useState(null) // one item clicked
  const [selectedEquipment, setSelectedEquipment] = useState(null) // full detail of item
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch all equipment for the selected sport
  useEffect(() => {
    if (!selectedSport) return
    setLoading(true)
    setError(null)
    setSelectedItem(null)
    setSelectedEquipment(null)

    fetch(`${import.meta.env.VITE_API_URL}/equipment/sport/${selectedSport}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`)
        return res.json()
      })
      .then(data => {
        setEquipmentList(Array.isArray(data) ? data : [data])
      })
      .catch(err => {
        console.error(err)
        setError('Failed to fetch equipment data.')
      })
      .finally(() => setLoading(false))
  }, [selectedSport])

  // Fetch specific item details when clicked
  useEffect(() => {
    if (!selectedItem) return
    setLoading(true)
    setError(null)

    fetch(`${import.meta.env.VITE_API_URL}/equipment`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`)
        return res.json()
      })
      .then(data => setSelectedEquipment(data))
      .catch(err => {
        console.error(err)
        setError('Failed to fetch item details.')
      })
      .finally(() => setLoading(false))
  }, [selectedItem])

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100 mt-22">
      {/* Sidebar */}
      <div className="w-full md:w-1/4 bg-white shadow-lg border-r border-gray-200">
        <h2 className="text-xl font-semibold p-4 border-b text-gray-800">
          Sports List
        </h2>
        <ul className="flex flex-col">
          {sports_list.map((sport, i) => (
            <li
              key={i}
              onClick={() => setSelectedSport(sport)}
              className={`cursor-pointer px-4 py-3 border-b hover:bg-blue-100 transition-all 
              ${selectedSport === sport ? 'bg-blue-500 text-white font-medium' : 'text-gray-700'}`}
            >
              {sport}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-6 overflow-y-auto">
        {loading ? (
          <p className="text-gray-500 text-center">Loading...</p>
        ) : error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : !selectedEquipment ? (
          <div>
            <h1 className="text-2xl font-bold text-blue-600 mb-4 text-center mt-6">
              {selectedSport} Equipment
            </h1>
            {equipmentList.length > 0 ? (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {equipmentList.map((eq, i) => (
                  <li
                    key={i}
                    onClick={() => setSelectedItem(eq.nameOfEquipment)}
                    className="p-4 bg-white rounded-xl shadow cursor-pointer hover:bg-blue-100 transition"
                  >
                    <strong>{eq.nameOfEquipment}</strong>
                    <p className="text-sm text-gray-600">
                      Quantity Available: {eq.quantityAvailable}
                    </p>
                    <p className="text-sm text-gray-600">
                      Status: {eq.status}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-center">No equipment found.</p>
            )}
          </div>
        ) : (
          <div className="bg-white p-6 rounded-2xl shadow-md max-w-3xl mx-auto">
            <button
              onClick={() => setSelectedEquipment(null)}
              className="mb-4 text-blue-600 hover:text-blue-800"
            >
              ← 
            </button>

            <h1 className="text-3xl font-bold text-blue-600 mb-4 text-center">
              {selectedEquipment.nameOfEquipment}
            </h1>
            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <p><strong>Issuer:</strong> {selectedEquipment.issuer}</p>
              <p><strong>Issue Date:</strong> {selectedEquipment.issueDate}</p>
              <p><strong>Return Date:</strong> {selectedEquipment.returnDate}</p>
              <p><strong>Available:</strong> {selectedEquipment.available ? 'Yes' : 'No'}</p>
              <p><strong>Status:</strong> {selectedEquipment.status}</p>
              <p><strong>Total Quantity:</strong> {selectedEquipment.totalQuantity}</p>
              <p><strong>Issued Quantity:</strong> {selectedEquipment.issuedQuantity}</p>
              <p><strong>Quantity Available:</strong> {selectedEquipment.quantityAvailable}</p>
              <p><strong>Fine:</strong> ₹{selectedEquipment.fine}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}