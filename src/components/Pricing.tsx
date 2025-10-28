import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Check } from "lucide-react";

const services = [
  {
    title: "Herreklip Classic",
    price: "350 kr",
    description: "Klassisk herreklipning med styling",
    features: [
      "Konsultation",
      "Vask og klipning",
      "Styling",
      "Produktanbefalinger"
    ]
  },
  {
    title: "Skin Fade",
    price: "375 kr",
    description: "Præcis fade med maskine til kort hår",
    features: [
      "Maskin fade",
      "Konturering",
      "Styling med produkt",
      "Afsluttende finish"
    ]
  },
  {
    title: "Skægtrim & Kontur",
    price: "225 kr",
    description: "Skægpleje med skarpe linjer",
    features: [
      "Præcis trimning",
      "Konturering med kniv",
      "Styling",
      "Plejevejledning"
    ]
  },
  {
    title: "Pensionistklip (65+)",
    price: "275 kr",
    description: "Rabatteret herreklip for pensionister",
    features: [
      "Skånsom konsultation",
      "Vask og maskinklipping",
      "Let styling",
      "Tips til vedligeholdelse hjemme"
    ]
  },
  {
    title: "Rengøring efter klipning",
    price: "100 kr",
    description: "Grundig oprydning af området efter behandlingen",
    features: [
      "Opsamling af hår",
      "Aftørring af overflader",
      "Gulvvask ved behov",
      "Klar til brug med det samme"
    ]
  }
];

export function Pricing() {
  return (
    <section id="priser" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Priser & Services</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Alle priser inkluderer kørsel inden for dækningsområdet. 
            Se dækningsområdet nedenfor.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-blue-600">{service.price}</span>
                </div>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
