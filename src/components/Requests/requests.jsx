import React, { useEffect, useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'

export default function EquipmentRequests() {
  const [requests, setRequests] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [newRequest, setNewRequest] = useState({
    equipmentName: '',
    email: '',
  })

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = () => {
    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/requests`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch requests')
        return res.json()
      })
      .then(data => setRequests(data))
      .catch(() => setError('Failed to load requests'))
      .finally(() => setLoading(false))
  }

  const filteredRequests = requests.filter(req =>
    req.equipmentName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const method = editingId ? 'PUT' : 'POST'
    const url = editingId
      ? `${import.meta.env.VITE_API_URL}/requests/${editingId}`
      : `${import.meta.env.VITE_API_URL}/requests`

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newRequest),
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to save request')
        return res.json()
      })
      .then(() => {
        fetchRequests()
        setShowForm(false)
        setEditingId(null)
        setNewRequest({ equipmentName: '', email: '' })
      })
      .catch(() => setError('Could not save request'))
      .finally(() => setLoading(false))
  }

  const handleDelete = id => {
    if (!confirm('Are you sure you want to delete this request?')) return
    fetch(`${import.meta.env.VITE_API_URL}/requests/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete request')
        fetchRequests()
      })
      .catch(() => setError('Could not delete request'))
  }

  const handleEdit = req => {
    setEditingId(req.id)
    setNewRequest({
      equipmentName: req.equipmentName,
      email: req.user?.email || '',
    })
    setShowForm(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 mt-22">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold text-gray-800">Equipment Requests</h1>
        <button
          onClick={() => {
            setShowForm(!showForm)
            setEditingId(null)
            setNewRequest({ equipmentName: '', email: '' })
          }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          <Plus size={20} /> {showForm ? 'Cancel' : 'New Request'}
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by equipment..."
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto mb-10"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
            {editingId ? 'Edit Request' : 'Create Equipment Request'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Equipment Name"
              value={newRequest.equipmentName}
              onChange={e =>
                setNewRequest({ ...newRequest, equipmentName: e.target.value })
              }
              className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newRequest.email}
              onChange={e =>
                setNewRequest({ ...newRequest, email: e.target.value })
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
              ? 'Update Request'
              : 'Create Request'}
          </button>
        </form>
      )}

      {loading ? (
        <p className="text-gray-500 text-center mt-10">Loading requests...</p>
      ) : error ? (
        <p className="text-red-500 text-center mt-10">{error}</p>
      ) : filteredRequests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRequests.map(req => (
            <div
              key={req.id}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {req.equipmentName}
              </h2>
              <p className="text-gray-500 text-sm">
                Status: <span className="font-medium">{req.status}</span>
              </p>
              <p className="text-gray-500 text-sm">
                Requested By: <span className="font-medium">{req.user?.name}</span>
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Date:{' '}
                {new Date(req.requestDate).toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => handleEdit(req)}
                  className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-full"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(req.id)}
                  className="p-2 bg-red-100 hover:bg-red-200 rounded-full"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-16">No requests found.</p>
      )}
    </div>
  )
}