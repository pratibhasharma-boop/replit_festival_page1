import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmailSubscription } from "@/components/email-subscription";
import { FAQSection } from "@/components/faq-section";
import { FestivalList } from "@/components/festival-list";
import { givingTraditionsByReligion } from "@/lib/festival-data";
import { 
  Heart, 
  Calendar, 
  Shield, 
  Users, 
  Menu,
  MapPin
} from "lucide-react";

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 smooth-scroll">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Heart className="text-primary text-2xl" />
              <span className="text-xl font-bold text-secondary">FestivalGiving</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => scrollToSection('festivals')}
                className="text-gray-600 hover:text-primary transition-colors"
              >
                Festival Calendar
              </button>
              <button
                onClick={() => scrollToSection('why-donate')}
                className="text-gray-600 hover:text-primary transition-colors"
              >
                Why Donate
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-gray-600 hover:text-primary transition-colors"
              >
                FAQ
              </button>
            </div>
            <button className="md:hidden text-gray-600">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="gradient-bg py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-6 leading-tight">
              Your Complete Guide to<br />
              <span className="text-primary">Indian Festivals FY 2025</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed">
              Discover the rich tapestry of Indian festivals throughout the financial year. From major celebrations to regional traditions, explore dates, significance, and cultural heritage.
            </p>
            
            {/* Primary CTA */}
            <div className="mb-8">
              <Button
                onClick={() => scrollToSection('festivals')}
                className="bg-primary hover:bg-red-600 text-white px-8 py-4 text-lg font-semibold hover-lift shadow-lg"
              >
                <Calendar className="mr-2 w-5 h-5" />
                Explore Festival Calendar
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-gray-500">
              <div className="flex items-center space-x-2">
                <Shield className="text-green-500 w-5 h-5" />
                <span>80G Tax Benefits</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="text-blue-500 w-5 h-5" />
                <span>50,000+ Donors</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="text-primary w-5 h-5" />
                <span>₹2 Crore+ Donated</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Festival Calendar Section */}
      <section id="festivals" className="py-16 sm:py-20 bg-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
              FY 2025 Festival Calendar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Plan your charitable giving around India's most sacred festivals. Each celebration is an opportunity to spread joy and earn divine blessings.
            </p>
          </div>

          {/* Festival List */}
          <FestivalList />
        </div>
      </section>

      {/* Festival Statistics Section */}
      <section id="statistics" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
              Festival Statistics FY 2025
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive overview of India's rich festival calendar across different traditions and regions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="p-6 text-center hover-lift">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">35+</h3>
                <p className="text-gray-600">Major Festivals</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover-lift">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">28</h3>
                <p className="text-gray-600">States & UTs</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover-lift">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">6+</h3>
                <p className="text-gray-600">Religious Traditions</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center hover-lift">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">365</h3>
                <p className="text-gray-600">Days of Celebration</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="text-primary text-2xl" />
                <span className="text-xl font-bold">FestivalGiving</span>
              </div>
              <p className="text-gray-300 mb-4">
                Transforming festivals into moments of compassion and service across all faiths and communities.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <button 
                    onClick={() => scrollToSection('festivals')}
                    className="hover:text-primary transition-colors text-left"
                  >
                    Festival Calendar
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('why-donate')}
                    className="hover:text-primary transition-colors text-left"
                  >
                    Why Donate
                  </button>
                </li>
                <li><a href="#" className="hover:text-primary transition-colors">Impact Reports</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <button 
                    onClick={() => scrollToSection('faq')}
                    className="hover:text-primary transition-colors text-left"
                  >
                    FAQ
                  </button>
                </li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tax Benefits</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-300">
                <p className="text-sm">Email: support@festivalgiving.org</p>
                <p className="text-sm">Phone: +91 98765 43210</p>
                <p className="text-sm">Mumbai, Maharashtra, India</p>
              </div>
            </div>
          </div>

          <hr className="my-8 border-gray-600" />
          
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 FestivalGiving. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Registered under Section 12A & 80G of Income Tax Act
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}