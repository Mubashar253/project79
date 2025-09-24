import Image from "next/image";

export default function HomePage() {
  return (
    <div>
      {/* 🏠 Home Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-r from-purple-900 via-black to-blue-900"
      >
        <h1 className="text-6xl font-extrabold text-cyan-400 animate-pulse drop-shadow-lg">
          Mubashar Hassan 🚀
        </h1>
        <p className="text-lg text-gray-300 mt-4 max-w-2xl">
          I design and develop <span className="text-cyan-300 font-bold">VIP & International Websites</span> 
          using Next.js, TypeScript, and TailwindCSS.
        </p>
        <div className="mt-6">
          <Image
            src="/hassan.jpg"
            alt="Mubashar Hassan"
            width={250}
            height={250}
            className="rounded-full border-4 border-cyan-400 shadow-[0_0_25px_#00ffff]"
          />
        </div>
      </section>

      {/* 🙋 About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center items-center text-center bg-gray-900 px-6"
      >
        <h2 className="text-4xl font-bold text-purple-400 mb-6">About Me</h2>
        <p className="max-w-3xl text-gray-300 text-lg leading-relaxed">
          Hi! I’m <span className="text-purple-300 font-bold">Mubashar Hassan</span>, 
          a passionate web developer who builds professional, scalable and 
          international-level projects. My expertise lies in creating 
          <span className="text-cyan-300"> interactive, stylish and error-free websites</span>.
        </p>
      </section>

      {/* 🛠 Services Section */}
      <section
        id="services"
        className="min-h-screen flex flex-col justify-center items-center bg-gray-800 px-6"
      >
        <h2 className="text-4xl font-bold text-green-400 mb-8">My Services</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl">
          <div className="p-6 bg-black/60 rounded-lg shadow-lg hover:shadow-[0_0_20px_#00ff88] transition">
            <h3 className="text-xl font-semibold text-green-300 mb-3">Web Development</h3>
            <p className="text-gray-300">Building modern, fast and professional websites with Next.js.</p>
          </div>
          <div className="p-6 bg-black/60 rounded-lg shadow-lg hover:shadow-[0_0_20px_#00ff88] transition">
            <h3 className="text-xl font-semibold text-green-300 mb-3">UI/UX Design</h3>
            <p className="text-gray-300">Designing clean, stylish and user-friendly interfaces.</p>
          </div>
          <div className="p-6 bg-black/60 rounded-lg shadow-lg hover:shadow-[0_0_20px_#00ff88] transition">
            <h3 className="text-xl font-semibold text-green-300 mb-3">Portfolio Websites</h3>
            <p className="text-gray-300">Creating VIP portfolio websites for individuals and businesses.</p>
          </div>
        </div>
      </section>

      {/* 📂 Portfolio Section */}
      <section
        id="portfolio"
        className="min-h-screen flex flex-col justify-center items-center bg-gray-900 px-6"
      >
        <h2 className="text-4xl font-bold text-yellow-400 mb-8">My Projects</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl">
          <div className="bg-black/70 p-6 rounded-lg shadow-md hover:shadow-[0_0_20px_#ffaa00] transition">
            <h3 className="text-lg font-semibold text-yellow-300">Project 1</h3>
            <p className="text-gray-400">VIP Portfolio Website with animations and responsive design.</p>
          </div>
          <div className="bg-black/70 p-6 rounded-lg shadow-md hover:shadow-[0_0_20px_#ffaa00] transition">
            <h3 className="text-lg font-semibold text-yellow-300">Project 2</h3>
            <p className="text-gray-400">International business website with full customization.</p>
          </div>
          <div className="bg-black/70 p-6 rounded-lg shadow-md hover:shadow-[0_0_20px_#ffaa00] transition">
            <h3 className="text-lg font-semibold text-yellow-300">Project 3</h3>
            <p className="text-gray-400">Cosmic AI Hub inspired futuristic project with glowing effects.</p>
          </div>
        </div>
      </section>

      {/* 📞 Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center items-center bg-gray-800 px-6"
      >
        <h2 className="text-4xl font-bold text-pink-400 mb-6">Contact Me</h2>
        <p className="text-gray-300">📧 hassanmubashar101@gmail.com</p>
        <p className="text-gray-300">📱 03472750600</p>
        <p className="mt-4 text-gray-400 max-w-xl text-center">
          I’m open for collaborations and professional opportunities worldwide 🌍
        </p>
      </section>
    </div>
  );
}
