import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Copy, Check, AlertCircle, Heart, Baby, Shield, Brain, Users, Home, Ambulance, FireExtinguisher, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function Helplines() {
  const [copiedNumber, setCopiedNumber] = useState(null);

  const copyToClipboard = async (number, name) => {
    await navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    toast.success(`${name} number copied`);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  const helplineCategories = [
    {
      title: 'Emergency Services',
      icon: AlertCircle,
      color: 'from-red-500 to-red-600',
      helplines: [
        { name: 'Police', number: '100', icon: Shield },
        { name: 'Ambulance', number: '108', icon: Ambulance },
        { name: 'Fire Brigade', number: '101', icon: FireExtinguisher },
        { name: 'Disaster Management', number: '108', icon: AlertCircle },
        { name: 'Women Helpline', number: '1091', icon: Shield },
        { name: 'Senior Citizen Helpline', number: '14567', icon: Users },
      ]
    },
    {
      title: 'Women & Child Safety',
      icon: Heart,
      color: 'from-pink-500 to-pink-600',
      helplines: [
        { name: 'Women in Distress', number: '181', icon: Heart },
        { name: 'Domestic Abuse', number: '181', icon: Home },
        { name: 'Child Helpline', number: '1098', icon: Baby },
        { name: 'Anti-Ragging', number: '1800-180-5522', icon: Shield },
        { name: 'Missing Child', number: '1094', icon: Baby },
      ]
    },
    {
      title: 'Health & Mental Wellness',
      icon: Brain,
      color: 'from-blue-500 to-blue-600',
      helplines: [
        { name: 'National Health Helpline', number: '1800-180-1104', icon: Heart },
        { name: 'Mental Health Helpline', number: '9152987821', icon: Brain },
        { name: 'COVID-19 Helpline', number: '1075', icon: AlertCircle },
        { name: 'AIDS Helpline', number: '1097', icon: Heart },
        { name: 'Poison Control', number: '1066', icon: AlertCircle },
      ]
    },
    {
      title: 'Consumer & Cyber',
      icon: Shield,
      color: 'from-indigo-500 to-indigo-600',
      helplines: [
        { name: 'Consumer Helpline', number: '1800-11-4000', icon: Users },
        { name: 'Cyber Crime', number: '1930', icon: Shield },
        { name: 'Railway Helpline', number: '139', icon: Phone },
        { name: 'Road Accident', number: '1073', icon: AlertCircle },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden p-4 sm:p-6">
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
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-[#bae8e6]/10 p-6 mb-6 border border-[#bae8e6]/20"
        >
          <div className="flex items-center justify-between mb-4">
            <Link to={createPageUrl('Home')}>
              <Button variant="ghost" className="text-gray-400 hover:text-[#bae8e6] hover:bg-[#bae8e6]/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#bae8e6] to-[#8fd4d1] flex items-center justify-center shadow-lg shadow-[#bae8e6]/30">
              <Phone className="w-7 h-7 text-black" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#bae8e6]">Indian Helpline Numbers</h1>
              <p className="text-gray-400 mt-1">Emergency contacts and support services</p>
            </div>
          </div>

          {/* Emergency Banner */}
          <div className="mt-5 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-300">In case of emergency</p>
                <p className="text-xs text-red-400 mt-1">Call 112 for all emergency services (integrated helpline number)</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Helpline Categories */}
        <div className="grid md:grid-cols-2 gap-5">
          {helplineCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.1 }}
            >
              <Card className="bg-gray-900/80 backdrop-blur-xl shadow-xl shadow-[#bae8e6]/10 border border-[#bae8e6]/20 overflow-hidden">
                <CardHeader className={`bg-gradient-to-r ${category.color} text-white pb-4`}>
                  <CardTitle className="flex items-center gap-2">
                    <category.icon className="w-5 h-5" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 space-y-2">
                  {category.helplines.map((helpline, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (catIdx * 0.1) + (idx * 0.05) }}
                      className="flex items-center justify-between p-3 rounded-xl bg-gray-800/50 hover:bg-gray-800 transition-colors group border border-gray-700/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-700 shadow-sm flex items-center justify-center">
                          <helpline.icon className="w-4 h-4 text-[#bae8e6]" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-200">{helpline.name}</p>
                          <p className="text-lg font-bold text-[#bae8e6]">{helpline.number}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(helpline.number, helpline.name)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-[#bae8e6]"
                        >
                          {copiedNumber === helpline.number ? (
                            <Check className="w-4 h-4 text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                        <a href={`tel:${helpline.number}`}>
                          <Button size="sm" className="rounded-lg bg-[#bae8e6] hover:bg-[#bae8e6]/90 text-black shadow-lg shadow-[#bae8e6]/30">
                            <Phone className="w-3 h-3 mr-1" />
                            Call
                          </Button>
                        </a>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 p-4 bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-lg border border-[#bae8e6]/20 text-center"
        >
          <p className="text-sm text-gray-400">
            <strong className="text-[#bae8e6]">Note:</strong> Keep these numbers handy. In emergency situations, don't hesitate to call for help.
          </p>
        </motion.div>
      </div>
    </div>
  );
}