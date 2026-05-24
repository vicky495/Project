function Footer() {
  return (
    <footer className="bg-black text-white mt-10">
      
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo Section */}
          <div>
            <h1 className="text-3xl font-bold text-pink-500">
              PONSER
            </h1>

            <p className="text-gray-400 mt-4">
              Connecting local brands with local influencers for powerful collaborations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Quick Links
            </h2>

            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-pink-500 cursor-pointer">Home</li>
              <li className="hover:text-pink-500 cursor-pointer">Influencers</li>
              <li className="hover:text-pink-500 cursor-pointer">Campaigns</li>
              <li className="hover:text-pink-500 cursor-pointer">Login</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Follow Us
            </h2>

            <div className="flex flex-wrap gap-4">

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-pink-500 transition"
              >
                Instagram
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-blue-500 transition"
              >
                Facebook
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-red-500 transition"
              >
                YouTube
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 InfluLocal. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;