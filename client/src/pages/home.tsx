import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmailSubscription } from "@/components/email-subscription";
import { FAQSection } from "@/components/faq-section";
import { givingTraditionsByReligion, festivalCalendarData } from "@/lib/festival-data";
import { 
  Heart, 
  Utensils, 
  HandHeart, 
  Calendar, 
  Shield, 
  Users, 
  Menu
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
              Celebrate with Compassion:<br />
              <span className="text-primary">Donate on Indian Festivals</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed">
              Transform festivals into moments of giving. Support those in need during India's most auspicious occasions and earn blessings that last a lifetime.
            </p>
            
            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <Button className="bg-primary hover:bg-red-600 text-white px-8 py-4 text-lg font-semibold hover-lift shadow-lg w-full sm:w-auto">
                <Utensils className="mr-2 w-5 h-5" />
                Give Food This Festival
              </Button>
              <Button className="bg-primary hover:bg-red-600 text-white px-8 py-4 text-lg font-semibold hover-lift shadow-lg w-full sm:w-auto">
                <HandHeart className="mr-2 w-5 h-5" />
                Protect Abandoned Elderly This Festival
              </Button>
            </div>
            
            {/* Secondary CTA */}
            <div className="mb-8">
              <Button
                onClick={() => scrollToSection('festivals')}
                variant="outline"
                className="text-primary border-2 border-primary hover:bg-primary hover:text-white px-6 py-3 font-semibold"
              >
                <Calendar className="mr-2 w-5 h-5" />
                See Festival Calendar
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
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Festival</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {festivalCalendarData.flatMap(month => 
                    month.festivals.map((festival, index) => (
                      <tr key={`${month.month}-${festival.name}-${index}`} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{festival.name}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {festival.date}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            festival.type === 'Major' ? 'bg-primary text-white' :
                            festival.type === 'National Holiday' ? 'bg-blue-100 text-blue-800' :
                            festival.type === 'Regional' ? 'bg-green-100 text-green-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {festival.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {festival.significance}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Why Donate on Festivals Section */}
      <section id="why-donate" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">
              Why Donate During Festivals?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Across all faiths and traditions, festivals are times of abundance, gratitude, and sharing. Learn why charitable giving during these sacred moments multiplies blessings.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {givingTraditionsByReligion.map((tradition, index) => (
              <Card 
                key={index} 
                className={`p-8 text-center hover-lift ${tradition.color === 'primary' ? 'bg-primary text-white' : 'bg-white'}`}
              >
                <CardContent className="p-0">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
                    tradition.color === 'primary' 
                      ? 'bg-white bg-opacity-20' 
                      : tradition.color === 'orange' ? 'bg-orange-100' :
                        tradition.color === 'green' ? 'bg-green-100' :
                        tradition.color === 'blue' ? 'bg-blue-100' :
                        tradition.color === 'red' ? 'bg-red-100' :
                        tradition.color === 'yellow' ? 'bg-yellow-100' :
                        'bg-gray-100'
                  }`}>
                    <i className={`${tradition.icon} text-2xl ${
                      tradition.color === 'primary' 
                        ? 'text-white' 
                        : tradition.color === 'orange' ? 'text-orange-600' :
                          tradition.color === 'green' ? 'text-green-600' :
                          tradition.color === 'blue' ? 'text-blue-600' :
                          tradition.color === 'red' ? 'text-red-600' :
                          tradition.color === 'yellow' ? 'text-yellow-600' :
                          'text-gray-600'
                    }`}></i>
                  </div>
                  <h3 className={`text-xl font-semibold mb-4 ${
                    tradition.color === 'primary' ? 'text-white' : 'text-secondary'
                  }`}>
                    {tradition.religion}
                  </h3>
                  <p className={`mb-4 ${
                    tradition.color === 'primary' ? 'text-white opacity-90' : 'text-gray-600'
                  }`}>
                    {tradition.description}
                  </p>
                  <ul className={`text-sm space-y-1 ${
                    tradition.color === 'primary' ? 'text-white opacity-75' : 'text-gray-500'
                  }`}>
                    {tradition.traditions.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Email Subscription Widget */}
      <EmailSubscription />

      {/* FAQ Section */}
      <FAQSection />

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