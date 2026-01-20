import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Loader2, MapPin, Utensils, Hospital, Hotel, ShoppingBag, Coffee, Fuel, Building, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { base44 } from '@/api/base44Client';

export default function LocalAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I can help you find nearby places like restaurants, hospitals, hotels, shops, and more. Just tell me what you\'re looking for!'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Get user's location on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log('Location access denied or unavailable');
        }
      );
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickQuestions = [
    { icon: Utensils, text: 'Restaurants near me', color: 'bg-orange-100 text-orange-700' },
    { icon: Hospital, text: 'Nearest hospital', color: 'bg-red-100 text-red-700' },
    { icon: Hotel, text: 'Hotels nearby', color: 'bg-blue-100 text-blue-700' },
    { icon: ShoppingBag, text: 'Shopping malls', color: 'bg-purple-100 text-purple-700' },
    { icon: Coffee, text: 'Cafes near me', color: 'bg-amber-100 text-amber-700' },
    { icon: Fuel, text: 'Petrol pumps', color: 'bg-green-100 text-green-700' },
  ];

  const handleSend = async (text = input) => {
    if (!text.trim()) {
      toast.error('Please enter a message');
      return;
    }

    const userMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const locationInfo = userLocation 
        ? `User's current location: Latitude ${userLocation.lat}, Longitude ${userLocation.lng}` 
        : 'User location not available - ask them to specify their location';

      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `You are a helpful local assistant in India. Help the user find nearby places based on their query using their GPS coordinates.

${locationInfo}

User query: "${text}"

Search for real places near the user's GPS coordinates. Provide accurate, detailed information including:
- Specific names of establishments
- Exact addresses with landmarks
- Distance from user's location (in km or meters)
- Phone numbers if available
- Operating hours
- Ratings or reviews if available
- Directions or how to reach

Be specific and accurate. Use the GPS coordinates to find actual nearby places.`,
        add_context_from_internet: true
      });

      const assistantMessage = { 
        role: 'assistant', 
        content: result 
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      toast.error('Failed to get response. Please try again.');
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden p-4">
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
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-[#bae8e6]/10 p-6 mb-4 border border-[#bae8e6]/20"
        >
          <div className="flex items-center justify-between mb-4">
            <Link to={createPageUrl('Home')}>
              <Button variant="ghost" className="text-gray-400 hover:text-[#bae8e6] hover:bg-[#bae8e6]/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#bae8e6] to-[#8fd4d1] flex items-center justify-center shadow-lg shadow-[#bae8e6]/30">
              <Bot className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#bae8e6]">Local Assistant</h1>
              <p className="text-sm text-gray-400">Find nearby places instantly</p>
            </div>
          </div>
        </motion.div>

        {/* Chat Messages */}
        <Card className="bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-[#bae8e6]/10 border border-[#bae8e6]/20 mb-4 h-[500px] overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((message, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#bae8e6] to-[#8fd4d1] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#bae8e6]/30">
                      <Bot className="w-4 h-4 text-black" />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user' 
                      ? 'bg-[#bae8e6] text-black shadow-lg shadow-[#bae8e6]/30' 
                      : 'bg-gray-800 text-gray-200 border border-gray-700'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-[#bae8e6] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#bae8e6]/30">
                      <User className="w-4 h-4 text-black" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#bae8e6] to-[#8fd4d1] flex items-center justify-center shadow-lg shadow-[#bae8e6]/30">
                  <Bot className="w-4 h-4 text-black" />
                </div>
                <div className="bg-gray-800 border border-gray-700 rounded-2xl px-4 py-3">
                  <Loader2 className="w-4 h-4 animate-spin text-[#bae8e6]" />
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-[#bae8e6]/20 p-4">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                placeholder="Ask about nearby restaurants, hospitals, hotels..."
                className="flex-1 h-12 rounded-xl border-gray-700 bg-gray-800/50 text-gray-200 placeholder:text-gray-500"
                disabled={isLoading}
              />
              <Button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="h-12 px-6 rounded-xl bg-[#bae8e6] hover:bg-[#bae8e6]/90 text-black shadow-lg shadow-[#bae8e6]/30"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-[#bae8e6]/10 p-5 border border-[#bae8e6]/20"
        >
          <p className="text-sm text-gray-400 mb-3">Quick Questions</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {quickQuestions.map((q, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSend(q.text)}
                disabled={isLoading}
                className={`${q.color} rounded-xl p-3 text-left transition-all hover:shadow-lg disabled:opacity-50 border border-gray-700`}
              >
                <q.icon className="w-5 h-5 mb-1" />
                <p className="text-xs font-medium">{q.text}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}