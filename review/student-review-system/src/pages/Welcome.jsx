import { Link } from 'react-router-dom'

const Welcome = () => {
	return (
		<div className="max-w-5xl mx-auto text-center">
			<div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 p-8 sm:p-12 text-white shadow">
				<h1 className="text-3xl sm:text-5xl font-bold tracking-tight">Student Review System</h1>
				<p className="mt-3 text-white/90 text-base sm:text-lg max-w-3xl mx-auto">Submit and manage subject reviews. Students share feedback, admins monitor insights with filters and stats.</p>
				<div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
					<Link to="/login" className="px-5 py-2.5 rounded-lg bg-white text-indigo-700 hover:bg-indigo-50 shadow-sm">Login</Link>
					<Link to="/signup" className="px-5 py-2.5 rounded-lg bg-black/10 ring-1 ring-white/30 hover:bg-white/10">Signup</Link>
				</div>
			</div>
			<div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
				<div className="bg-white rounded-xl p-5 shadow-sm border"><p className="font-semibold">Fast</p><p className="text-sm text-gray-600">Quick review submissions with star ratings.</p></div>
				<div className="bg-white rounded-xl p-5 shadow-sm border"><p className="font-semibold">Insightful</p><p className="text-sm text-gray-600">Admin stats and subject filters.</p></div>
				<div className="bg-white rounded-xl p-5 shadow-sm border"><p className="font-semibold">Secure</p><p className="text-sm text-gray-600">Frontend-only with local persistence.</p></div>
			</div>
		</div>
	)
}

export default Welcome


