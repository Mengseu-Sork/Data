import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/navigation/header"
import { BottomNav } from "@/components/navigation/bottom-nav"
import Link from "next/link"
import {
  Heart,
  Video,
  BookOpen,
  Baby,
  Phone,
  Calendar,
  Pill,
  FileText,
  MessageCircle,
  Search,
  Stethoscope,
} from "lucide-react"

export default function HealthBridgePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/10">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Welcome to HealthBridge</h2>
          <p className="text-muted-foreground mb-6">How can we help you today?</p>

          <div className="relative max-w-md mx-auto mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Medicine, Hospital, Doctor, etc"
              className="pl-10 py-3 rounded-full border-2 border-primary/20 focus:border-primary"
            />
          </div>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Telehealth */}
          <Link href="/telehealth">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/30">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Video className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-primary">Telehealth</CardTitle>
                <CardDescription>On-Demand Consultations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="text-sm">Book an Appointment</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Pill className="w-5 h-5 text-primary" />
                  <span className="text-sm">Medicine Delivery</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <FileText className="w-5 h-5 text-primary" />
                  <span className="text-sm">Medical Records</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <span className="text-sm">AI Chatbot Assistant</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Health Education */}
          <Link href="/education">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-secondary/30">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-secondary/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="text-secondary">Health Education Hub</CardTitle>
                <CardDescription>Learn & Stay Informed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <FileText className="w-5 h-5 text-secondary" />
                  <span className="text-sm">Tailored Health News</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Heart className="w-5 h-5 text-secondary" />
                  <span className="text-sm">Nutrition Information</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Stethoscope className="w-5 h-5 text-secondary" />
                  <span className="text-sm">Exercise Tips</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <MessageCircle className="w-5 h-5 text-secondary" />
                  <span className="text-sm">Health Forum</span>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Maternity Care */}
          <Link href="/maternity">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-pink-400/30">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-pink-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Baby className="w-8 h-8 text-pink-600" />
                </div>
                <CardTitle className="text-pink-600">Maternity Care</CardTitle>
                <CardDescription>Pregnancy & Newborn Support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Calendar className="w-5 h-5 text-pink-600" />
                  <span className="text-sm">Maternity & Newborn Tracker</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Heart className="w-5 h-5 text-pink-600" />
                  <span className="text-sm">Food and Nutrition</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Baby className="w-5 h-5 text-pink-600" />
                  <span className="text-sm">Newborn Care</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Phone className="w-5 h-5 text-pink-600" />
                  <span className="text-sm">Emergency Contact</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Button className="flex-1 py-3 rounded-full bg-primary hover:bg-primary/90">I have an account</Button>
          <Button
            variant="outline"
            className="flex-1 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
          >
            Create an account
          </Button>
        </div>

        {/* AI Assistant */}
        <div className="fixed bottom-6 right-6">
          <div className="bg-primary text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
            <MessageCircle className="w-6 h-6" />
          </div>
        </div>
      </section>

      <BottomNav />
    </div>
  )
}
