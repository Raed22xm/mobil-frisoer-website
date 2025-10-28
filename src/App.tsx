import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Pricing } from "./components/Pricing";
import { Coverage } from "./components/Coverage";
import { BookingForm } from "./components/BookingForm";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Pricing />
        <Coverage />
        <BookingForm />
        <ContactForm />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
