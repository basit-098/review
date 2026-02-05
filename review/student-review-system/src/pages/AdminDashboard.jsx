import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { calculateStats, getCurrentUser, readReviews, SUBJECTS } from '../utils/storage'

const AdminDashboard = () => {
	const navigate = useNavigate()
	const user = getCurrentUser()

	useEffect(() => {
		if (!user || user.role !== 'admin') {
			navigate('/login')
		}
	}, [])

	const [filter, setFilter] = useState('All')
	const reviews = readReviews()
	const filtered = useMemo(() => filter==='All' ? reviews : reviews.filter(r => r.subject === filter), [filter, reviews])
	const stats = calculateStats(filtered)

	if (!user || user.role !== 'admin') return null

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<h2 className="text-3xl font-bold tracking-tight">Admin Dashboard</h2>
				<p className="text-sm text-gray-600">Total Reviews: <span className="font-semibold">{filtered.length}</span></p>
			</div>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
				<div className="bg-white p-4 rounded-xl shadow-sm border">
					<p className="text-sm text-gray-500">Average Rating</p>
					<p className="text-3xl font-semibold">{stats.averageRating}</p>
				</div>
				<div className="bg-white p-4 rounded-xl shadow-sm border">
					<p className="text-sm text-gray-500">Most Reviewed Subject</p>
					<p className="text-3xl font-semibold">{stats.mostReviewedSubject}</p>
				</div>
			</div>

			<div className="flex items-center justify-between">
				<label className="text-sm">Filter by subject:</label>
				<select value={filter} onChange={e=>setFilter(e.target.value)} className="rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500">
					<option>All</option>
					{SUBJECTS.map(s => <option key={s}>{s}</option>)}
				</select>
			</div>

			<div className="overflow-auto bg-white rounded-xl shadow-sm border">
				<table className="min-w-full text-left text-sm">
					<thead className="bg-gray-50">
						<tr>
							<th className="px-4 py-2">Name</th>
							<th className="px-4 py-2">Email</th>
							<th className="px-4 py-2">Subject</th>
							<th className="px-4 py-2">Rating</th>
							<th className="px-4 py-2">Review Description</th>
							<th className="px-4 py-2">Date Submitted</th>
						</tr>
					</thead>
					<tbody>
						{filtered.map((r, idx) => (
							<tr key={idx} className="border-t">
								<td className="px-4 py-2 whitespace-nowrap">{r.name}</td>
								<td className="px-4 py-2 whitespace-nowrap">{r.email}</td>
								<td className="px-4 py-2 whitespace-nowrap">{r.subject}</td>
								<td className="px-4 py-2 whitespace-nowrap">{r.rating}</td>
								<td className="px-4 py-2">{r.description}</td>
								<td className="px-4 py-2 whitespace-nowrap">{new Date(r.createdAt).toLocaleString()}</td>
							</tr>
						))}
						{filtered.length === 0 && (
							<tr>
								<td className="px-4 py-4 text-center text-gray-500" colSpan={6}>No reviews found.</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	)
}

export default AdminDashboard


