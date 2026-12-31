
function WhyChooseUs() {

  const features = [
    {
      image: '/assets/illustration/map pin.svg',
      title: 'Expert Guidance',
      description:
        'Benefit from our team’s seasoned expertise for a smooth buying experience.'
    },
    {
      image: '/assets/illustration/service.svg',
      title: 'Personalized Service',
      description:
        'Our services adapt to your unique needs, making your journey stress-free.'
    },
    {
      image: '/assets/illustration/document.svg',
      title: 'Transparent Process',
      description:
        'Stay informed with our clear and honest approach to buying your home.'
    },
    {
      image: '/assets/illustration/handshake (1).svg',
      title: 'Exceptional Support',
      description:
        'Providing peace of mind with our responsive and attentive customer service.'
    }
  ]

  return (
    <section className="bg-white px-6 py-12 md:px-12 lg:px-16">

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="text-center">

          <h2 className="text-3xl font-extrabold text-[#24150f]">
            Why Choose Us
          </h2>

          <p className="mt-3 text-base font-bold leading-7 text-[#51453e]">
            Elevating Your Home Buying Experience with Expertise,
            Integrity, and Unmatched Personalized Service.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-lg bg-[#dfc6b8] p-5 shadow-sm transition duration-300 hover:-translate-y-1"
            >

              {/* Downloaded Illustration */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-[#fff8f1]">

                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-8 w-8 object-contain"
                />

              </div>

              {/* Card Heading */}
              <h3 className="text-base font-extrabold text-[#24150f]">
                {feature.title}
              </h3>

              {/* Card Description */}
              <p className="mt-3 text-sm font-bold leading-6 text-[#51453e]">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default WhyChooseUs
