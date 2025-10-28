import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { MapPin, Car } from "lucide-react";

const coverageAreas = [
  { city: "København", zone: "Centrum & IndreBy" },
  { city: "Frederiksberg", zone: "Hele området" },
  { city: "Nørrebro", zone: "Hele området" },
  { city: "Østerbro", zone: "Hele området" },
  { city: "Vesterbro", zone: "Hele området" },
  { city: "Amager", zone: "Nord & Centrum" }
];

export function Coverage() {
  return (
    <section id="daekning" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Dækningsområde</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Jeg kører til kunder i København og omegn. Se nedenfor om dit område er dækket.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  Dækkede områder
                </CardTitle>
                <CardDescription>
                  Gratis kørsel til følgende områder
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {coverageAreas.map((area, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="h-2 w-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <div>{area.city}</div>
                        <div className="text-sm text-slate-600">{area.zone}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-5 w-5 text-blue-600" />
                  Uden for området?
                </CardTitle>
                <CardDescription>
                  Jeg kan også komme til dig
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-slate-600">
                  Bor du uden for de listede områder? Ingen problem! 
                  Jeg kan stadig komme til dig.
                </p>
                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="mb-1">Kørselsgebyr</div>
                    <div className="text-sm text-slate-600">
                      5 kr per km fra Frederiksberg
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="mb-1">Maks. afstand</div>
                    <div className="text-sm text-slate-600">
                      Op til 25 km fra centrum
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  Ved booking vil du automatisk se kørselsgebyret baseret på din adresse.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
