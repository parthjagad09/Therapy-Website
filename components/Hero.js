import Button from './Button';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-[#F9F7F2]">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 flex flex-col items-center text-center md:items-start md:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-serif text-neutral-900 mb-6 leading-[1.2] md:leading-[1.1]">
              Therapy for Anxiety, Trauma &<br /> 
              <span className="italic text-[#c4a7e7]" > Burnout in Santa Monica</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-neutral-700 mb-8 leading-relaxed max-w-lg">
              Licensed clinical psychologist offering therapy for high-achieving adults, entrepreneurs, and creatives in Santa Monica, California.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
              <Button 
                variant="" 
                size="lg" 
                href="#contact" 
                className="border-2 border-neutral-900 hover:bg-green-300 transition-colors px-10 py-4 rounded-full w-full sm:w-auto mb-10"
              >
                Connect With Me
              </Button>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center md:justify-end w-full">
            <div className="relative w-[280px] h-[400px] sm:w-[320px] sm:h-[480px] md:w-[450px] md:h-[600px] rounded-t-full overflow-hidden shadow-sm border-[8px] md:border-[12px] border-white bg-neutral-100 mb-4 mt-2">
              <img 
                src="Dr. Maya Reynolds.png" 
                alt="Dr. Maya Reynolds - Psychologist in Santa Monica" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}