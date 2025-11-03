import React, { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'

export default function Events() {
  const [events, setEvents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [eventName, setEventName] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [eventLocation, setEventLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchEvents = () => {
    fetch(`${import.meta.env.VITE_API_URL}/events`)
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error('Failed to fetch events:', err))
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const handleCreateEvent = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: eventName,
          date: eventDate,
          location: eventLocation,
        }),
      })

      if (!res.ok) throw new Error('Failed to create event')

      setEventName('')
      setEventDate('')
      setEventLocation('')
      setShowForm(false)
      fetchEvents() // refresh list
    } catch (err) {
      console.error(err)
      setError('Error creating event. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const filteredEvents = events.filter(event =>
    event.name?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50 p-8 relative mt-22">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">All Events</h1>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          <Plus size={20} /> Create
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search events..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredEvents.map((event, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition cursor-pointer"
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {event.name}
              </h2>
              <p className="text-gray-500">{event.date}</p>
              <p className="text-gray-600 mt-2">{event.location}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-16">No events found.</p>
      )}

      {/* Create Event Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={22} />
            </button>

            <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
              Create New Event
            </h2>

            <form onSubmit={handleCreateEvent} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Event Name"
                className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={eventName}
                onChange={e => setEventName(e.target.value)}
                required
              />

              <input
                type="date"
                className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={eventDate}
                onChange={e => setEventDate(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Event Location"
                className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={eventLocation}
                onChange={e => setEventLocation(e.target.value)}
                required
              />

              {error && <p className="text-red-500 text-center">{error}</p>}

              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Creating...' : 'Create Event'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}