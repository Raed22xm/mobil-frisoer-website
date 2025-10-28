import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="h-6 w-6" />
              <span>MobilFrisør</span>
            </div>
            <p className="text-slate-400 text-sm">
              Professionel frisør service der kommer hjem til dig i København og omegn.
            </p>
          </div>

          <div>
            <h3 className="mb-4">Links</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#priser" className="hover:text-white transition-colors">
                  Priser
                </a>
              </li>
              <li>
                <a href="#daekning" className="hover:text-white transition-colors">
                  Dækningsområde
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white transition-colors">
                  Book tid
                </a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-white transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4">Kontakt</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Telefon: +45 12 34 56 78</li>
              <li>Email: kontakt@mobilfrisor.dk</li>
              <li>CVR: 12345678</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} MobilFrisør. Alle rettigheder forbeholdes.</p>
        </div>
      </div>
    </footer>
  );
}
