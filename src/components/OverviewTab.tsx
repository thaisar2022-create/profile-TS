import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { 
  Building, 
  Calendar, 
  MapPin, 
  Share2, 
  Eye, 
  Target, 
  Navigation, 
  ExternalLink,
  CheckCircle2,
  Phone,
  Sparkles
} from 'lucide-react';

interface OverviewTabProps {
  currentLang: Language;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ currentLang }) => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = () => {
    const address = "ရန်ကုန်: အမှတ် (၅၃/3B)၊ အင်းစိန်လမ်းမကြီး၊ လှည်းတန်း၊ ကမာရွတ်မြို့နယ်၊ ရန်ကုန်မြို့။ (လှည်းတန်းမှတ်တိုင်၊ ကိန္ဒရီ Phone Accessories ဆိုင်နှစ်ခုကြား၊ ဒုတိယထပ်) | မန္တလေး: K(8)၊ လမ်း (၃၀(A))၊ ၆၅ & ၆၆ ကြား၊ မင်းကွန်းဘိုးဘွားရိပ်သာအိမ်ရာ၊ ချမ်းအေးသာဇံမြို့နယ်၊ မန္တလေးမြို့။";
    navigator.clipboard.writeText(address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Visitor Guide Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border-2 border-purple-200">
        <h2 className="font-extrabold text-2xl sm:text-3xl text-purple-900">
          {currentLang === 'my' ? 'မင်္ဂလာပါ 👋' : 'Welcome 👋'}
        </h2>
        <p className="mt-2 text-base sm:text-lg text-slate-700 leading-relaxed">
          {currentLang === 'my'
            ? 'Thaisar - ထိုင်းဘာသာစကားသင်တန်းကျောင်းမှ ကြိုဆိုပါတယ်။ ဒီ web app လေးကို အလွယ်ကူဆုံး ဘယ်လိုသုံးလို့ရလဲဆိုတာ ရှင်းပြပေးပါမယ်။'
            : 'Welcome to Thaisar Thai Language School. Here is the easiest way to use this web app.'}
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex items-start gap-4 bg-purple-50 rounded-2xl p-4 sm:p-5 border border-purple-100">
            <div className="w-10 h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-black text-lg flex-shrink-0">1</div>
            <div>
              <p className="font-extrabold text-base sm:text-lg text-slate-900">
                {currentLang === 'my' ? 'ထိုင်းစာသင်တန်းကျောင်းမှာ ဘယ်လိုသင်တန်းတွေ ရှိလဲ သိချင်ရင်?' : 'Want to see what courses we offer?'}
              </p>
              <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                {currentLang === 'my' ? (
                  <>“<a href="/curriculum" className="font-extrabold text-purple-800 underline underline-offset-2 hover:text-purple-600">သင်တန်းအမျိုးအစားများ</a>” ကို နှိပ်ပါ။ သင်တန်းအမျိုးအစားနဲ့ သင်တန်းကြေးကို တွေ့ရပါမယ်။</>
                ) : (
                  <>Tap “<a href="/curriculum" className="font-extrabold text-purple-800 underline underline-offset-2 hover:text-purple-600">Courses</a>” to see our course types and fees.</>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-amber-50 rounded-2xl p-4 sm:p-5 border border-amber-100">
            <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-black text-lg flex-shrink-0">2</div>
            <div>
              <p className="font-extrabold text-base sm:text-lg text-slate-900">
                {currentLang === 'my' ? 'ကိုယ့်မှာ ထိုင်းစာသင်ပေးရမယ့်သူတွေ ရှိလို့ Thaisar မှာ သင်ပေးမယ်ဆိုရင် ဘယ်လိုခံစားခွင့်တွေ ရနိုင်လဲ?' : 'Have people who need Thai training? What benefits do you get with Thaisar?'}
              </p>
              <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                {currentLang === 'my' ? (
                  <>“<a href="/benefits" className="font-extrabold text-purple-800 underline underline-offset-2 hover:text-purple-600">Agency အကျိုးကျေးဇူးများ</a>” ကို နှိပ်ပါ။ အထူးဈေးနှုန်းကို တွေ့ရပါမယ်။</>
                ) : (
                  <>Tap “<a href="/benefits" className="font-extrabold text-purple-800 underline underline-offset-2 hover:text-purple-600">Agency Benefits</a>” to see our special partner rates.</>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-emerald-50 rounded-2xl p-4 sm:p-5 border border-emerald-100">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-black text-lg flex-shrink-0">3</div>
            <div>
              <p className="font-extrabold text-base sm:text-lg text-slate-900">
                {currentLang === 'my' ? 'သင်တန်းအပ်ချင်ရင် ဘယ်လိုလုပ်ရမလဲ?' : 'How do you enrol in a course?'}
              </p>
              <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                {currentLang === 'my'
                  ? 'ကြိုက်တဲ့ သင်တန်းအောက်က “သင်တန်းချိန်အသေးစိတ်” ခလုတ်ကို နှိပ်ပါ။ အတန်းချိန်တွေ ပေါ်လာပြီး အဲဒီကနေပဲ သင်တန်းအပ်လို့ ရပါတယ်။'
                  : 'Tap the “Class Schedule Details” button under the course you like. You will see the class times and can enrol from there.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 bg-sky-50 rounded-2xl p-4 sm:p-5 border border-sky-100">
            <div className="w-10 h-10 rounded-full bg-sky-600 text-white flex items-center justify-center font-black text-lg flex-shrink-0">4</div>
            <div>
              <p className="font-extrabold text-base sm:text-lg text-slate-900">
                {currentLang === 'my' ? 'ဘာသာစကား ပြောင်းကြည့်ချင်ရင် ဘယ်လိုလုပ်ရမလဲ?' : 'How do you change the language?'}
              </p>
              <p className="mt-1 text-sm sm:text-base text-slate-700 leading-relaxed">
                {currentLang === 'my'
                  ? 'အင်္ဂလိပ်လို ကြည့်ချင်ရင် အပေါ်က EN ခလုတ်ကို နှိပ်ပါ။'
                  : 'Tap the MY button at the top to view this site in Myanmar.'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-purple-700 rounded-2xl px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white font-bold text-base">
            {currentLang === 'my' ? 'မရှင်းတာရှိရင် ဖုန်းဆက်ပါ' : 'If anything is unclear, call us'}
          </p>
          <a href="tel:09972086088" className="bg-white text-purple-900 font-extrabold text-base px-5 py-2.5 rounded-xl hover:bg-amber-100 transition-colors">
            📞 09-972086088
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* General Info Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-purple-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 text-purple-900 mb-6 pb-4 border-b border-purple-100">
              <div className="p-3 bg-purple-100 text-purple-800 rounded-2xl">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-extrabold text-lg text-slate-900">
                  {currentLang === 'my' ? translations.overview.infoTitleMy : translations.overview.infoTitleEn}
                </h2>
                <span className="text-xs text-purple-600 font-semibold">Official Registration</span>
              </div>
            </div>

            <ul className="space-y-5 text-sm">
              <li className="flex items-start space-x-3.5">
                <div className="p-2 bg-purple-50 text-purple-700 rounded-xl mt-0.5 flex-shrink-0">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs block font-bold uppercase tracking-wider mb-0.5">
                    {currentLang === 'my' ? translations.overview.nameLabelMy : translations.overview.nameLabelEn}
                  </span>
                  <span className="font-extrabold text-slate-900">
                    {currentLang === 'my' ? translations.overview.nameValueMy : translations.overview.nameValueEn}
                  </span>
                </div>
              </li>

              <li className="flex items-start space-x-3.5">
                <div className="p-2 bg-purple-50 text-purple-700 rounded-xl mt-0.5 flex-shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-slate-500 text-xs block font-bold uppercase tracking-wider mb-0.5">
                    {currentLang === 'my' ? translations.overview.dateLabelMy : translations.overview.dateLabelEn}
                  </span>
                  <span className="font-bold text-slate-800">
                    {currentLang === 'my' ? translations.overview.dateValueMy : translations.overview.dateValueEn}
                  </span>
                </div>
              </li>

              <li className="flex items-start space-x-3.5">
                <div className="p-2 bg-amber-100 text-amber-800 rounded-xl mt-0.5 flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-0.5">
                      {currentLang === 'my' ? translations.overview.locLabelMy : translations.overview.locLabelEn}
                    </span>
                    <button
                      onClick={handleCopyAddress}
                      className="text-[11px] text-purple-700 hover:text-purple-900 font-bold underline cursor-pointer"
                    >
                      {copiedAddress ? (currentLang === 'my' ? 'ကူးယူပြီးပါပြီ ✓' : 'Copied ✓') : (currentLang === 'my' ? 'လိပ်စာကူးရန်' : 'Copy Address')}
                    </button>
                  </div>
                  <span className="font-medium text-slate-800 leading-relaxed block text-xs sm:text-sm">
                    {currentLang === 'my' ? translations.overview.locValueMy : translations.overview.locValueEn}
                  </span>
                  <span className="text-xs text-purple-950 bg-purple-100/90 px-3 py-2 rounded-xl mt-2 block font-medium border border-purple-200 leading-snug">
                    {currentLang === 'my' ? translations.overview.locNoteMy : translations.overview.locNoteEn}
                  </span>
                </div>
              </li>

              <li className="flex items-start space-x-3.5">
                <div className="p-2 bg-purple-50 text-purple-700 rounded-xl mt-0.5 flex-shrink-0">
                  <Share2 className="w-4 h-4" />
                </div>
                <div className="w-full">
                  <span className="text-slate-500 text-xs block font-bold uppercase tracking-wider mb-2">
                    Digital Channels
                  </span>
                  <div className="space-y-2 text-xs font-medium">
                    <a 
                      href="https://www.facebook.com/thaisar2022" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-between p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors"
                    >
                      <span className="font-bold">Thaisar Facebook Channel</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a 
                      href="https://www.tiktok.com/@thaisar_tiktok" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 transition-colors"
                    >
                      <span className="font-bold">@thaisar_tiktok</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a 
                      href="https://www.youtube.com/@thaisar-547" 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-between p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 transition-colors"
                    >
                      <span className="font-bold">@thaisar-547</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-purple-100 bg-gradient-to-r from-purple-50 to-amber-50/50 p-4 rounded-2xl border border-purple-100/80 space-y-2">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-purple-700 text-white rounded-xl shadow-sm flex-shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="text-purple-900 block font-extrabold text-xs uppercase tracking-wider">
                  Hotline phone no
                </span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <a 
                href="tel:09972086088" 
                className="flex items-center justify-center space-x-1.5 py-1.5 px-3 rounded-xl bg-white border border-purple-200 text-purple-900 font-extrabold text-xs shadow-xs hover:bg-purple-50 hover:border-purple-300 transition-colors"
              >
                <Phone className="w-3 h-3 text-purple-600" />
                <span>09-972086088</span>
              </a>
              <a 
                href="tel:09971806681" 
                className="flex items-center justify-center space-x-1.5 py-1.5 px-3 rounded-xl bg-white border border-purple-200 text-purple-900 font-extrabold text-xs shadow-xs hover:bg-purple-50 hover:border-purple-300 transition-colors"
              >
                <Phone className="w-3 h-3 text-purple-600" />
                <span>09-971806681</span>
              </a>
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Vision Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-purple-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-bl-full opacity-50 pointer-events-none" />
            <div className="flex items-center space-x-3 text-purple-900 mb-4 relative z-10">
              <div className="p-3 bg-purple-100 text-purple-800 rounded-2xl">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="font-extrabold text-xl text-slate-900">
                {currentLang === 'my' ? translations.overview.visionTitleMy : translations.overview.visionTitleEn}
              </h2>
            </div>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base font-normal relative z-10 bg-purple-50/40 p-5 rounded-2xl border border-purple-100">
              {currentLang === 'my' ? translations.overview.visionTextMy : translations.overview.visionTextEn}
            </p>
          </div>

          {/* Mission Pillars Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-purple-100">
            <div className="flex items-center space-x-3 text-purple-900 mb-6">
              <div className="p-3 bg-purple-100 text-purple-800 rounded-2xl">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-extrabold text-xl text-slate-900">
                  {currentLang === 'my' ? translations.overview.missionTitleMy : translations.overview.missionTitleEn}
                </h2>
                <span className="text-xs text-purple-600 font-semibold">
                  {currentLang === 'my' ? '၄ ရပ်သော မဟာဗျူဟာမြောက် ဦးတည်ချက်များ (4 Strategic Core Objectives)' : '4 Strategic Core Objectives'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Pillar 1 */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-amber-50/80 to-purple-50/40 border border-amber-200/80 space-y-3 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-amber-400 text-purple-950 flex items-center justify-center font-black text-sm shadow-sm">
                    1
                  </div>
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">Speaking</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {currentLang === 'my' ? translations.overview.pillar1TitleMy : translations.overview.pillar1TitleEn}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentLang === 'my' ? translations.overview.pillar1DescMy : translations.overview.pillar1DescEn}
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-purple-50 to-purple-100/50 border border-purple-200/80 space-y-3 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-purple-800 text-white flex items-center justify-center font-black text-sm shadow-sm">
                    2
                  </div>
                  <span className="text-[11px] font-bold text-purple-800 bg-purple-100 px-2.5 py-0.5 rounded-full">4-Skills</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {currentLang === 'my' ? translations.overview.pillar2TitleMy : translations.overview.pillar2TitleEn}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentLang === 'my' ? translations.overview.pillar2DescMy : translations.overview.pillar2DescEn}
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-emerald-50 to-purple-50/40 border border-emerald-200/80 space-y-3 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-sm shadow-sm">
                    3
                  </div>
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">Workforce Agency</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {currentLang === 'my' ? translations.overview.pillar3TitleMy : translations.overview.pillar3TitleEn}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentLang === 'my' ? translations.overview.pillar3DescMy : translations.overview.pillar3DescEn}
                </p>
              </div>

              {/* Pillar 4 */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-sky-50 to-indigo-50/40 border border-sky-200/80 space-y-3 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black text-sm shadow-sm">
                    4
                  </div>
                  <span className="text-[11px] font-bold text-sky-800 bg-sky-100 px-2.5 py-0.5 rounded-full">Education Agency</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {currentLang === 'my' ? translations.overview.pillar4TitleMy : translations.overview.pillar4TitleEn}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentLang === 'my' ? translations.overview.pillar4DescMy : translations.overview.pillar4DescEn}
                </p>
              </div>
            </div>
          </div>


        </div>
      </div>
    </motion.div>
  );
};
