export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 leading-tight">
                Grounded support for <br />
                <span className="italic">high-achieving adults.</span>
              </h2>
            </div>

            <div className="space-y-6 text-lg text-neutral-600 leading-relaxed">
              <p>
                I am a licensed clinical psychologist in <strong>Santa Monica</strong> , specializing in helping entrepreneurs and creatives navigate the complexities of burnout, anxiety, and trauma.
              </p>
              <p>
                My approach is warm and collaborative. I integrate evidence-based methods like <strong>CBT, EMDR, and mindfulness</strong> to help you understand both the emotional and physiological sides of your experience.
              </p>
            </div>

            <a href="#contact" className="inline-block px-10 py-4 bg-neutral-900 text-white rounded-full font-bold hover:bg-[#c4a7e7] transition-all">
              Connect with Dr. Reynolds
            </a>
          </div>

          {/* Right Column: Key Focus Areas with SVGs */}
          <div className="grid gap-6">
            <div className="p-8 bg-[#F9F7F2] rounded-3xl border border-neutral-100 flex gap-6 items-start">
              <div className="text-neutral-900 pt-1">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Trauma & Resilience</h3>
                <p className="text-neutral-600">Paced EMDR work focusing on safety, stabilization, and regulation in daily life.</p>
              </div>
            </div>

            <div className="p-8 bg-[#F9F7F2] rounded-3xl border border-neutral-100 flex gap-6 items-start">
              <div className="text-neutral-900 pt-1">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Burnout Recovery</h3>
                <p className="text-neutral-600">Helping professionals reconnect after years of pushing through high internal pressure.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}