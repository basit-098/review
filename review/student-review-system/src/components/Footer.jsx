const Footer = () => {
	return (
		<footer className="mt-10 border-t bg-white/70 backdrop-blur">
			<div className="container mx-auto px-4 py-6 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-2">
				<p>© {new Date().getFullYear()} Student Review System</p>
				<p className="text-gray-500">React • Tailwind CSS</p>
			</div>
		</footer>
	)
}

export default Footer


