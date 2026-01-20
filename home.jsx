import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Map, Navigation, ArrowRightLeft, Mic, Volume2, Copy, Check, MapPin, Clock, Route, Compass, Globe, Plane, Bot, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Toaster } from "sonner";
import TranslationPanel from '@/components/translator/TranslationPanel';
import MapNavigationPanel from '@/components/map/MapNavigationPanel';
import TravelGuidePanel from '@/components/travel/TravelGuidePanel';

export default function Home() {
  const [activeTab, setActiveTab] = useState('translate');

  return (
    <>
      <Toaster position="top-center" />
      <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 right-1/4 w-96 h-96 bg-[#bae8e6]/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#bae8e6]/5 rounded-full blur-3xl"
        />
      </div>
      
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-gray-900/50 border-b border-[#bae8e6]/10 shadow-2xl shadow-[#bae8e6]/5"
      >
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#bae8e6] to-[#8fd4d1] flex items-center justify-center shadow-lg shadow-[#bae8e6]/30"
              >
                <Globe className="w-5 h-5 text-black" />
              </motion.div>
              <div>
                <h1 className="text-xl font-bold text-[#bae8e6]">
                  Meliora's TravelBuddie
                </h1>
                <p className="text-xs text-gray-400">Translate & Navigate India</p>
              </div>
            </motion.div>
            
            <div className="flex items-center gap-2">
              <Link to={createPageUrl('LocalAssistant')}>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-2 rounded-xl bg-[#bae8e6]/10 text-[#bae8e6] font-medium border border-[#bae8e6]/20 hover:bg-[#bae8e6]/20 transition-colors flex items-center gap-1.5 text-xs"
                >
                  <Bot className="w-4 h-4" />
                  <span className="hidden sm:inline">AI Assistant</span>
                </motion.button>
              </Link>
              <Link to={createPageUrl('Helplines')}>
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-2 rounded-xl bg-red-500/10 text-red-400 font-medium border border-red-500/20 hover:bg-red-500/20 transition-colors flex items-center gap-1.5 text-xs"
                >
                  <Phone className="w-4 h-4" />
                  <span className="hidden sm:inline">Helplines</span>
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6 relative z-10">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <TabsList className="w-full max-w-2xl mx-auto grid grid-cols-3 h-14 p-1.5 bg-gray-900/80 backdrop-blur-xl rounded-2xl mb-6 border border-[#bae8e6]/20 shadow-2xl shadow-[#bae8e6]/10">
              <TabsTrigger 
                value="translate" 
                className="rounded-xl data-[state=active]:bg-[#bae8e6] data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-[#bae8e6]/30 text-gray-400 transition-all duration-300 flex items-center gap-2"
              >
                <Languages className="w-4 h-4" />
                <span className="font-medium">Translate</span>
              </TabsTrigger>
              <TabsTrigger 
                value="navigate" 
                className="rounded-xl data-[state=active]:bg-[#bae8e6] data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-[#bae8e6]/30 text-gray-400 transition-all duration-300 flex items-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                <span className="font-medium">Navigate</span>
              </TabsTrigger>
              <TabsTrigger 
                value="guide" 
                className="rounded-xl data-[state=active]:bg-[#bae8e6] data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-[#bae8e6]/30 text-gray-400 transition-all duration-300 flex items-center gap-2"
              >
                <Compass className="w-4 h-4" />
                <span className="font-medium">Travel Guide</span>
              </TabsTrigger>
            </TabsList>
          </motion.div>

          <AnimatePresence mode="wait">
            <TabsContent value="translate" className="mt-0">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <TranslationPanel />
              </motion.div>
            </TabsContent>

            <TabsContent value="navigate" className="mt-0">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <MapNavigationPanel />
              </motion.div>
            </TabsContent>

            <TabsContent value="guide" className="mt-0">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <TravelGuidePanel />
              </motion.div>
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-auto py-6 text-center text-xs text-gray-400 border-t border-[#bae8e6]/10 bg-gray-900/50 backdrop-blur-xl relative z-10"
      >
        <p>Supporting all 22 official languages of India 🇮🇳</p>
      </motion.footer>
    </div>
    </>
  );
}