"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/navigation/header"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Video, Calendar, Pill, FileText, MessageCircle, Clock, CheckCircle, Star } from "lucide-react"

export default function TelehealthPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null)
  const [appointmentBooked, setAppointmentBooked] = useState(false)

  const doctors = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      specialty: "General Medicine",
      rating: 4.9,
      experience: "8 years",
      nextAvailable: "Today 2:00 PM",
      image: "/female-dermatologist.png?key=mvpev",
      languages: ["English", "Khmer"],
    },
    {
      id: "2",
      name: "Dr. Michael Patel",
      specialty: "Pediatrics",
      rating: 4.8,
      experience: "12 years",
      nextAvailable: "Tomorrow 9:00 AM",
      image: "/female-doctor.png?key=0jokw",
      languages: ["English", "Hindi"],
    },
    {
      id: "3",
      name: "Dr. Lisa Wong",
      specialty: "Dermatology",
      rating: 4.9,
      experience: "6 years",
      nextAvailable: "Today 4:30 PM",
      image: "/male-doctor.png?key=7oxiy",
      languages: ["English", "Mandarin"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/10">
      <Header
        showBackButton={true}
        title="Telehealth Consultations"
        subtitle="Connect with healthcare professionals"
        icon={Video}
      />

      <div className="container mx-auto px-4 py-6 pb-20">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Dialog>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/30">
                <CardContent className="p-4 text-center">
                  <Video className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium">On-Demand Consultation</p>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Start Consultation</DialogTitle>
                <DialogDescription>Connect with an available doctor now</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="symptoms">Describe your symptoms</Label>
                  <Textarea id="symptoms" placeholder="Tell us what's bothering you..." />
                </div>
                <Button className="w-full">Find Available Doctor</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Card className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/30">
            <CardContent className="p-4 text-center">
              <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Book Appointment</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/30">
            <CardContent className="p-4 text-center">
              <Pill className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Medicine Delivery</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/30">
            <CardContent className="p-4 text-center">
              <FileText className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium">Medical Records</p>
            </CardContent>
          </Card>
        </div>

        {/* Available Doctors */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Available Doctors</h2>
          <div className="space-y-4">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={doctor.image || "/placeholder.svg"}
                      alt={doctor.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">{doctor.name}</h3>
                          <p className="text-muted-foreground text-sm">{doctor.specialty}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{doctor.rating}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {doctor.experience} experience
                        </Badge>
                        {doctor.languages.map((lang) => (
                          <Badge key={lang} variant="outline" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>Next: {doctor.nextAvailable}</span>
                        </div>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" onClick={() => setSelectedDoctor(doctor.id)}>
                              Book Now
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Book Appointment</DialogTitle>
                              <DialogDescription>Schedule with {doctor.name}</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="date">Preferred Date</Label>
                                  <Input id="date" type="date" />
                                </div>
                                <div>
                                  <Label htmlFor="time">Preferred Time</Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select time" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="09:00">9:00 AM</SelectItem>
                                      <SelectItem value="10:00">10:00 AM</SelectItem>
                                      <SelectItem value="14:00">2:00 PM</SelectItem>
                                      <SelectItem value="16:00">4:00 PM</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div>
                                <Label htmlFor="reason">Reason for visit</Label>
                                <Textarea id="reason" placeholder="Brief description of your concern..." />
                              </div>
                              <Button className="w-full" onClick={() => setAppointmentBooked(true)}>
                                Confirm Appointment
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Consultations */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Recent Consultations</h2>
          <div className="space-y-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">Dr. Sarah Chen</p>
                      <p className="text-sm text-muted-foreground">General consultation - Dec 15, 2024</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Report
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Video className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">Dr. Michael Patel</p>
                      <p className="text-sm text-muted-foreground">Follow-up consultation - Dec 10, 2024</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Assistant */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-primary">AI Health Assistant</CardTitle>
                <CardDescription>Get instant answers to your health questions</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input placeholder="Ask me anything about your health..." className="flex-1" />
              <Button>Ask</Button>
            </div>
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                💡 Try asking: "What should I do for a headache?" or "When should I see a doctor for fever?"
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Success Dialog */}
      {appointmentBooked && (
        <Dialog open={appointmentBooked} onOpenChange={setAppointmentBooked}>
          <DialogContent>
            <DialogHeader>
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <DialogTitle>Appointment Confirmed!</DialogTitle>
              </div>
              <DialogDescription>
                Your appointment has been successfully booked. You will receive a confirmation email shortly.
              </DialogDescription>
            </DialogHeader>
            <Button onClick={() => setAppointmentBooked(false)}>Close</Button>
          </DialogContent>
        </Dialog>
      )}

      <BottomNav />
    </div>
  )
}
