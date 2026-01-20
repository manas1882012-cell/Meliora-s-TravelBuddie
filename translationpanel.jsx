import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Copy, Check, Volume2, Loader2, Sparkles } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import LanguageSelector, { INDIAN_LANGUAGES } from './LanguageSelector';
import { base44 } from '@/api/base44Client';

export default function TranslationPanel() {
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('hi');
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [copied, setCopied] = useState(false);

  const getLanguageName = (code) => {
    return INDIAN_LANGUAGES.find(l => l.code === code)?.name || code;
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleTranslate = async () => {
    if (!sourceText.trim()) {
      toast.error('Please enter text to translate');
      return;
    }

    setIsTranslating(true);
    try {
      const sourceLang = getLanguageName(sourceLanguage);
      const targetLang = getLanguageName(targetLanguage);

      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Translate the following text from ${sourceLang} to ${targetLang}. 
        
Only provide the translation, nothing else. Maintain the tone and meaning accurately.

Text to translate:
"${sourceText}"`,
        response_json_schema: {
          type: "object",
          properties: {
            translation: { type: "string" }
          }
        }
      });

      setTranslatedText(result.translation);
    } catch (error) {
      toast.error('Translation failed. Please try again.');
    } finally {
      setIsTranslating(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(translatedText);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const speakText = (text, langCode) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6">
      {/* Language Selection Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-4 border border-slate-100"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1">
            <LanguageSelector
              value={sourceLanguage}
              onChange={setSourceLanguage}
              label="From"
              excludeLanguage={targetLanguage}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={swapLanguages}
            className="sm:mt-6 p-3 rounded-xl bg-[#bae8e6] text-black shadow-lg shadow-[#bae8e6]/30 hover:shadow-xl transition-shadow self-center"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </motion.button>

          <div className="flex-1">
            <LanguageSelector
              value={targetLanguage}
              onChange={setTargetLanguage}
              label="To"
              excludeLanguage={sourceLanguage}
            />
          </div>
        </div>
      </motion.div>

      {/* Translation Areas */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Source Text */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-5 border border-slate-100"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500">
              {getLanguageName(sourceLanguage)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-lg"
              onClick={() => speakText(sourceText, sourceLanguage)}
              disabled={!sourceText}
            >
              <Volume2 className="w-4 h-4 text-slate-400" />
            </Button>
          </div>
          
          <Textarea
            placeholder="Enter text to translate..."
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            className="min-h-[180px] border-0 p-0 resize-none text-lg focus-visible:ring-0 placeholder:text-slate-300"
          />
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
            <span className="text-xs text-slate-400">
              {sourceText.length} characters
            </span>
            <Button
              onClick={handleTranslate}
              disabled={isTranslating || !sourceText.trim()}
              className="rounded-xl bg-[#bae8e6] text-black hover:bg-[#bae8e6]/90 shadow-lg shadow-[#bae8e6]/30 px-6"
            >
              {isTranslating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Translating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Translate
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Translated Text */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-xl shadow-slate-200/50 p-5 border border-indigo-100"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-indigo-600">
              {getLanguageName(targetLanguage)}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-lg"
                onClick={() => speakText(translatedText, targetLanguage)}
                disabled={!translatedText}
              >
                <Volume2 className="w-4 h-4 text-indigo-400" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-lg"
                onClick={copyToClipboard}
                disabled={!translatedText}
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-indigo-400" />
                )}
              </Button>
            </div>
          </div>
          
          <div className="min-h-[180px] text-lg text-slate-700">
            {isTranslating ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-indigo-400 mx-auto mb-2" />
                  <p className="text-sm text-indigo-400">Translating...</p>
                </div>
              </div>
            ) : translatedText ? (
              <p className="leading-relaxed">{translatedText}</p>
            ) : (
              <p className="text-slate-300 italic">Translation will appear here...</p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Quick Phrases */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-5 border border-slate-100"
      >
        <h3 className="text-sm font-medium text-slate-500 mb-3">Quick Phrases</h3>
        <div className="flex flex-wrap gap-2">
          {[
            'Hello, how are you?',
            'Thank you very much',
            'Where is the nearest station?',
            'How much does this cost?',
            'I need help',
            'Good morning',
            'Nice to meet you',
            'Goodbye'
          ].map((phrase, idx) => (
            <motion.button
              key={phrase}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSourceText(phrase)}
              className="px-3 py-1.5 text-sm bg-slate-50 hover:bg-[#bae8e6]/20 text-slate-600 hover:text-[#bae8e6] rounded-full transition-colors border border-slate-200 hover:border-[#bae8e6]"
            >
              {phrase}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}