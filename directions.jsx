import React from 'react';
import { motion } from 'framer-motion';
import { Navigation, CornerDownRight, CornerDownLeft, ArrowUp, MapPin, Flag, Clock, ArrowUpRight, ArrowDownLeft, Minus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export default function DirectionsPanel({ directions, estimatedArrival }) {
  if (!directions || !directions.steps || directions.steps.length === 0) {
    return null;
  }

  const getDirectionIcon = (instruction) => {
    const lower = instruction.toLowerCase();
    if (lower.includes('right') || lower.includes('turn right')) return CornerDownRight;
    if (lower.includes('left') || lower.includes('turn left')) return CornerDownLeft;
    if (lower.includes('straight') || lower.includes('continue')) return ArrowUp;
    if (lower.includes('slight right')) return ArrowUpRight;
    if (lower.includes('slight left')) return ArrowDownLeft;
    if (lower.includes('roundabout')) return Minus;
    return Navigation;
  };

  return (
    <Card className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
      <CardHeader className="pb-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-indigo-600" />
            Turn-by-Turn Directions
          </CardTitle>
          {estimatedArrival && (
            <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
              <Clock className="w-3 h-3 mr-1" />
              ETA: {estimatedArrival}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[450px]">
          <div className="px-4 py-3 space-y-2">
            {directions.steps.map((step, index) => {
              const Icon = getDirectionIcon(step.instruction);
              const isFirst = index === 0;
              const isLast = index === directions.steps.length - 1;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="flex items-start gap-3 group hover:bg-indigo-50 p-3 rounded-xl transition-all"
                >
                  {/* Step indicator */}
                  <div className="flex flex-col items-center">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${
                      isFirst ? 'bg-green-500 text-white' : 
                      isLast ? 'bg-red-500 text-white' : 
                      'bg-indigo-500 text-white'
                    }`}>
                      {isFirst ? (
                        <MapPin className="w-4 h-4" />
                      ) : isLast ? (
                        <Flag className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    {!isLast && (
                      <div className="w-0.5 h-6 bg-slate-200 my-1"></div>
                    )}
                  </div>
                  
                  {/* Step details */}
                  <div className="flex-1 pt-0.5">
                    <p className="text-slate-800 font-medium leading-relaxed">
                      {step.instruction}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs">
                      {step.distance && (
                        <span className="text-indigo-600 font-semibold">
                          {step.distance}
                        </span>
                      )}
                      {step.duration && (
                        <span className="text-slate-500">• {step.duration}</span>
                      )}
                      {step.road_name && (
                        <span className="text-slate-500">• {step.road_name}</span>
                      )}
                    </div>
                    {step.traffic_condition && (
                      <Badge className={`mt-2 text-xs ${
                        step.traffic_condition === 'heavy' ? 'bg-red-100 text-red-700' :
                        step.traffic_condition === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        Traffic: {step.traffic_condition}
                      </Badge>
                    )}
                  </div>
                  
                  {/* Step number */}
                  <div className="text-sm font-bold text-slate-300 pt-1">
                    {index + 1}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}