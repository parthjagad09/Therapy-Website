export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl mb-4 font-serif text-[#c4a7e7]">Dr. Maya Reynolds, PsyD</h3>
            <p className="text-neutral-400 max-w-xs">
              Compassionate therapy services in Santa Monica, California.
            </p>
          </div>
          <div>
            <h3 className="text-xl mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-3 text-neutral-400">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#office" className="hover:text-white transition-colors">Office</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl mb-4 font-semibold">Office Hours</h3>
            <ul className="space-y-2 text-neutral-400">
              <li>Monday - Friday: 9am - 6pm</li>
              <li>Saturday: By Appointment</li>
              <li>Sunday: Closed</li>
              <li className="pt-4 text-sm italic text-[#c4a7e7]">In-person & Telehealth available</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800 pt-8 text-center text-neutral-400 text-sm">
          <p>&copy; {currentYear} Dr. Maya Reynolds. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}