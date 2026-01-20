import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
const INDIAN_LANGUAGES = [
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', region: 'North India' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', region: 'West Bengal' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', region: 'Andhra Pradesh' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', region: 'Maharashtra' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', region: 'Tamil Nadu' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', region: 'Gujarat' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', region: 'Karnataka' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', region: 'Kerala' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', region: 'Odisha' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', region: 'Punjab' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', region: 'Assam' },
  { code: 'mai', name: 'Maithili', native: 'मैथिली', region: 'Bihar' },
  { code: 'sa', name: 'Sanskrit', native: 'संस्कृतम्', region: 'Classical' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', region: 'Sikkim' },
  { code: 'sd', name: 'Sindhi', native: 'سنڌي', region: 'Sindh' },
  { code: 'kok', name: 'Konkani', native: 'कोंकणी', region: 'Goa' },
  { code: 'doi', name: 'Dogri', native: 'डोगरी', region: 'J&K' },
  { code: 'mni', name: 'Manipuri', native: 'মৈতৈলোন্', region: 'Manipur' },
  { code: 'sat', name: 'Santali', native: 'ᱥᱟᱱᱛᱟᱲᱤ', region: 'Jharkhand' },
  { code: 'ks', name: 'Kashmiri', native: 'कॉशुर', region: 'Kashmir' },
  { code: 'ur', name: 'Urdu', native: 'اردو', region: 'North India' },
  { code: 'bo', name: 'Bodo', native: 'बड़ो', region: 'Assam' },
  { code: 'en', name: 'English', native: 'English', region: 'Pan India' },
];

export default function LanguageSelector({ value, onChange, label, excludeLanguage }) {
  const filteredLanguages = excludeLanguage 
    ? INDIAN_LANGUAGES.filter(lang => lang.code !== excludeLanguage)
    : INDIAN_LANGUAGES;

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide hidden sm:block">
          {label}
        </label>
      )}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full h-12 rounded-xl border-slate-200 bg-white/80 backdrop-blur hover:bg-white transition-colors">
          <SelectValue placeholder="Select language" />
        </SelectTrigger>
        <SelectContent className="max-h-80 rounded-xl">
          {filteredLanguages.map((lang) => (
            <SelectItem 
              key={lang.code} 
              value={lang.code}
              className="cursor-pointer hover:bg-[#bae8e6]/10 rounded-lg my-0.5"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg font-medium text-[#bae8e6]">{lang.native}</span>
                <span className="text-[#bae8e6]">{lang.name}</span>
                <span className="text-xs text-gray-400">({lang.region})</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export { INDIAN_LANGUAGES };