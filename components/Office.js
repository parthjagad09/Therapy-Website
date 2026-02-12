export default function Office() {
  return (
    <section id="office" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6">
            A Calm Space for Healing
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Located in the heart of Santa Monica, my office is a quiet, private space designed to feel calm and grounding. Clients often share that the environment itself helps them feel more at ease the moment they arrive.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <img
              src="/office1.jpeg"
              alt="Comfortable therapy seating area in Santa Monica"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <img
              src="/office2.jpeg"
              alt="Uncluttered and grounding therapy office environment"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-8 bg-[#F9F7F2] rounded-2xl border border-gray-100">
            <h3 className="text-2xl font-serif text-neutral-800 mb-4">Visit Us</h3>
            <div className="space-y-4 text-neutral-600">
              <p className="items-center gap-2 text-sm">
                <span className="font-bold">Address:</span> 123th Street 45 W, Santa Monica, CA 90401
              </p>
              <p className="text-sm">
                Offering both <span className="font-bold">in-person</span> sessions and secure <span className="font-bold"> telehealth</span> for clients throughout California.
              </p>
            </div>
          </div>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-x-12 gap-y-6 border-t border-gray-100 pt-12">
          <div className="flex items-start space-x-3">
            <span className="text-brand-primary font-bold text-xl">.</span>
            <p className="text-neutral-700">Natural light and a comfortable, uncluttered environment</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-brand-primary font-bold text-xl">.</span>
            <p className="text-neutral-700">Private space designed for safety and stabilization</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-brand-primary font-bold text-xl">.</span>
            <p className="text-neutral-700">Convenient Santa Monica location with easy accessibility</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-brand-primary font-bold text-xl">.</span>
            <p className="text-neutral-700">A warm, collaborative, and grounded therapeutic atmosphere</p>
          </div>
        </div>
      </div>
    </section>
  );
}