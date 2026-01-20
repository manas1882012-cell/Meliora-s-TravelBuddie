import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Compass, Sun, Utensils, Hotel, Camera, Info, Search, Loader2, Star, TrendingUp } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { base44 } from '@/api/base44Client';

export default function TravelGuidePanel() {
  const [destination, setDestination] = useState('');
  const [guideData, setGuideData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const popularDestinations = [
    { name: 'Goa', emoji: '🏖️', color: 'bg-orange-100 text-orange-700' },
    { name: 'Jaipur', emoji: '🕌', color: 'bg-pink-100 text-pink-700' },
    { name: 'Kerala', emoji: '🌴', color: 'bg-green-100 text-green-700' },
    { name: 'Ladakh', emoji: '⛰️', color: 'bg-blue-100 text-blue-700' },
    { name: 'Varanasi', emoji: '🛕', color: 'bg-yellow-100 text-yellow-700' },
    { name: 'Mumbai', emoji: '🏙️', color: 'bg-indigo-100 text-indigo-700' },
    { name: 'Agra', emoji: '🕌', color: 'bg-purple-100 text-purple-700' },
    { name: 'Rishikesh', emoji: '🧘', color: 'bg-teal-100 text-teal-700' }
  ];

  const fetchGuideInfo = async (place) => {
    setIsLoading(true);
    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Provide a comprehensive travel guide for ${place}, India. Include practical and detailed information.`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            destination_name: { type: "string" },
            overview: { type: "string" },
            best_time_to_visit: { type: "string" },
            must_visit_places: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  description: { type: "string" }
                }
              }
            },
            local_cuisine: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  dish: { type: "string" },
                  description: { type: "string" }
                }
              }
            },
            accommodation_tips: { type: "string" },
            local_tips: {
              type: "array",
              items: { type: "string" }
            },
            estimated_budget: { type: "string" },
            how_to_reach: { type: "string" }
          }
        }
      });

      setGuideData(result);
    } catch (error) {
      toast.error('Failed to fetch travel guide');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    if (!destination.trim()) {
      toast.error('Please enter a destination');
      return;
    }
    fetchGuideInfo(destination);
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100"
      >
        <div className="flex items-center gap-2 mb-4">
          <Compass className="w-6 h-6 text-indigo-600" />
          <h2 className="text-xl font-bold text-slate-800">Explore India</h2>
        </div>

        <div className="flex gap-3">
          <Input
            placeholder="Search for any destination in India..."
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="h-12 rounded-xl border-slate-200 text-lg"
          />
          <Button
            onClick={handleSearch}
            disabled={isLoading}
            className="h-12 px-6 rounded-xl bg-[#bae8e6] text-black hover:bg-[#bae8e6]/90 shadow-lg shadow-[#bae8e6]/30"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Explore
              </>
            )}
          </Button>
        </div>

        {/* Popular Destinations */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-500 mb-3 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Popular Destinations
          </p>
          <div className="flex flex-wrap gap-2">
            {popularDestinations.map((dest, idx) => (
              <motion.button
                key={dest.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 3, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setDestination(dest.name);
                  fetchGuideInfo(dest.name);
                }}
                className={`px-4 py-2 rounded-xl ${dest.color} hover:shadow-lg transition-all text-sm font-medium flex items-center gap-2`}
              >
                <motion.span 
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                  className="text-lg"
                >
                  {dest.emoji}
                </motion.span>
                {dest.name}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Loading State */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center py-20"
        >
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
            <p className="text-slate-600 font-medium">Fetching travel information...</p>
          </div>
        </motion.div>
      )}

      {/* Guide Content */}
      <AnimatePresence>
        {guideData && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-5"
          >
            {/* Header Card */}
            <Card className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white border-0 shadow-2xl">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl font-bold mb-2">
                      {guideData.destination_name}
                    </CardTitle>
                    <p className="text-indigo-100 leading-relaxed">
                      {guideData.overview}
                    </p>
                  </div>
                  <MapPin className="w-8 h-8 text-white/80" />
                </div>
              </CardHeader>
              <CardContent className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <Sun className="w-5 h-5 mb-2" />
                  <p className="text-xs text-indigo-100 mb-1">Best Time</p>
                  <p className="font-semibold">{guideData.best_time_to_visit}</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <Info className="w-5 h-5 mb-2" />
                  <p className="text-xs text-indigo-100 mb-1">Budget</p>
                  <p className="font-semibold">{guideData.estimated_budget}</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <Compass className="w-5 h-5 mb-2" />
                  <p className="text-xs text-indigo-100 mb-1">How to Reach</p>
                  <p className="text-sm">{guideData.how_to_reach}</p>
                </div>
              </CardContent>
            </Card>

            {/* Tabbed Content */}
            <Tabs defaultValue="places" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white rounded-xl shadow-lg border border-slate-100 p-1">
                <TabsTrigger value="places" className="rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                  <Camera className="w-4 h-4 mr-2" />
                  Places
                </TabsTrigger>
                <TabsTrigger value="food" className="rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                  <Utensils className="w-4 h-4 mr-2" />
                  Food
                </TabsTrigger>
                <TabsTrigger value="tips" className="rounded-lg data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                  <Info className="w-4 h-4 mr-2" />
                  Tips
                </TabsTrigger>
              </TabsList>

              {/* Must Visit Places */}
              <TabsContent value="places" className="mt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {guideData.must_visit_places?.map((place, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Star className="w-5 h-5 text-yellow-500" />
                            {place.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-600 leading-relaxed">{place.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              {/* Local Cuisine */}
              <TabsContent value="food" className="mt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {guideData.local_cuisine?.map((food, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Utensils className="w-5 h-5 text-orange-500" />
                            {food.dish}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-600 leading-relaxed">{food.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              {/* Tips & Accommodation */}
              <TabsContent value="tips" className="mt-4 space-y-4">
                <Card className="bg-white shadow-lg border border-slate-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Hotel className="w-5 h-5 text-indigo-600" />
                      Accommodation Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 leading-relaxed">{guideData.accommodation_tips}</p>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-lg border border-slate-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Info className="w-5 h-5 text-indigo-600" />
                      Local Tips
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {guideData.local_tips?.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Badge className="mt-1 bg-indigo-100 text-indigo-700 hover:bg-indigo-100">
                            {idx + 1}
                          </Badge>
                          <p className="text-slate-600 leading-relaxed flex-1">{tip}</p>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {!guideData && !isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center mx-auto mb-6">
            <Compass className="w-10 h-10 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Start Your Journey</h3>
          <p className="text-slate-500">Search for a destination to get detailed travel information</p>
        </motion.div>
      )}
    </div>
  );
}