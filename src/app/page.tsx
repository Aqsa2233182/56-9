export default function Home() {
  return (
    <section>
      {/* Hero Section */}
      <div className="relative">
        <img
          src="malik7.jpg"
          alt="Smart Farming"
          className="w-normal h-72object-cover brightness-90"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-6">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Smart Farming Innovations
          </h1>
          <p className="text-xl mb-6 drop-shadow-md">
            Revolutionizing agriculture with technology, efficiency, and sustainability.
          </p>
          <button className="bg-yellow-400 text-green-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-green-800 mb-10">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Precision Farming</h3>
            <p className="text-gray-700">Optimizing crop yields with modern technology.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Smart Irrigation</h3>
            <p className="text-gray-700">Efficient water usage using IoT sensors.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:border-yellow-400 transition duration-300">
            <h3 className="text-2xl font-semibold mb-2">Automated Machinery</h3>
            <p className="text-gray-700">Robotic machines for planting, harvesting, and more.</p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="bg-gradient-to-r from-green-50 to-emerald-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-green-800 mb-10">Recent Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?tractor,automation" alt="Project 1" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">Automated Tractor Systems</h4>
              <p className="text-sm text-gray-700">Smart tractors improving efficiency on farms.</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?greenhouse,technology" alt="Project 2" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">Smart Greenhouses</h4>
              <p className="text-sm text-gray-700">Controlled environments for optimal crop growth.</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <img src="https://source.unsplash.com/300x200/?drone,agriculture" alt="Project 3" className="rounded mb-2 w-full"/>
              <h4 className="font-semibold text-lg">Drone Monitoring</h4>
              <p className="text-sm text-gray-700">Real-time aerial monitoring of crops and fields.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-green-800 mb-6">Contact Us</h2>
        <p className="text-gray-700 mb-6">
          Want to modernize your farm? Reach out to learn how technology can help!
        </p>
        <button className="bg-yellow-400 text-green-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition duration-300">
          Get in Touch
        </button>
      </div>
    </section>
  );
}
