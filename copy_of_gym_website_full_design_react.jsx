export default function GymWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-wide mb-6">
            MUSCLE MONK
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Build Strength. Burn Fat. Transform Your Life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() =>
                window.open(
                  'https://wa.me/918006629822?text=Hi%20Muscle%20Monk%2C%20I%20want%20to%20join%20the%20gym',
                  '_blank'
                )
              }
              className="bg-red-600 hover:bg-red-700 px-8 py-4 rounded-2xl text-lg font-bold shadow-xl transition-all cursor-pointer"
            >
              Join Now
            </button>

            <a
              href="#plans"
              className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-2xl text-lg font-bold transition-all inline-block"
            >
              View Plans
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="plans" className="py-24 px-6 md:px-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
              alt="About Gym"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-5xl font-bold mb-6">About Our Gym</h2>
            <p className="text-gray-400 text-lg leading-8 mb-6">
              At Titan Fitness, we help people transform their body and
              lifestyle through expert coaching, advanced equipment, and a
              motivating environment.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-zinc-900 p-6 rounded-2xl">
                <h3 className="text-4xl font-bold text-red-500">10+</h3>
                <p className="text-gray-400 mt-2">Expert Trainers</p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-2xl">
                <h3 className="text-4xl font-bold text-red-500">5K+</h3>
                <p className="text-gray-400 mt-2">Happy Members</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">Our Programs</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Weight Loss',
                image:
                  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
              },
              {
                title: 'Muscle Building',
                image:
                  'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop',
              },
              {
                title: 'Personal Training',
                image:
                  'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070&auto=format&fit=crop',
              },
            ].map((program, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition-all"
              >
                <img
                  src={program.image}
                  alt={program.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-4">
                    {program.title}
                  </h3>

                  <p className="text-gray-400">
                    Professional coaching and customized fitness plans.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-24 px-6 md:px-16 bg-zinc-950">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">Membership Plans</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '1 Month',
                price: '₹1,700',
              },
              {
                title: '3 Months',
                price: '₹4,500',
              },
              {
                title: '6 Months',
                price: '₹7,000',
              },
              {
                title: '12 Months',
                price: '₹12,000',
              },
            ].map((plan, index) => (
              <div
                key={index}
                className="bg-black border border-zinc-800 rounded-3xl p-10 hover:border-red-500 transition-all"
              >
                <h3 className="text-3xl font-bold mb-4">{plan.title}</h3>

                <p className="text-5xl font-extrabold text-red-500 mb-6">
                  {plan.price}
                </p>

                <ul className="space-y-4 text-gray-400 mb-8">
                  <li>✔ Unlimited Access</li>
                  <li>✔ Free Cardio Area</li>
                  <li>✔ Locker Facility</li>
                  <li>✔ Expert Guidance</li>
                </ul>

                <button
                  onClick={() =>
                    window.open(
                      'https://wa.me/918006629822?text=Hi%20Muscle%20Monk%2C%20I%20am%20interested%20in%20the%20membership%20plan',
                      '_blank'
                    )
                  }
                  className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-2xl font-bold text-lg transition-all cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">Meet Our Trainers</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1974&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1604480133080-602261a680df?q=80&w=1974&auto=format&fit=crop',
            ].map((image, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src={image}
                  alt="Trainer"
                  className="h-96 w-full object-cover"
                />

                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-2">
                    Trainer {index + 1}
                  </h3>

                  <p className="text-red-500">Fitness Coach</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-16 bg-zinc-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">Success Stories</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              'Amazing transformation and great trainers!',
              'Best gym experience with premium equipment.',
            ].map((review, index) => (
              <div
                key={index}
                className="bg-black border border-zinc-800 p-10 rounded-3xl"
              >
                <p className="text-xl text-gray-300 leading-8 mb-6">
                  “{review}”
                </p>

                <h4 className="text-red-500 font-bold text-lg">
                  Member {index + 1}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-6">Contact Us</h2>

            <div className="space-y-6 text-lg text-gray-400">
              <p>📍 Haldwani, Uttarakhand - 263139</p>
              <p>📞 +91 8006629822</p>
              <p>✉ Vasudevbhandari03@gmail.com</p>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl shadow-xl">
            <div className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none"
              />

              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full bg-black border border-zinc-700 rounded-2xl p-4 outline-none"
              ></textarea>

              <button className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-2xl font-bold text-lg transition-all">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-800 py-8 text-center text-gray-500">
        <p>© 2026 Muscle Monk Fitness. All Rights Reserved.</p>
      </footer>
    </div>
  )
}
