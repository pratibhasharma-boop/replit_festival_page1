import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { festivalCalendarData } from "@/lib/festival-data";
import { ChevronDown, ChevronUp, Calendar, MapPin, Sparkles, BookOpen } from "lucide-react";

export function FestivalList() {
  const [expandedFestival, setExpandedFestival] = useState<string | null>(null);

  const toggleFestival = (festivalId: string) => {
    setExpandedFestival(expandedFestival === festivalId ? null : festivalId);
  };

  const allFestivals = festivalCalendarData.flatMap(month => 
    month.festivals.map(festival => ({
      ...festival,
      id: `${month.month}-${festival.name}`,
      month: month.month,
      year: month.year
    }))
  );

  return (
    <div className="space-y-4">
      {allFestivals.map((festival) => (
        <Card key={festival.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <CardContent className="p-0">
            {/* Festival Header */}
            <div 
              className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleFestival(festival.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {festival.name}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{festival.date}</span>
                        </div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          festival.type === 'Major' ? 'bg-primary text-white' :
                          festival.type === 'National Holiday' ? 'bg-blue-100 text-blue-800' :
                          festival.type === 'Regional' ? 'bg-green-100 text-green-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {festival.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 mt-2 line-clamp-2">
                    {festival.significance}
                  </p>
                </div>
                <div className="ml-4">
                  {expandedFestival === festival.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>
            </div>

            {/* Expanded Details */}
            {expandedFestival === festival.id && (
              <div className="border-t bg-gray-50 p-6 space-y-6">
                {/* Description */}
                {festival.description && (
                  <div>
                    <h4 className="flex items-center text-sm font-semibold text-gray-900 mb-2">
                      <BookOpen className="w-4 h-4 mr-2 text-primary" />
                      About This Festival
                    </h4>
                    <p className="text-gray-700">{festival.description}</p>
                  </div>
                )}

                {/* Rituals */}
                {festival.rituals && festival.rituals.length > 0 && (
                  <div>
                    <h4 className="flex items-center text-sm font-semibold text-gray-900 mb-2">
                      <Sparkles className="w-4 h-4 mr-2 text-primary" />
                      Traditional Rituals
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {festival.rituals.map((ritual, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-gray-700">{ritual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Regional Variations */}
                {festival.regionalVariations && festival.regionalVariations.length > 0 && (
                  <div>
                    <h4 className="flex items-center text-sm font-semibold text-gray-900 mb-2">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      Regional Celebrations
                    </h4>
                    <ul className="space-y-2">
                      {festival.regionalVariations.map((variation, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-gray-700">{variation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Mythology Background */}
                {festival.mythologyBackground && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Mythological Significance
                    </h4>
                    <p className="text-gray-700 bg-white p-4 rounded-lg border-l-4 border-primary">
                      {festival.mythologyBackground}
                    </p>
                  </div>
                )}

                {/* Cultural Importance */}
                {festival.culturalImportance && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Cultural Impact
                    </h4>
                    <p className="text-gray-700 bg-white p-4 rounded-lg">
                      {festival.culturalImportance}
                    </p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}