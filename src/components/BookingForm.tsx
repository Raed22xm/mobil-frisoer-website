import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calendar } from "./ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Textarea } from "./ui/textarea";
import { Calendar as CalendarIcon } from "lucide-react";
import { toast } from "sonner";

const services = [
  "Herreklip Classic - 350 kr",
  "Skin Fade - 375 kr",
  "Skægtrim & Kontur - 225 kr",
  "Pensionistklip (65+) - 275 kr",
  "Rengøring efter klipning - 100 kr"
];

const getDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const parseDateKey = (key: string) => {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, (month ?? 1) - 1, day);
};

const generateAvailability = (daysAhead = 7) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const baseSlots = [
    ["09:00", "11:00", "14:00", "16:00"],
    ["10:00", "12:00", "15:00"],
    ["09:30", "13:30", "17:00"],
    ["10:00", "11:30", "14:30", "18:00"],
    ["09:00", "12:00", "16:30"],
    ["11:00", "13:00", "15:30"],
    ["09:00", "10:30", "13:30", "15:30"]
  ];

  const map: Record<string, string[]> = {};

  for (let i = 0; i < daysAhead; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const key = getDateKey(date);
    map[key] = [...baseSlots[i % baseSlots.length]];
  }

  return map;
};

const availability = generateAvailability(10);

export function BookingForm() {
  const [date, setDate] = useState<Date>();
  const [selectedService, setSelectedService] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!date) {
      setSelectedTime("");
      return;
    }

    const key = getDateKey(date);
    if (!availability[key]?.includes(selectedTime)) {
      setSelectedTime("");
    }
  }, [date]);

  const availableTimes = date ? availability[getDateKey(date)] ?? [] : [];

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !selectedService || !selectedTime || !name || !phone || !address) {
      toast.error("Udfyld venligst alle felter");
      return;
    }

    // In a real app, this would send data to a backend
    toast.success("Booking anmodning sendt! Vi kontakter dig snart for bekræftelse.");
    
    // Reset form
    setDate(undefined);
    setSelectedService("");
    setSelectedTime("");
    setName("");
    setPhone("");
    setAddress("");
    setNotes("");
  };

  return (
    <section id="booking" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="mb-4">Book en tid</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Vælg en service og en tid der passer dig. Jeg kontakter dig for at bekræfte din booking.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Ny booking</CardTitle>
            <CardDescription>
              Udfyld formularen nedenfor for at anmode om en tid
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Navn *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dit fulde navn"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+45 12 34 56 78"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Adresse *</Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Din fulde adresse"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Service *</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Vælg service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service, index) => (
                      <SelectItem key={index} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Dato *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? date.toLocaleDateString("da-DK") : "Vælg dato"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(calendarDate) => {
                          const normalized = new Date(calendarDate);
                          normalized.setHours(0, 0, 0, 0);
                          return (
                            normalized < startOfToday ||
                            !availability[getDateKey(normalized)]
                          );
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Tidspunkt *</Label>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger disabled={!date || availableTimes.length === 0}>
                      <SelectValue placeholder={date ? "Vælg tid" : "Vælg dato først"} />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTimes.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {date && availableTimes.length === 0 && (
                    <p className="text-sm text-red-500">
                      Ingen ledige tider denne dag. Vælg venligst en anden dato.
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Særlige ønsker (valgfrit)</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Fortæl mig om eventuelle særlige ønsker til din klipning..."
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Send booking anmodning
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-4xl mx-auto mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Ledige tider</CardTitle>
            <CardDescription>Overblik over dine kommende ledige slotte</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {Object.entries(availability)
                .sort(([a], [b]) => {
                  const dateA = parseDateKey(a);
                  const dateB = parseDateKey(b);
                  return dateA.getTime() - dateB.getTime();
                })
                .map(([dateKey, slots]) => {
                  const displayDate = parseDateKey(dateKey);
                  const formatted = displayDate.toLocaleDateString("da-DK", {
                    weekday: "long",
                    day: "numeric",
                    month: "long"
                  });

                  return (
                    <div key={dateKey} className="rounded-lg border p-4">
                      <p className="font-semibold capitalize">{formatted}</p>
                      <ul className="mt-2 space-y-1 text-sm text-slate-600">
                        {slots.map((slot) => (
                          <li key={slot}>• {slot}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
