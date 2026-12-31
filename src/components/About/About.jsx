
function About() {
  return (
    <section
      id="service"
      className="bg-white px-6 py-12 md:px-12 lg:px-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-2">

        {/* House Image */}
        <div className="overflow-hidden rounded-lg">
          <img
            src="/assets/images/Mask group.jpg"
            alt="Beautiful modern house"
            className="aspect-[1.45/1] w-full object-cover"
          />
        </div>

        {/* About Content */}
        <div>

          <h2 className="text-3xl font-extrabold leading-tight text-[#21150f] md:text-4xl">
            We Help You To Find
            <br />
            Your Dream Home
          </h2>

          <p className="mt-4 text-base font-bold leading-7 text-[#51453e]">
            From cozy cottages to luxurious estates, our
            dedicated team guides you through every step of
            the journey, ensuring your dream home becomes
            a reality.
          </p>

          {/* Statistics */}
          <div className="mt-7 grid grid-cols-3 gap-3">

            <div>
              <h3 className="text-3xl font-extrabold text-[#38271f]">
                8K+
              </h3>
              <p className="mt-1 text-sm font-bold text-[#51453e]">
                Houses Available
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-[#38271f]">
                6K+
              </h3>
              <p className="mt-1 text-sm font-bold text-[#51453e]">
                Houses Sold
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-extrabold text-[#38271f]">
                2K+
              </h3>
              <p className="mt-1 text-sm font-bold text-[#51453e]">
                Trusted Agents
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default About
