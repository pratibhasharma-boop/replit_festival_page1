import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { festivalCalendarData, type MonthFestivals } from "@/lib/festival-data";
import { ChevronRight } from "lucide-react";

export function FestivalCalendar() {
  const [showAll, setShowAll] = useState(false);
  const displayedMonths = showAll ? festivalCalendarData : festivalCalendarData.slice(0, 6);

  return (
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

        {/* Festival Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedMonths.map((monthData: MonthFestivals) => (
            <Card key={`${monthData.month}-${monthData.year}`} className="festival-card hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-secondary">
                    {monthData.month} {monthData.year}
                  </h3>
                  <i className={`${monthData.icon} text-primary text-xl`}></i>
                </div>
                <div className="space-y-3">
                  {monthData.festivals.map((festival, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className={`font-medium ${festival.name === 'Diwali' ? 'text-primary' : ''}`}>
                        {festival.name}
                      </span>
                      <span className="text-sm text-gray-500">{festival.date}</span>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="mt-4 text-primary font-medium text-sm p-0 h-auto">
                  View Giving Options <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Calendar Button */}
        <div className="text-center mt-12">
          <Button
            onClick={() => setShowAll(!showAll)}
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3"
          >
            {showAll 
              ? "Show Less" 
              : "View Complete Festival Calendar (30+ Festivals)"
            }
          </Button>
        </div>
      </div>
    </section>
  );
}
