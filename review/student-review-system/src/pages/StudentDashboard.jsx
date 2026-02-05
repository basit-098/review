import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, SUBJECTS, readReviews, writeReviews } from '../utils/storage'

const Star = ({ filled, onClick, onMouseEnter, onMouseLeave }) => (
	<button
		type="button"
		onClick={onClick}
		onMouseEnter={onMouseEnter}
		onMouseLeave={onMouseLeave}
		className={`text-2xl transition-colors ${filled ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-300'}`}
	>
		★
	</button>
)

const StudentDashboard = () => {
	const navigate = useNavigate()
	const user = getCurrentUser()

	useEffect(() => {
		if (!user || user.role !== 'student') {
			navigate('/login')
		}
	}, [])

	const [subject, setSubject] = useState(SUBJECTS[0])
	const [rating, setRating] = useState(0)
	const [description, setDescription] = useState('')
	const [hoverRating, setHoverRating] = useState(0)
	const [success, setSuccess] = useState('')

	const stars = useMemo(() => [1,2,3,4,5], [])

	const handleSubmit = (e) => {
		e.preventDefault()
		if (rating === 0) return
		const reviews = readReviews()
		const review = {
			name: user.name,
			email: user.email,
			subject,
			rating,
			description,
			createdAt: new Date().toISOString(),
		}
		writeReviews([review, ...reviews])
		setSuccess('Review submitted successfully!')
		setRating(0)
		setHoverRating(0)
		setDescription('')
	}

	if (!user || user.role !== 'student') return null

	return (
		<div className="max-w-2xl mx-auto">
			<h2 className="text-3xl font-bold tracking-tight">Student Dashboard</h2>
			<form onSubmit={handleSubmit} className="mt-6 space-y-5 bg-white p-6 rounded-xl shadow-sm border">
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					<div>
						<label className="block text-sm font-medium">Name</label>
						<input value={user.name} disabled className="mt-1 w-full rounded-md border-gray-200 bg-gray-100" />
					</div>
					<div>
						<label className="block text-sm font-medium">Email</label>
						<input value={user.email} disabled className="mt-1 w-full rounded-md border-gray-200 bg-gray-100" />
					</div>
				</div>
				<div>
					<label className="block text-sm font-medium">Subject</label>
					<select value={subject} onChange={e=>setSubject(e.target.value)} className="mt-1 w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 bg-white">
						{SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
					</select>
				</div>
				<div>
					<label className="block text-sm font-medium">Rating</label>
					<div className="mt-1 flex items-center gap-1">
						{stars.map(s => (
							<Star
								key={s}
								filled={s <= (hoverRating || rating)}
								onClick={() => setRating(s)}
								onMouseEnter={() => setHoverRating(s)}
								onMouseLeave={() => setHoverRating(0)}
							/>
						))}
					</div>
					{rating === 0 && <p className="text-xs text-gray-500 mt-1">Select a rating from 1 to 5 stars.</p>}
				</div>
				<div>
					<label className="block text-sm font-medium">Review Description</label>
					<textarea value={description} onChange={e=>setDescription(e.target.value)} required rows={4} className="mt-1 w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="Share your experience..." />
				</div>
				{success && <p className="text-green-600 text-sm">{success}</p>}
				<button disabled={rating===0 || !description.trim()} className={`px-4 py-2 rounded-md text-white ${rating===0 || !description.trim() ? 'bg-indigo-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}>Submit Review</button>
			</form>
		</div>
	)
}

export default StudentDashboard


