import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { readUsers, writeUsers, setCurrentUser } from '../utils/storage'

const Signup = () => {
	const navigate = useNavigate()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState('')

	const handleSubmit = (e) => {
		e.preventDefault()
		setError('')
		const users = readUsers()
		const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase())
		if (exists) {
			setError('Email already exists')
			return
		}
		const newUsers = [...users, { name, email, password }]
		writeUsers(newUsers)
		setCurrentUser({ name, email, role: 'student' })
		navigate('/student')
	}

	return (
		<div className="max-w-md mx-auto">
			<h2 className="text-3xl font-bold tracking-tight">Create your account</h2>
			<form onSubmit={handleSubmit} className="mt-6 space-y-5 bg-white p-6 rounded-xl shadow-sm border">
				<div>
					<label className="block text-sm font-medium">Name</label>
					<input value={name} onChange={e=>setName(e.target.value)} required className="mt-1 w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="Jane Doe" />
				</div>
				<div>
					<label className="block text-sm font-medium">Email</label>
					<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className="mt-1 w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="you@example.com" />
				</div>
				<div>
					<label className="block text-sm font-medium">Password</label>
					<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required className="mt-1 w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500" placeholder="••••••••" />
				</div>
				{error && <p className="text-sm text-red-600">{error}</p>}
				<button className="w-full px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm">Create account</button>
			</form>
		</div>
	)
}

export default Signup


