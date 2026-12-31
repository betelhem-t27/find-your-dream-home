
function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf5]">

      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">

        {/* Dwello Logo */}
        <img
          src="/assets/logo/logo.svg"
          alt="Dwello Logo"
          className="h-9 w-auto object-contain"
        />

        {/* Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          <a href="#home" className="font-bold text-[#24150f]">Home</a>
          <a href="#service" className="font-bold text-[#24150f]">Service</a>
          <a href="#agents" className="font-bold text-[#24150f]">Agents</a>
          <a href="#contact" className="font-bold text-[#24150f]">Contact</a>
        </nav>

        {/* Header Button */}
        <button className="rounded-lg bg-[#24150f] px-5 py-3 text-sm font-bold text-white">
          Sign up
        </button>

      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 md:grid-cols-2 md:px-12 lg:px-16"
      >

        {/* Hero Text */}
        <div>

          <h1 className="text-4xl font-extrabold leading-tight text-[#24150f] md:text-5xl lg:text-6xl">
            Find Your
            <br />
            Dream Home
          </h1>

          <p className="mt-5 max-w-md text-base font-bold leading-7 text-[#51453e]">
            Explore our curated selection of exquisite
            properties meticulously tailored to your
            unique dream home vision.
          </p>

          <button className="mt-8 rounded-lg bg-[#24150f] px-8 py-4 font-bold text-white">
            Sign up
          </button>

        </div>

        {/* Main House Image */}
        <div className="flex justify-center">

          <img
            src="/assets/images/hero image 1.jpg"
            alt="Beautiful modern dream home"
            className="w-full max-w-2xl object-contain"
          />

        </div>

      </section>

      {/* Search Bar */}
      <section className="relative z-10 mx-auto -mt-2 w-[90%] max-w-5xl rounded-xl bg-[#dfc6b8] p-4 shadow-lg md:-mt-8 md:p-5">

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {/* Location */}
          <div className="flex items-center justify-between rounded-md bg-[#fffaf5] px-4 py-4">

            <span className="text-sm font-bold text-[#38271f]">
              Location
            </span>

            <img
              src="/assets/illustration/location.svg"
              alt="Location"
              className="h-5 w-5 object-contain"
            />

          </div>

          {/* Type */}
          <div className="flex items-center justify-between rounded-md bg-[#fffaf5] px-4 py-4">

            <span className="text-sm font-bold text-[#38271f]">
              Type
            </span>

            <img
              src="/assets/illustration/Vector.svg"
              alt="Property type"
              className="h-5 w-5 object-contain"
            />

          </div>

          {/* Price Range */}
          <div className="flex items-center justify-between rounded-md bg-[#fffaf5] px-4 py-4">

            <span className="text-sm font-bold text-[#38271f]">
              Price Range
            </span>

            <img
              src="/assets/illustration/Vector (2).svg"
              alt="Price range"
              className="h-5 w-5 object-contain"
            />

          </div>

          {/* Search Button */}
          <button className="rounded-md bg-[#24150f] px-6 py-3 font-bold text-white hover:bg-[#493025]">
            Sign up
          </button>

        </div>

      </section>

    </main>
  )
}

export default Home
