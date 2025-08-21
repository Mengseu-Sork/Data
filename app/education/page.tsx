"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Header } from "@/components/navigation/header"
import { BottomNav } from "@/components/navigation/bottom-nav"
import {
  BookOpen,
  Heart,
  Dumbbell,
  MessageCircle,
  Search,
  Clock,
  User,
  Eye,
  ThumbsUp,
  Share,
  TrendingUp,
  Apple,
  Activity,
} from "lucide-react"

export default function EducationPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "All", icon: BookOpen, color: "text-secondary" },
    { id: "nutrition", name: "Nutrition", icon: Apple, color: "text-green-600" },
    { id: "exercise", name: "Exercise", icon: Dumbbell, color: "text-blue-600" },
    { id: "prevention", name: "Prevention", icon: Heart, color: "text-red-600" },
    { id: "mental-health", name: "Mental Health", icon: Activity, color: "text-purple-600" },
  ]

  const articles = [
    {
      id: 1,
      title: "Preventing Malaria: Essential Tips for Protecting Your Family",
      excerpt:
        "Learn about effective mosquito control methods and protective measures to keep your family safe from malaria.",
      category: "prevention",
      author: "Dr. Sarah Chen",
      readTime: "5 min read",
      views: 1234,
      likes: 89,
      image: "/ed.jpg?height=200&width=300&text=Malaria+Prevention",
      publishedAt: "2 hours ago",
      featured: true,
    },
    {
      id: 2,
      title: "Combating Malnutrition: Nutritional Tips for Families",
      excerpt:
        "Essential nutrition guidelines and meal planning strategies to ensure proper nutrition for all family members.",
      category: "nutrition",
      author: "Dr. Lisa Wong",
      readTime: "7 min read",
      views: 892,
      likes: 67,
      image: "/unnamed.webp?height=200&width=300&text=Nutrition+Tips",
      publishedAt: "4 hours ago",
      featured: true,
    },
    {
      id: 3,
      title: "Why You Should Avoid Hot Bed Confinement After Pregnancy",
      excerpt:
        "Understanding the risks of traditional hot bed confinement practices and safer alternatives for postpartum recovery.",
      category: "prevention",
      author: "Dr. Michael Patel",
      readTime: "6 min read",
      views: 756,
      likes: 45,
      image: "/like.png?height=200&width=300&text=Pregnancy+Care",
      publishedAt: "1 day ago",
      featured: false,
    },
    {
      id: 4,
      title: "Simple Home Exercises for Better Health",
      excerpt: "Easy-to-follow exercise routines you can do at home to maintain physical fitness and overall health.",
      category: "exercise",
      author: "Dr. James Kim",
      readTime: "8 min read",
      views: 1456,
      likes: 123,
      image: "/port.jpg?height=200&width=300&text=Home+Exercise",
      publishedAt: "2 days ago",
      featured: false,
    },
    {
      id: 5,
      title: "Managing Stress During Pregnancy",
      excerpt: "Practical strategies for maintaining mental wellness and managing stress throughout pregnancy.",
      category: "mental-health",
      author: "Dr. Anna Rodriguez",
      readTime: "6 min read",
      views: 634,
      likes: 78,
      image: "/this.png?height=200&width=300&text=Mental+Health",
      publishedAt: "3 days ago",
      featured: false,
    },
  ]

  const forumPosts = [
    {
      id: 1,
      title: "Best foods for breastfeeding mothers?",
      author: "Maria S.",
      replies: 12,
      lastActivity: "2 hours ago",
      category: "Nutrition",
    },
    {
      id: 2,
      title: "Safe exercises during first trimester",
      author: "Jennifer L.",
      replies: 8,
      lastActivity: "4 hours ago",
      category: "Exercise",
    },
    {
      id: 3,
      title: "Natural remedies for morning sickness",
      author: "Sarah K.",
      replies: 15,
      lastActivity: "6 hours ago",
      category: "Prevention",
    },
  ]

  const filteredArticles =
    selectedCategory === "all" ? articles : articles.filter((article) => article.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/5 to-primary/10">
      <Header
        showBackButton={true}
        title="Health Education Hub"
        subtitle="Learn & Stay Informed"
        icon={BookOpen}
        iconColor="secondary"
      />

      <div className="container mx-auto px-4 py-6 pb-20">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search health topics..."
            className="pl-10 py-3 rounded-full border-2 border-secondary/20 focus:border-secondary"
          />
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 whitespace-nowrap ${
                  selectedCategory === category.id ? "bg-secondary hover:bg-secondary/90" : "hover:border-secondary/30"
                }`}
              >
                <IconComponent className={`w-4 h-4 ${category.color}`} />
                {category.name}
              </Button>
            )
          })}
        </div>

        <Tabs defaultValue="articles" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="articles">Articles</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            <TabsTrigger value="exercise">Exercise</TabsTrigger>
            <TabsTrigger value="forum">Forum</TabsTrigger>
          </TabsList>

          <TabsContent value="articles" className="space-y-6">
            {/* Featured Articles */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-secondary" />
                <h2 className="text-xl font-bold">Featured Articles</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {filteredArticles
                  .filter((article) => article.featured)
                  .map((article) => (
                    <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                        <img
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {categories.find((cat) => cat.id === article.category)?.name}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{article.publishedAt}</span>
                        </div>
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{article.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{article.excerpt}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {article.author}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {article.readTime}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              {article.views}
                            </span>
                            <span className="flex items-center gap-1">
                              <ThumbsUp className="w-3 h-3" />
                              {article.likes}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>

            {/* All Articles */}
            <div>
              <h2 className="text-xl font-bold mb-4">Recent Articles</h2>
              <div className="space-y-4">
                {filteredArticles
                  .filter((article) => !article.featured)
                  .map((article) => (
                    <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={article.image || "/placeholder.svg"}
                              alt={article.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="text-xs">
                                {categories.find((cat) => cat.id === article.category)?.name}
                              </Badge>
                              <span className="text-xs text-muted-foreground">{article.publishedAt}</span>
                            </div>
                            <h3 className="font-semibold mb-1 line-clamp-2">{article.title}</h3>
                            <p className="text-muted-foreground text-sm mb-2 line-clamp-2">{article.excerpt}</p>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <div className="flex items-center gap-3">
                                <span>{article.author}</span>
                                <span>{article.readTime}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm" className="h-6 px-2">
                                  <ThumbsUp className="w-3 h-3 mr-1" />
                                  {article.likes}
                                </Button>
                                <Button variant="ghost" size="sm" className="h-6 px-2">
                                  <Share className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-6">
            <div className="text-center py-8">
              <Apple className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Nutrition Information</h2>
              <p className="text-muted-foreground mb-6">Discover healthy eating habits and nutritional guidance</p>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="text-left">
                  <CardHeader>
                    <CardTitle className="text-green-600">Daily Nutrition Tips</CardTitle>
                    <CardDescription>Essential nutrients for optimal health</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Eat 5-7 servings of fruits and vegetables daily</li>
                      <li>• Include lean proteins in every meal</li>
                      <li>• Choose whole grains over refined grains</li>
                      <li>• Stay hydrated with 8-10 glasses of water</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="text-left">
                  <CardHeader>
                    <CardTitle className="text-green-600">Meal Planning</CardTitle>
                    <CardDescription>Smart strategies for healthy eating</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Plan meals ahead of time</li>
                      <li>• Prepare healthy snacks in advance</li>
                      <li>• Read nutrition labels carefully</li>
                      <li>• Control portion sizes</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="exercise" className="space-y-6">
            <div className="text-center py-8">
              <Dumbbell className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Exercise Tips</h2>
              <p className="text-muted-foreground mb-6">Stay active with safe and effective workout routines</p>

              <div className="grid md:grid-cols-3 gap-6">
                <Card className="text-left">
                  <CardHeader>
                    <CardTitle className="text-blue-600">Beginner Workouts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• 10-minute daily walks</li>
                      <li>• Basic stretching exercises</li>
                      <li>• Light bodyweight exercises</li>
                      <li>• Breathing exercises</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="text-left">
                  <CardHeader>
                    <CardTitle className="text-blue-600">Home Exercises</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Push-ups and squats</li>
                      <li>• Yoga and pilates</li>
                      <li>• Resistance band workouts</li>
                      <li>• Dance fitness</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="text-left">
                  <CardHeader>
                    <CardTitle className="text-blue-600">Safety Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Warm up before exercising</li>
                      <li>• Stay hydrated during workouts</li>
                      <li>• Listen to your body</li>
                      <li>• Cool down after exercise</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="forum" className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Health Forum</h2>
                <Button className="bg-secondary hover:bg-secondary/90">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  New Post
                </Button>
              </div>

              <div className="space-y-4">
                {forumPosts.map((post) => (
                  <Card key={post.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{post.title}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {post.author}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {post.category}
                            </Badge>
                            <span>{post.lastActivity}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.replies} replies</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-2 border-secondary/20">
                <CardHeader>
                  <CardTitle className="text-secondary">Join the Discussion</CardTitle>
                  <CardDescription>
                    Connect with other users, share experiences, and get support from the community
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-secondary hover:bg-secondary/90">Create Account to Join Forum</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}
