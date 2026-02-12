import Button from './Button';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-primary-light to-secondary flex items-center justify-center">
      <div className="container-custom max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl text-neutral-900 mb-6 mt-9">
          Ready to Begin Your Journey?
        </h2>
        <p className="text-xl text-neutral-700 mb-8 max-w-2xl mx-auto">
          Taking the first step is often the hardest. Reach out today to 
          schedule your free consultation and start your path to healing.
        </p> 
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="" size="lg" className='border-2 hover:bg-blue-300'>
            Book Free Consultation
          </Button>
          <Button variant="" size="lg" className='border-2 hover:bg-red-300'>
            Call At (310) 555-0123
          </Button>
        </div>

       <div className="mt-16 pt-12 border-neutral-200">
          <div className="grid md:grid-cols-3 gap-10 text-xs tracking-[0.2em] uppercase text-neutral-500 font-semibold">
            <div className="space-y-2">
              <p className="text-neutral-900">Location</p>
              <p className="normal-case tracking-normal">123th Street 45 W <br /> Santa Monica, CA 90401 </p>
            </div>
            <div className="space-y-2">
              <p className="text-neutral-900">Connect</p>
              <p className="normal-case tracking-normal">hello@drmayareynolds.com</p>
            </div>
            <div className="space-y-2">
              <p className="text-neutral-900">Availability</p>
              <p className="normal-case tracking-normal">In-Person & <br /> Secure Telehealth </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}