import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getCurrentUser, logout } from '../utils/storage'

const Navbar = () => {
	const location = useLocation()
	const navigate = useNavigate()
	const user = getCurrentUser()

	const handleLogout = () => {
		logout()
		navigate('/')
	}

	const isAdmin = user?.role === 'admin'

	return (
		<header className="sticky top-0 z-20 bg-white/70 backdrop-blur border-b">
			<div className="container mx-auto px-4 py-3 flex items-center justify-between">
				<Link to="/" className="text-xl font-bold tracking-tight text-indigo-600 hover:text-indigo-700">Student Review System</Link>
				<nav className="flex items-center gap-4 text-sm">
					<Link className={`hover:text-indigo-600 ${location.pathname==='/'?'text-indigo-600':''}`} to="/">Home</Link>
					{!user && (
						<>
							<Link className={`hover:text-indigo-600 ${location.pathname==='/login'?'text-indigo-600':''}`} to="/login">Login</Link>
							<Link className={`hover:text-indigo-600 ${location.pathname==='/signup'?'text-indigo-600':''}`} to="/signup">Signup</Link>
						</>
					)}
					{user && (
						<>
							{isAdmin ? (
								<Link className={`hover:text-indigo-600 ${location.pathname==='/admin'?'text-indigo-600':''}`} to="/admin">Admin Panel</Link>
							) : (
								<Link className={`hover:text-indigo-600 ${location.pathname==='/student'?'text-indigo-600':''}`} to="/student">Dashboard</Link>
							)}
							<button onClick={handleLogout} className="ml-2 px-3 py-1.5 rounded-md bg-indigo-600 text-white shadow-sm hover:shadow-md hover:bg-indigo-700 transition">Logout</button>
						</>
					)}
				</nav>
			</div>
		</header>
	)
}

export default Navbar


