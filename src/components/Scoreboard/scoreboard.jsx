import React, { useEffect, useState } from 'react'
import { Plus, Trash2, Edit } from 'lucide-react'

export default function Scoreboard() {
  const [scoreboards, setScoreboards] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [newScoreboard, setNewScoreboard] = useState({
    sportsName: '',
    teamA: '',
    teamB: '',
    scoreA: '',
    scoreB: '',
    status: '',
    winner: '',
    losser: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch all scoreboards
  useEffect(() => {
    loadScoreboards()
  }, [])

  const loadScoreboards = () => {
    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/scoreboards`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch scoreboards')
        return res.json()
      })
      .then(data => setScoreboards(data))
      .catch(() => setError('Failed to load scoreboards'))
      .finally(() => setLoading(false))
  }

  // Filter by search term
  const filteredScoreboards = scoreboards.filter(s =>
    s.sportsName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Handle create/update
  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const method = editingId ? 'PUT' : 'POST'
    const url = editingId
      ? `${import.meta.env.VITE_API_URL}/scoreboards/${editingId}`
      : `${import.meta.env.VITE_API_URL}/scoreboards`

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newScoreboard),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save scoreboard')
        return res.json()
      })
      .then(() => {
        loadScoreboards()
        setShowForm(false)
        setEditingId(null)
        setNewScoreboard({
          sportsName: '',
          teamA: '',
          teamB: '',
          scoreA: '',
          scoreB: '',
          status: '',
          winner: '',
          losser: '',
        })
      })
      .catch(() => setError('Could not save scoreboard'))
      .finally(() => setLoading(false))
  }

  // Delete scoreboard
  const handleDelete = id => {
    if (!confirm('Are you sure you want to delete this scoreboard?')) return
    fetch(`${import.meta.env.VITE_API_URL}/scoreboards/${id}`, {
      method: 'DELETE',
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete')
        loadScoreboards()
      })
      .catch(() => setError('Could not delete scoreboard'))
  }

  // Edit scoreboard
  const handleEdit = s => {
    setEditingId(s.id)
    setNewScoreboard(s)
    setShowForm(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 mt-22">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">
          All Scoreboards
        </h1>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            setNewScoreboard({
              sportsName: '',
              teamA: '',
              teamB: '',
              scoreA: '',
              scoreB: '',
              status: '',
              winner: '',
              losser: '',
            })
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          <Plus size={20} /> {showForm ? 'Cancel' : 'Create'}
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by sport..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto mb-10"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
            {editingId ? 'Edit Scoreboard' : 'Create Scoreboard'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Sport Name"
              value={newScoreboard.sportsName}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, sportsName: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Team A"
              value={newScoreboard.teamA}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, teamA: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Team B"
              value={newScoreboard.teamB}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, teamB: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="number"
              placeholder="Score A"
              value={newScoreboard.scoreA}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, scoreA: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="number"
              placeholder="Score B"
              value={newScoreboard.scoreB}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, scoreB: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Status"
              value={newScoreboard.status}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, status: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Winner"
              value={newScoreboard.winner}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, winner: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="text"
              placeholder="Loser"
              value={newScoreboard.losser}
              onChange={e =>
                setNewScoreboard({ ...newScoreboard, losser: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            disabled={loading}
          >
            {loading
              ? 'Saving...'
              : editingId
              ? 'Update Scoreboard'
              : 'Create Scoreboard'}
          </button>
        </form>
      )}

      {/* List */}
      {loading ? (
        <p className="text-gray-500 text-center mt-10">Loading scoreboards...</p>
      ) : error ? (
        <p className="text-red-500 text-center mt-10">{error}</p>
      ) : filteredScoreboards.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScoreboards.map(s => (
            <div
              key={s.id}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {s.sportsName}
              </h2>
              <p className="text-gray-600">
                {s.teamA} ({s.scoreA}) vs {s.teamB} ({s.scoreB})
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Status: {s.status} | Winner: {s.winner}
              </p>
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => handleEdit(s)}
                  className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-full"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="p-2 bg-red-100 hover:bg-red-200 rounded-full"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-16">No scoreboards found.</p>
      )}
    </div>
  )
}