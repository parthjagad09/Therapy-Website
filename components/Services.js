const services = [
  {
    title: 'Individual Therapy',
    description: 'One-on-one sessions tailored to your unique needs, goals, and therapeutic journey in a safe, confidential environment.',
    // Modern Person SVG
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: 'Specialized Treatment',
    description: 'Evidence-based therapeutic approaches designed to address specific challenges and support your healing process.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Mindfulness & Wellness',
    description: 'Practical techniques and tools to manage stress, cultivate presence, and enhance your overall wellbeing.',
    // Sparkle/Mindfulness SVG
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#F9F7F2]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6">
            Services Offered
          </h2>
          
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            Comprehensive therapeutic services tailored to support your unique journey
          </p>
        </div>

        {/* Catchy SVG Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-10 shadow-sm border border-neutral-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* SVG Icon Container with soft background */}
              <div className="w-16 h-16 bg-[#F9F7F2] rounded-2xl flex items-center justify-center text-neutral-800 mb-8 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-serif text-neutral-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-neutral-600 leading-relaxed">
                {service.description}
              </p>
              
              {/* Optional Decorative Element */}
              <div className="mt-8 pt-6 border-t border-gray-50 flex justify-end">
                <span className="text-sm font-bold tracking-widest text-neutral-400 group-hover:text-neutral-900 transition-colors">
                  0{index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}