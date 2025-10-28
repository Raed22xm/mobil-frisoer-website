import { Button } from "./ui/button";
import { Scissors, Menu } from "lucide-react";
import { LoginDialog } from "./LoginDialog";
import { useState } from "react";

export function Header() {
  const [loginOpen, setLoginOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scissors className="h-6 w-6" />
            <span>MobilFrisør</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("priser")} className="hover:opacity-70 transition-opacity">
              Priser
            </button>
            <button onClick={() => scrollToSection("daekning")} className="hover:opacity-70 transition-opacity">
              Dækning
            </button>
            <button onClick={() => scrollToSection("booking")} className="hover:opacity-70 transition-opacity">
              Booking
            </button>
            <button onClick={() => scrollToSection("kontakt")} className="hover:opacity-70 transition-opacity">
              Kontakt
            </button>
            <Button onClick={() => setLoginOpen(true)} variant="outline" size="sm">
              Log ind
            </Button>
          </nav>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>
      
      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </>
  );
}
