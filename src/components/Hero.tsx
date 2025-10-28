import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToBooking = () => {
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="mb-6">
              Din personlige frisør <br />
              <span className="text-blue-600">kommer hjem til dig</span>
            </h1>
            <p className="mb-8 text-slate-600">
              Professionel klipning og styling i komforten af dit eget hjem. 
              Book en tid der passer dig, og jeg kommer med alt det nødvendige udstyr.
            </p>
            <Button onClick={scrollToBooking} size="lg">
              Book tid nu
            </Button>
          </div>
          
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1619216313450-866406ac6bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiYXJiZXIlMjBoYWlyY3V0fGVufDF8fHx8MTc2MTYwMjM1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Professionel frisør"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
