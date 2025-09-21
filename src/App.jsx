import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Star, Calendar, DollarSign, TrendingUp, ExternalLink, Play } from 'lucide-react'
import './App.css'

// Import images
import halloweenHero from './assets/halloween_decorations_hero.png'
import blackFridayHero from './assets/black_friday_electronics_hero.png'
import christmasKitchenHero from './assets/christmas_kitchen_hero.png'
import luxuryBeautyHero from './assets/luxury_beauty_hero.png'
import winterFashionHero from './assets/winter_fashion_hero.png'
import christmasToysHero from './assets/christmas_toys_hero.png'
import holidayLightingHero from './assets/holiday_lighting_hero.png'
import fitnessResolutionsHero from './assets/fitness_resolutions_hero.png'
import valentinesDayHero from './assets/valentines_day_hero.png'
import springCleaningHero from './assets/spring_cleaning_hero.png'
import geekGiftsHero from '/geek_gifts_hero.png'
import homeOfficeHero from '/home_office_gadgets_hero.png'
import fitnessTechtHero from '/fitness_tech_hero.png'
import smartKitchenHero from '/smart_kitchen_hero.png'
import creativeGadgetsHero from '/creative_gadgets_hero.png'

const blogData = [
  {
    id: 1,
    title: "The 5 Best Halloween Decorations for a Spooky 2025",
    description: "Transform your home into a haunted house with these top-rated Halloween decorations from Amazon.",
    category: "Halloween",
    commission: "3.5-4%",
    timing: "September-October",
    image: halloweenHero,
    rating: 4.8,
    featured: true,
    tags: ["Seasonal", "Home Decor", "High Demand"]
  },
  {
    id: 2,
    title: "The 5 Best Black Friday Deals on Electronics in 2025",
    description: "Score incredible deals on the latest tech gadgets during the biggest shopping event of the year.",
    category: "Electronics",
    commission: "2.5-4%",
    timing: "November",
    image: blackFridayHero,
    rating: 4.9,
    featured: true,
    tags: ["Black Friday", "Electronics", "High Volume"]
  },
  {
    id: 3,
    title: "The 5 Best Kitchen Appliances & Cookware for a Festive Christmas 2025",
    description: "Create memorable holiday meals with these top-rated kitchen appliances and cookware.",
    category: "Kitchen",
    commission: "3.5-4.5%",
    timing: "November-December",
    image: christmasKitchenHero,
    rating: 4.7,
    featured: false,
    tags: ["Christmas", "Kitchen", "Gift Ideas"]
  },
  {
    id: 4,
    title: "The 5 Best Holiday Gift Sets & Luxury Beauty for a Glamorous Christmas 2025",
    description: "Indulge in luxury with these exquisite beauty gift sets perfect for the holiday season.",
    category: "Luxury Beauty",
    commission: "10%",
    timing: "November-December",
    image: luxuryBeautyHero,
    rating: 4.9,
    featured: true,
    tags: ["Luxury", "Beauty", "Highest Commission"]
  },
  {
    id: 5,
    title: "The 5 Best Winter Fashion & Accessories for a Stylish 2025",
    description: "Stay warm and stylish this winter with these top-rated fashion essentials and accessories.",
    category: "Fashion",
    commission: "4%",
    timing: "October-December",
    image: winterFashionHero,
    rating: 4.6,
    featured: false,
    tags: ["Winter", "Fashion", "Accessories"]
  },
  {
    id: 6,
    title: "The 5 Best Christmas Toys & Games for a Fun-Filled 2025",
    description: "Bring joy to children with these top-rated toys and games perfect for Christmas morning.",
    category: "Toys",
    commission: "3%",
    timing: "November-December",
    image: christmasToysHero,
    rating: 4.8,
    featured: false,
    tags: ["Christmas", "Toys", "Family"]
  },
  {
    id: 7,
    title: "The 5 Best Holiday Home Lighting & Smart Devices for a Magical 2025",
    description: "Transform your home into a winter wonderland with smart lighting and home automation.",
    category: "Smart Home",
    commission: "4%",
    timing: "October-December",
    image: holidayLightingHero,
    rating: 4.7,
    featured: false,
    tags: ["Smart Home", "Lighting", "Technology"]
  },
  {
    id: 8,
    title: "The 5 Best Fitness & Health Products for Your New Year Resolutions 2025",
    description: "Start your fitness journey right with these top-rated health and fitness products.",
    category: "Fitness",
    commission: "3%",
    timing: "December-January",
    image: fitnessResolutionsHero,
    rating: 4.6,
    featured: false,
    tags: ["New Year", "Fitness", "Health"]
  },
  {
    id: 9,
    title: "The 5 Best Valentine's Day Gifts for a Romantic 2025",
    description: "Show your love with these thoughtful and romantic Valentine's Day gift ideas.",
    category: "Romance",
    commission: "4-10%",
    timing: "January-February",
    image: valentinesDayHero,
    rating: 4.8,
    featured: false,
    tags: ["Valentine's Day", "Romance", "Gifts"]
  },
  {
    id: 10,
    title: "The 5 Best Spring Cleaning & Organization Products for a Fresh Start in 2025",
    description: "Refresh your home with these top-rated cleaning and organization products.",
    category: "Home Organization",
    commission: "3.5-4.5%",
    timing: "March-April",
    image: springCleaningHero,
    rating: 4.5,
    featured: false,
    tags: ["Spring", "Cleaning", "Organization"]
  },
  {
    id: 11,
    title: "The 5 Best Geek Gifts & Tech Gadgets for 2025",
    description: "Find the perfect gift for the geek in your life with these cutting-edge tech gadgets and innovative devices.",
    category: "Geek Gifts",
    commission: "2.5-4%",
    timing: "Year-round",
    image: geekGiftsHero,
    rating: 4.8,
    featured: true,
    tags: ["Tech", "Gadgets", "Geek Culture"]
  },
  {
    id: 12,
    title: "The 5 Best Home Office Gadgets & Productivity Tools for 2025",
    description: "Transform your workspace with these premium home office gadgets designed for maximum productivity.",
    category: "Home Office",
    commission: "3-4%",
    timing: "January, September",
    image: homeOfficeHero,
    rating: 4.9,
    featured: true,
    tags: ["Productivity", "Work From Home", "Office"]
  },
  {
    id: 13,
    title: "The 5 Best Fitness & Health Tech Gadgets for 2025",
    description: "Achieve your fitness goals with these innovative health tech gadgets and smart fitness equipment.",
    category: "Fitness Tech",
    commission: "3-4%",
    timing: "January, Summer",
    image: fitnessTechtHero,
    rating: 4.7,
    featured: false,
    tags: ["Fitness", "Health", "Wearables"]
  },
  {
    id: 14,
    title: "The 5 Best Smart Kitchen Gadgets for 2025",
    description: "Revolutionize your cooking with these intelligent kitchen appliances and culinary innovations.",
    category: "Smart Kitchen",
    commission: "3.5-4.5%",
    timing: "Black Friday, Spring",
    image: smartKitchenHero,
    rating: 4.8,
    featured: false,
    tags: ["Smart Home", "Cooking", "Innovation"]
  },
  {
    id: 15,
    title: "The 5 Best Creative Gadgets & Design Tools for 2025",
    description: "Unleash your creativity with these professional design tools and innovative creative gadgets.",
    category: "Creative Tools",
    commission: "3-4%",
    timing: "Back to School, Christmas",
    image: creativeGadgetsHero,
    rating: 4.7,
    featured: false,
    tags: ["Design", "Creativity", "Professional"]
  }
]

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false)

  const categories = ['All', ...new Set(blogData.map(blog => blog.category))]
  
  const filteredBlogs = blogData.filter(blog => {
    const categoryMatch = selectedCategory === 'All' || blog.category === selectedCategory
    const featuredMatch = !showFeaturedOnly || blog.featured
    return categoryMatch && featuredMatch
  })

  const featuredBlogs = blogData.filter(blog => blog.featured)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Amazon Affiliate Blogs</h1>
              <p className="text-gray-600 mt-1">Strategic seasonal product reviews for maximum conversions</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                15 Active Blogs
              </Badge>
              <Badge variant="outline" className="text-sm">
                <DollarSign className="w-4 h-4 mr-1" />
                Up to 10% Commission
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">Seasonal Amazon Affiliate Strategy</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Maximize your affiliate earnings with our strategically timed product reviews focusing on high-demand seasonal items and holiday shopping trends.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Calendar className="w-8 h-8 mb-3 mx-auto" />
                <h3 className="font-semibold mb-2">Strategic Timing</h3>
                <p className="text-sm opacity-90">Content aligned with peak shopping seasons and holidays</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <DollarSign className="w-8 h-8 mb-3 mx-auto" />
                <h3 className="font-semibold mb-2">High Commissions</h3>
                <p className="text-sm opacity-90">Focus on categories with 3.5-10% commission rates</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <TrendingUp className="w-8 h-8 mb-3 mx-auto" />
                <h3 className="font-semibold mb-2">Proven Results</h3>
                <p className="text-sm opacity-90">Data-driven product selection and SEO optimization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blogs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Blog Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBlogs.map((blog) => (
              <Card key={blog.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                <div className="relative">
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-green-500 hover:bg-green-600">
                      {blog.commission} Commission
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Button size="sm" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-4 h-4 mr-1" />
                      Watch
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{blog.category}</Badge>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{blog.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">{blog.title}</CardTitle>
                  <CardDescription>{blog.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      {blog.timing}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {blog.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => {
                      // TODO: Replace with actual blog post URLs
                      // For now, shows placeholder - configure in src/config/affiliate-links.js
                      alert(`Configure your affiliate links in src/config/affiliate-links.js\nBlog ID: ${blog.id}\nTitle: ${blog.title}`)
                    }}
                  >
                    View Blog Post
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
            <Button
              variant={showFeaturedOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
            >
              <Star className="w-4 h-4 mr-1" />
              Featured Only
            </Button>
          </div>
        </div>
      </section>

      {/* All Blogs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">All Blog Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <Card key={blog.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                <div className="relative">
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-green-500 hover:bg-green-600">
                      {blog.commission} Commission
                    </Badge>
                  </div>
                  {blog.featured && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-yellow-500 hover:bg-yellow-600">
                        <Star className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    </div>
                  )}
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{blog.category}</Badge>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{blog.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">{blog.title}</CardTitle>
                  <CardDescription>{blog.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      {blog.timing}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {blog.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => {
                      // TODO: Replace with actual blog post URLs
                      // For now, shows placeholder - configure in src/config/affiliate-links.js
                      alert(`Configure your affiliate links in src/config/affiliate-links.js\nBlog ID: ${blog.id}\nTitle: ${blog.title}`)
                    }}
                  >
                    View Blog Post
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Amazon Affiliate Blogs</h3>
              <p className="text-gray-400">
                Strategic seasonal content designed to maximize affiliate earnings through data-driven product selection and optimal timing.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Halloween & Seasonal</li>
                <li>Black Friday Electronics</li>
                <li>Christmas & Holiday</li>
                <li>Luxury Beauty</li>
                <li>Fashion & Accessories</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Performance</h3>
              <ul className="space-y-2 text-gray-400">
                <li>15 Active Blog Posts</li>
                <li>Up to 10% Commission Rate</li>
                <li>Seasonal Optimization</li>
                <li>SEO Optimized Content</li>
                <li>Video & Image Assets</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Amazon Affiliate Blogs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
