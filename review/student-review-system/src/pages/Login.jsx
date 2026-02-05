import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentUser, setCurrentUser, readUsers } from '../utils/storage'

const ADMIN_EMAIL = 'admin@review.com'
const ADMIN_PASSWORD = 'admin123'

const Login = () => {
	const navigate = useNavigate()
	const existing = getCurrentUser()
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')

	if (existing) {
		return null
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		setError('')

		if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
			setCurrentUser({ name: 'Admin', email: ADMIN_EMAIL, role: 'admin' })
			navigate('/admin')
			return
		}

		const users = readUsers()
		const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
		if (!found) {
			setError('Invalid credentials')
			return
		}
		setCurrentUser({ name: found.name, email: found.email, role: 'student' })
		navigate('/student')
	}

	return (
		<div className="max-w-md mx-auto">
			<h2 className="text-3xl font-bold tracking-tight">Login</h2>
			<p className="text-sm text-gray-600 mt-1">Admin: {ADMIN_EMAIL} / {ADMIN_PASSWORD}</p>
			<form onSubmit={handleSubmit} className="mt-6 space-y-5 bg-white p-6 rounded-xl shadow-sm border">
				<div>
					<label className="block text-sm font-medium">Email</label>
					<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className="mt-1 w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="you@example.com" />
				</div>
				<div>
					<label className="block text-sm font-medium">Password</label>
					<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required className="mt-1 w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="••••••••" />
				</div>
				{error && <p className="text-sm text-red-600">{error}</p>}
				<button className="w-full px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm">Login</button>
			</form>
		</div>
	)
}

export default Login


