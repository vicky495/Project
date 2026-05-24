function Hero() {
  return (
    <div className="text-center py-32 bg-gradient-to-r from-purple-700 to-pink-600">

      <h1 className="text-5xl font-bold">
        Connect Brands with Influencers
      </h1>

      <p className="mt-5 text-xl">
        Find local creators and grow your business
      </p>

      <div className="mt-8 flex justify-center gap-5">

        <button className="bg-white text-black px-6 py-3 rounded-lg">
          Find Influencers
        </button>

        <button className="bg-black px-6 py-3 rounded-lg">
          Join as Influencer
        </button>

      </div>
    </div>
  );
}

export default Hero;