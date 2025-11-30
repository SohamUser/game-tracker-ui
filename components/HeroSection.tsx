const HeroSection = () => {
  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="space-y-4">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
          <span className="bg-gradient-to-r from-cyan-300 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
            Your One-Stop
          </span>
          <br />
          <span className="bg-gradient-to-r from-purple-200 via-cyan-200 to-purple-300 bg-clip-text text-transparent">
            Game Tracker
          </span>
        </h1>
      </div>

      <p className="text-lg sm:text-xl lg:text-2xl text-purple-200 font-light max-w-lg leading-relaxed">
        Track prices, monitor wishlists, and never miss a deal on your favorite games.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
          Paste Steam Link
        </button>
        <button className="px-8 py-3 border-2 border-cyan-400 text-cyan-300 font-semibold rounded-lg hover:bg-cyan-400/10 transition-all duration-300">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default HeroSection
