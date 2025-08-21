"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Header } from "@/components/navigation/header"
import { BottomNav } from "@/components/navigation/bottom-nav"
import {
  Baby,
  Calendar,
  Phone,
  AlertTriangle,
  Apple,
  Clock,
  CheckCircle,
  XCircle,
  Scale,
  Activity,
  BookOpen,
  Shield,
} from "lucide-react"

export default function MaternityPage() {
  const [pregnancyWeek, setPregnancyWeek] = useState(30)
  const [selectedTab, setSelectedTab] = useState("tracker")

  const milestones = [
    { week: 12, title: "First Trimester Complete", completed: true },
    { week: 20, title: "Anatomy Scan", completed: true },
    { week: 28, title: "Third Trimester Begins", completed: true },
    { week: 32, title: "Baby Shower Time", completed: pregnancyWeek >= 32 },
    { week: 36, title: "Full Term Approaching", completed: pregnancyWeek >= 36 },
    { week: 40, title: "Due Date", completed: pregnancyWeek >= 40 },
  ]

  const harmfulPractices = [
    {
      title: "Hot Bed Confinement",
      description: "Lying over a fire to warm the body exposes mothers to potential skin burns and infections.",
      risks: ["Risk of infections and burns", "Dehydration", "Increased alcohol consumption"],
      alternatives: ["Use warm blankets", "Take warm baths", "Gentle exercise"],
    },
    {
      title: "Applying Substances on Umbilical Cord",
      description: "Traditional substances can cause infections and delay healing.",
      risks: ["Umbilical cord infections", "Delayed healing", "Tetanus risk"],
      alternatives: ["Keep cord clean and dry", "Use sterile gauze", "Consult healthcare provider"],
    },
    {
      title: "Restrictive Postpartum Diets",
      description: "Limiting food variety can lead to malnutrition during breastfeeding.",
      risks: ["Nutritional deficiencies", "Poor milk production", "Delayed recovery"],
      alternatives: ["Balanced nutrition", "Include variety of foods", "Stay hydrated"],
    },
  ]

  const nutritionTips = [
    { category: "Proteins", foods: ["Fish", "Eggs", "Lean meat", "Beans"], color: "bg-red-100 text-red-800" },
    { category: "Calcium", foods: ["Milk", "Cheese", "Leafy greens", "Tofu"], color: "bg-blue-100 text-blue-800" },
    {
      category: "Iron",
      foods: ["Spinach", "Red meat", "Lentils", "Fortified cereals"],
      color: "bg-green-100 text-green-800",
    },
    {
      category: "Folate",
      foods: ["Citrus fruits", "Broccoli", "Fortified grains", "Avocado"],
      color: "bg-yellow-100 text-yellow-800",
    },
  ]

  const emergencyContacts = [
    { name: "Emergency Hotline", number: "911", type: "emergency" },
    { name: "Maternity Ward", number: "(555) 123-4567", type: "hospital" },
    { name: "Your OB/GYN", number: "(555) 987-6543", type: "doctor" },
    { name: "Lactation Consultant", number: "(555) 456-7890", type: "support" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <Header
        showBackButton={true}
        title="Maternity Care"
        subtitle="Pregnancy & Newborn Support"
        icon={Baby}
        iconColor="pink"
      />

      <div className="container mx-auto px-4 py-6 pb-20">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="tracker">Tracker</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            <TabsTrigger value="newborn">Newborn</TabsTrigger>
            <TabsTrigger value="safety">Safety</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
          </TabsList>

          <TabsContent value="tracker" className="space-y-6">
            {/* Pregnancy Progress */}
            <Card className="border-2 border-pink-200">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Baby className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-pink-600">Congratulations Lina!</CardTitle>
                <CardDescription>You are {pregnancyWeek} weeks pregnant!</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Progress</span>
                      <span>{pregnancyWeek}/40 weeks</span>
                    </div>
                    <Progress value={(pregnancyWeek / 40) * 100} className="h-3" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-pink-50 rounded-lg">
                      <Calendar className="w-6 h-6 text-pink-600 mx-auto mb-1" />
                      <p className="text-sm font-medium">Due Date</p>
                      <p className="text-xs text-muted-foreground">March 15, 2025</p>
                    </div>
                    <div className="p-3 bg-pink-50 rounded-lg">
                      <Clock className="w-6 h-6 text-pink-600 mx-auto mb-1" />
                      <p className="text-sm font-medium">Days Left</p>
                      <p className="text-xs text-muted-foreground">{(40 - pregnancyWeek) * 7} days</p>
                    </div>
                  </div>

                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Reminder:</strong> You have a prenatal checkup tomorrow!
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>

            {/* Milestones */}
            <Card>
              <CardHeader>
                <CardTitle className="text-pink-600">Pregnancy Milestones</CardTitle>
                <CardDescription>Track your journey through pregnancy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {milestones.map((milestone) => (
                    <div key={milestone.week} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                      {milestone.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-muted-foreground rounded-full" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium">{milestone.title}</p>
                        <p className="text-sm text-muted-foreground">Week {milestone.week}</p>
                      </div>
                      {milestone.completed && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Complete
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="text-center p-4 cursor-pointer hover:shadow-md transition-shadow">
                <Scale className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Weight Tracker</p>
              </Card>
              <Card className="text-center p-4 cursor-pointer hover:shadow-md transition-shadow">
                <Activity className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Kick Counter</p>
              </Card>
              <Card className="text-center p-4 cursor-pointer hover:shadow-md transition-shadow">
                <BookOpen className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Birth Plan</p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-6">
            <div className="text-center mb-6">
              <Apple className="w-16 h-16 text-pink-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-pink-600 mb-2">Food & Nutrition</h2>
              <p className="text-muted-foreground">Essential nutrients for you and your baby</p>
            </div>

            {/* Nutrition Categories */}
            <div className="grid md:grid-cols-2 gap-6">
              {nutritionTips.map((tip) => (
                <Card key={tip.category}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Badge className={tip.color}>{tip.category}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {tip.foods.map((food) => (
                        <div key={food} className="p-2 bg-muted/30 rounded text-sm text-center">
                          {food}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Daily Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-pink-600">Daily Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
                    <span className="font-medium">Water Intake</span>
                    <span className="text-pink-600">8-10 glasses</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
                    <span className="font-medium">Folic Acid</span>
                    <span className="text-pink-600">400-600 mcg</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
                    <span className="font-medium">Calcium</span>
                    <span className="text-pink-600">1000 mg</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
                    <span className="font-medium">Iron</span>
                    <span className="text-pink-600">27 mg</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="newborn" className="space-y-6">
            <div className="text-center mb-6">
              <Baby className="w-16 h-16 text-pink-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-pink-600 mb-2">Newborn Care</h2>
              <p className="text-muted-foreground">Essential care tips for your little one</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-pink-600">Feeding Guidelines</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Breastfeed every 2-3 hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Watch for hunger cues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Burp after each feeding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Track wet and dirty diapers</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-pink-600">Sleep Safety</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Always place baby on back to sleep</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Use firm sleep surface</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Keep crib free of loose bedding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Room-share without bed-sharing</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-pink-600">Bathing & Hygiene</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Sponge baths until cord heals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Use lukewarm water</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Clean diaper area gently</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span>Keep umbilical cord clean and dry</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-pink-600">Warning Signs</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                      <span>Fever over 100.4°F (38°C)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                      <span>Difficulty breathing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                      <span>Not eating or very sleepy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                      <span>Persistent crying</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="safety" className="space-y-6">
            <div className="text-center mb-6">
              <Shield className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-600 mb-2">Avoid Harmful Practices</h2>
              <p className="text-muted-foreground">Learn about safe alternatives to traditional practices</p>
            </div>

            <div className="space-y-6">
              {harmfulPractices.map((practice, index) => (
                <Card key={index} className="border-2 border-red-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-600">
                      <XCircle className="w-5 h-5" />
                      {practice.title}
                    </CardTitle>
                    <CardDescription>{practice.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-red-600 mb-2">Risks:</h4>
                        <ul className="space-y-1">
                          {practice.risks.map((risk, riskIndex) => (
                            <li key={riskIndex} className="flex items-start gap-2 text-sm">
                              <AlertTriangle className="w-3 h-3 text-red-500 mt-1" />
                              <span>{risk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-600 mb-2">Safe Alternatives:</h4>
                        <ul className="space-y-1">
                          {practice.alternatives.map((alternative, altIndex) => (
                            <li key={altIndex} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="w-3 h-3 text-green-500 mt-1" />
                              <span>{alternative}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Alert className="border-amber-200 bg-amber-50">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-amber-800">
                <strong>Important:</strong> Always consult with your healthcare provider before making decisions about
                pregnancy and newborn care. Traditional practices should be discussed with medical professionals.
              </AlertDescription>
            </Alert>
          </TabsContent>

          <TabsContent value="emergency" className="space-y-6">
            <div className="text-center mb-6">
              <Phone className="w-16 h-16 text-red-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-600 mb-2">Emergency Contacts</h2>
              <p className="text-muted-foreground">Important numbers for pregnancy and newborn emergencies</p>
            </div>

            <div className="space-y-4">
              {emergencyContacts.map((contact, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            contact.type === "emergency"
                              ? "bg-red-100"
                              : contact.type === "hospital"
                                ? "bg-blue-100"
                                : contact.type === "doctor"
                                  ? "bg-green-100"
                                  : "bg-purple-100"
                          }`}
                        >
                          <Phone
                            className={`w-5 h-5 ${
                              contact.type === "emergency"
                                ? "text-red-600"
                                : contact.type === "hospital"
                                  ? "text-blue-600"
                                  : contact.type === "doctor"
                                    ? "text-green-600"
                                    : "text-purple-600"
                            }`}
                          />
                        </div>
                        <div>
                          <p className="font-semibold">{contact.name}</p>
                          <p className="text-sm text-muted-foreground capitalize">{contact.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-lg">{contact.number}</p>
                        <Button size="sm" variant="outline" className="mt-1 bg-transparent">
                          Call Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-2 border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-600">When to Call Emergency Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <span>Severe bleeding during pregnancy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <span>Signs of preterm labor before 37 weeks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <span>Severe headache with vision changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <span>Baby not moving for several hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                    <span>Newborn difficulty breathing or turning blue</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}
