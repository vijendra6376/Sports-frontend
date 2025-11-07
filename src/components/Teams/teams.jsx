import React, { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'

export default function Teams() {
  const [teams, setTeams] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)

  const [newTeam, setNewTeam] = useState({
    teamName: '',
    coachName: '',
    captain: '',
    viceCaptain: '',
    sportName: '',
    playersCount: 0,
  })

  // ✅ Fetch all teams from backend
  useEffect(() => {
    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/teams`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch teams')
        return res.json()
      })
      .then(data => {
        setTeams(data)
        setError(null)
      })
      .catch(() => setError('Unable to load teams. Please try again later.'))
      .finally(() => setLoading(false))
  }, [])

  // ✅ Filter teams by search
  const filteredTeams = teams.filter(team =>
    team.teamName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // ✅ Handle create new team
  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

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
        setMessage('✅ Team created successfully!')
        setNewTeam({
          teamName: '',
          coachName: '',
          captain: '',
          viceCaptain: '',
          sportName: '',
          playersCount: 0,
        })
        setShowForm(false)
      })
      .catch(() => setError('❌ Failed to create team.'))
      .finally(() => setLoading(false))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 mt-20">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">🏆 All Teams</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
            showForm
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {showForm ? <X size={20} /> : <Plus size={20} />} 
          {showForm ? 'Cancel' : 'Create'}
        </button>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍 Search teams..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Alert Messages */}
      {error && (
        <div className="bg-red-100 text-red-700 border border-red-300 rounded-lg p-3 mb-4 text-center">
          {error}
        </div>
      )}
      {message && (
        <div className="bg-green-100 text-green-700 border border-green-300 rounded-lg p-3 mb-4 text-center">
          {message}
        </div>
      )}

      {/* Create Team Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-lg max-w-lg mx-auto mb-10 animate-fadeIn"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
            📝 Create New Team
          </h2>

          <div className="grid grid-cols-1 gap-4">
            <input
              type="text"
              placeholder="Team Name"
              value={newTeam.teamName}
              onChange={e => setNewTeam({ ...newTeam, teamName: e.target.value })}
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Coach Name"
              value={newTeam.coachName}
              onChange={e => setNewTeam({ ...newTeam, coachName: e.target.value })}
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
              placeholder="Vice Captain Name"
              value={newTeam.viceCaptain}
              onChange={e =>
                setNewTeam({ ...newTeam, viceCaptain: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              placeholder="Sport Name"
              value={newTeam.sportName}
              onChange={e =>
                setNewTeam({ ...newTeam, sportName: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="number"
              placeholder="Number of Players"
              value={newTeam.playersCount}
              onChange={e =>
                setNewTeam({
                  ...newTeam,
                  playersCount: parseInt(e.target.value, 10),
                })
              }
              className="border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Team'}
          </button>
        </form>
      )}

      {/* Teams List */}
      {loading ? (
        <p className="text-gray-500 text-center mt-10">Loading teams...</p>
      ) : filteredTeams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredTeams.map(team => (
            <div
              key={team.id}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition cursor-pointer border border-gray-100"
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {team.teamName}
              </h2>
              <p className="text-gray-600">🏅 Sport: {team.sportName}</p>
              <p className="text-gray-500 mt-1">👨‍🏫 Coach: {team.coachName}</p>
              <p className="text-gray-500">🧢 Captain: {team.captain}</p>
              {team.viceCaptain && (
                <p className="text-gray-500">🤝 Vice Captain: {team.viceCaptain}</p>
              )}
              <p className="text-gray-500 mt-2">👥 Players: {team.playersCount}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-16">No teams found.</p>
      )}
    </div>
  )
}
