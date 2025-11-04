import React, { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'

export default function Teams() {
  const [teams, setTeams] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [newTeam, setNewTeam] = useState({
    name: '',
    coach: '',
    captain: '',
    sport: '',
  })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  // Fetch all teams
  useEffect(() => {
    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/teams`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch teams')
        return res.json()
      })
      .then(data => setTeams(data))
      .catch(err => {
        console.error(err)
        setError('Failed to load teams.')
      })
      .finally(() => setLoading(false))
  }, [])

  // Filter by search term
  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Handle create new team
  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    fetch(`${import.meta.env.VITE_API_URL}/teams`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTeam),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to create team')
        return res.json()
      })
      .then(data => {
        setTeams([...teams, data])
        setNewTeam({ name: '', coach: '', captain: '', sport: '' })
        setShowForm(false)
      })
      .catch(err => {
        console.error(err)
        setError('Could not create team.')
      })
      .finally(() => setLoading(false))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 mt-22">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">All Teams</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          <Plus size={20} /> {showForm ? 'Cancel' : 'Create'}
        </button>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search teams..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Create Team Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto mb-10"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
            Create New Team
          </h2>

          <div className="grid grid-cols-1 gap-4">
            <input
              type="text"
              placeholder="Team Name"
              value={newTeam.name}
              onChange={e => setNewTeam({ ...newTeam, name: e.target.value })}
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Coach Name"
              value={newTeam.coach}
              onChange={e => setNewTeam({ ...newTeam, coach: e.target.value })}
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Captain Name"
              value={newTeam.captain}
              onChange={e => setNewTeam({ ...newTeam, captain: e.target.value })}
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Sport"
              value={newTeam.sport}
              onChange={e => setNewTeam({ ...newTeam, sport: e.target.value })}
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Team'}
          </button>
        </form>
      )}

      {/* Teams List */}
      {loading ? (
        <p className="text-gray-500 text-center mt-10">Loading teams...</p>
      ) : error ? (
        <p className="text-red-500 text-center mt-10">{error}</p>
      ) : filteredTeams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredTeams.map(team => (
            <div
              key={team.id}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition cursor-pointer"
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {team.name}
              </h2>
              <p className="text-gray-600">Sport: {team.sport}</p>
              <p className="text-gray-500 mt-1">Coach: {team.coach}</p>
              <p className="text-gray-500">Captain: {team.captain}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-16">No teams found.</p>
      )}
    </div>
  )
}