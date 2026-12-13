import React from 'react';
import { motion } from 'motion/react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { 
  Handshake, 
  UserCheck, 
  Layers, 
  BarChart3, 
  Package, 
  FileCheck2, 
  Award,
  Calendar,
  Clock,
  Table
} from 'lucide-react';


// Official agency fee tiers (per student), restored from the old
// proposal page table at Khaing's request (13 Dec 2026).
const tmmPricingTiers = [
  { students: 1, normalFeePerStudent: 300000, discountFeePerStudent: 250000, collaboratorFeePerStudent: 10000 },
  { students: 10, normalFeePerStudent: 300000, discountFeePerStudent: 220000, collaboratorFeePerStudent: 20000 },
  { students: 20, normalFeePerStudent: 300000, discountFeePerStudent: 200000, collaboratorFeePerStudent: 20000 },
  { students: 30, normalFeePerStudent: 300000, discountFeePerStudent: 180000, collaboratorFeePerStudent: 25000 },
  { students: 50, normalFeePerStudent: 300000, discountFeePerStudent: 150000, collaboratorFeePerStudent: 30000 },
];

const tlsPricingTiers = [
  { students: 1, normalFeePerStudent: 400000, discountFeePerStudent: 350000, collaboratorFeePerStudent: 20000 },
  { students: 10, normalFeePerStudent: 400000, discountFeePerStudent: 330000, collaboratorFeePerStudent: 25000 },
  { students: 20, normalFeePerStudent: 400000, discountFeePerStudent: 320000, collaboratorFeePerStudent: 25000 },
  { students: 30, normalFeePerStudent: 400000, discountFeePerStudent: 310000, collaboratorFeePerStudent: 30000 },
  { students: 50, normalFeePerStudent: 400000, discountFeePerStudent: 300000, collaboratorFeePerStudent: 40000 },
];

const formatMMK = (value: number) => `${value.toLocaleString('en-US')} ကျပ်`;

interface BenefitsTabProps {
  currentLang: Language;
}

export const BenefitsTab: React.FC<BenefitsTabProps> = ({ currentLang }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-purple-100">
        <div className="flex items-center space-x-3 text-purple-900 mb-6 pb-4 border-b border-purple-100">
          <div className="p-3 bg-purple-100 text-purple-800 rounded-2xl">
            <Handshake className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-extrabold text-xl sm:text-2xl text-slate-900">
              {currentLang === 'my' ? translations.benefits.benefitsMy : translations.benefits.benefitsEn}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {currentLang === 'my'
                ? 'အလုပ်သမားစေလွှတ်ရေး အေဂျင်စီများ၊ Overseas Employment Agencies၊ စက်ရုံ/ကုမ္ပဏီများအတွက် အထူးဒီဇိုင်းထုတ်ထားသော ဝန်ဆောင်မှုများ'
                : 'Customized solutions engineered for manpower exporters, employment agencies, and enterprise employers.'}
            </p>
          </div>
        </div>

        {/* 4 Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Perk 1 */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 rounded-3xl bg-purple-50/60 border border-purple-200/80 flex items-start space-x-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-purple-950 flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-md">
              <UserCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1.5">
                {currentLang === 'my' ? 'Job-Ready Candidates မွေးထုတ်ပေးခြင်း' : 'Job-Ready Candidates Guarantee'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentLang === 'my'
                  ? 'ဘာသာစကား အခက်အခဲကြောင့် စက်ရုံ/လုပ်ငန်းခွင်တွင် အမှားအယွင်းမရှိစေဘဲ အမိန့်နှင့် ညွှန်ကြားချက်များကို ချက်ချင်းနားလည်နိုင်သော ဝန်ထမ်းများ ဖြစ်လာခြင်း။'
                  : 'Eliminates workplace miscommunication in factories or offices. Candidates immediately understand instructions, safety protocols, and manager directives.'}
              </p>
            </div>
          </motion.div>

          {/* Perk 2 */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 rounded-3xl bg-purple-50/60 border border-purple-200/80 flex items-start space-x-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-800 text-white flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-md">
              <Layers className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1.5">
                {currentLang === 'my' ? 'Customized Corporate Batches' : 'Customized Industry Vocabulary'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentLang === 'my'
                  ? 'စက်ရုံသုံး၊ ဝန်ဆောင်မှုသုံး သို့မဟုတ် ရုံးသုံး သီးသန့် Vocabulary စကားလုံးများကို သီးသန့် Group/Batch အလိုက် သင်ကြားပေးနိုင်ခြင်း။'
                  : 'Tailored vocabulary modules customized specifically for your client industry (manufacturing, hospitality, agriculture, construction, or corporate administrative).'}
              </p>
            </div>
          </motion.div>

          {/* Perk 3 */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 rounded-3xl bg-emerald-50/60 border border-emerald-200/80 flex items-start space-x-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-md">
              <BarChart3 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1.5">
                {currentLang === 'my' ? 'Systematic Progress Reports' : 'Systematic HR Progress Reports'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentLang === 'my'
                  ? 'သင်တန်းသားများ၏ တက်ရောက်မှုစာရင်းနှင့် စာမေးပွဲ ရလဒ်များကို အေဂျင်စီ/ကုမ္ပဏီ HR သို့ စနစ်တကျ အစီရင်ခံစာ ပေးပို့ပေးခြင်း။'
                  : 'Full transparency: Attendance records, monthly test scores, and performance evaluation metrics delivered systematically to Agency HR.'}
              </p>
            </div>
          </motion.div>

          {/* Perk 4 */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="p-6 rounded-3xl bg-sky-50/60 border border-sky-200/80 flex items-start space-x-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-md">
              <Package className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg mb-1.5">
                {currentLang === 'my' ? 'အပိုဆောင်း Digital Learning Package' : 'Free Digital Flashcard Tools'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentLang === 'my'
                  ? 'စာသင်ချိန်အပြင် လေ့ကျင့်ရန် Flashcard များ၊ Quiz များကို ထပ်ဆောင်း လက်ဆောင်အနေဖြင့် ပြင်ဆင်ပေးခြင်း။'
                  : 'Includes complimentary digital flashcard decks, mobile quizzes, and review audio files for self-paced reinforcement.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Official Class Fee Structure Table from Google Sheet */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-purple-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-purple-100 gap-2">
          <div>
            <h2 className="font-extrabold text-lg sm:text-xl text-slate-900 flex items-center space-x-2">
              <Table className="w-5 h-5 text-purple-700" aria-hidden="true" />
              <span>{currentLang === 'my' ? 'တရားဝင် သင်တန်းကြေး & အေဂျင်စီခံစားခွင့် ဇယားချုပ် (၁ ဦးချင်း နှုန်းထားများ)' : 'Official Class Fee & Partner Rates Schedule (Individual Rates)'}</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {currentLang === 'my' ? 'Google Sheet ပါ အချက်အလက်များအတိုင်း TMM Class နှင့် TLS Class အတွက် ၁ ဦးချင်း ကျသင့်ငွေနှင့် ခံစားခွင့်နှုန်းထားများ' : 'Precise individual per-person rates and collaborator benefits for TMM Class and TLS Class directly matched with Google Sheet data.'}
            </p>
          </div>
          <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-extrabold px-3 py-1 rounded-xl self-start sm:self-auto">
            Individual Rate Schedule
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-purple-100 shadow-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#2e0750] text-white uppercase text-[11px] tracking-wider">
                <th className="p-4 rounded-tl-2xl font-extrabold">သင်တန်းအမည် / ပုံစံ</th>
                <th className="p-4 font-extrabold">အုပ်စု / ဦးရေ သတ်မှတ်ချက်</th>
                <th className="p-4 font-extrabold">ပုံမှန်နှုန်းထား (၁ ဦးလျှင်)</th>
                <th className="p-4 font-extrabold text-amber-300">Discount ကြေး (၁ ဦးလျှင်)</th>
                <th className="p-4 font-extrabold text-emerald-300 bg-emerald-950/60 border-x border-emerald-800/40">
                  <div className="flex items-center space-x-1">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span>အေဂျင်စီ ခံစားခွင့် (၁ ဦးလျှင်)</span>
                  </div>
                </th>
                <th className="p-4 rounded-tr-2xl font-extrabold text-emerald-400">သက်သာခွင့် (၁ ဦးလျှင်)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100 font-medium text-slate-700">
              {/* TMM Rows */}
              {tmmPricingTiers.map((tier, idx) => {
                const singleNormal = tier.normalFeePerStudent;
                const singleDiscount = tier.discountFeePerStudent;
                const singleCollab = tier.collaboratorFeePerStudent;
                const singleSavings = singleNormal - singleDiscount;

                const tierLabelMy = tier.students === 1 
                  ? '၁ ဦးချင်း (Individual)' 
                  : `${tier.students} ဦးနှင့်အထက် (${tier.students}+ Pax Tier)`;

                const tierLabelEn = tier.students === 1 
                  ? '1 Student (Individual)' 
                  : `${tier.students}+ Students Tier`;

                return (
                  <tr 
                    key={`tmm-${tier.students}`}
                    className={`hover:bg-purple-50 transition-colors ${idx === tmmPricingTiers.length - 1 ? 'border-b-2 border-purple-200' : ''}`}
                  >
                    {idx === 0 && (
                      <td className="p-4 font-black text-purple-950 align-top" rowSpan={5}>
                        <div className="text-sm sm:text-base font-black text-purple-950">1. TMM Class</div>
                        <div className="text-xs text-purple-800 font-bold mt-0.5">Zoom Face to Face</div>
                        <div className="text-[11px] text-slate-500 font-normal">Duration: 30 hrs (၂ လ)</div>
                        <div className="mt-2 inline-block text-[10px] bg-amber-400 text-purple-950 font-black px-2 py-0.5 rounded">Speaking Specialist</div>
                      </td>
                    )}
                    <td className="p-4 font-bold text-slate-900">
                      {currentLang === 'my' ? tierLabelMy : tierLabelEn}
                    </td>
                    <td className="p-4 text-slate-500 font-semibold">
                      <span className="line-through">{formatMMK(singleNormal)}</span>
                    </td>
                    <td className="p-4 font-black text-purple-950 bg-amber-50/70">
                      <span className="text-amber-800 font-black text-sm">{formatMMK(singleDiscount)}</span>
                    </td>
                    <td className="p-4 font-black text-emerald-800 bg-emerald-50/80 border-x border-emerald-200/50">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-100/90 text-emerald-800 border border-emerald-300 shadow-xs">
                        +{formatMMK(singleCollab)}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-emerald-600">
                      <span>{formatMMK(singleSavings)}</span>
                    </td>
                  </tr>
                );
              })}

              {/* TLS Rows */}
              {tlsPricingTiers.map((tier, idx) => {
                const singleNormal = tier.normalFeePerStudent;
                const singleDiscount = tier.discountFeePerStudent;
                const singleCollab = tier.collaboratorFeePerStudent;
                const singleSavings = singleNormal - singleDiscount;

                const tierLabelMy = tier.students === 1 
                  ? '၁ ဦးချင်း (Individual)' 
                  : `${tier.students} ဦးနှင့်အထက် (${tier.students}+ Pax Tier)`;

                const tierLabelEn = tier.students === 1 
                  ? '1 Student (Individual)' 
                  : `${tier.students}+ Students Tier`;

                return (
                  <tr 
                    key={`tls-${tier.students}`}
                    className={`hover:bg-purple-50 transition-colors ${idx === tlsPricingTiers.length - 1 ? 'border-b-2 border-purple-200' : ''}`}
                  >
                    {idx === 0 && (
                      <td className="p-4 font-black text-purple-950 align-top" rowSpan={5}>
                        <div className="text-sm sm:text-base font-black text-purple-950">2. TLS Class (TSL)</div>
                        <div className="text-xs text-purple-800 font-bold mt-0.5">Zoom Face to Face</div>
                        <div className="text-[11px] text-slate-500 font-normal">Duration: 50 hrs (၄ လ)</div>
                        <div className="mt-2 inline-block text-[10px] bg-purple-900 text-white font-black px-2 py-0.5 rounded">4 Skills Standard</div>
                      </td>
                    )}
                    <td className="p-4 font-bold text-slate-900">
                      {currentLang === 'my' ? tierLabelMy : tierLabelEn}
                    </td>
                    <td className="p-4 text-slate-500 font-semibold">
                      <span className="line-through">{formatMMK(singleNormal)}</span>
                    </td>
                    <td className="p-4 font-black text-purple-950 bg-amber-50/70">
                      <span className="text-amber-800 font-black text-sm">{formatMMK(singleDiscount)}</span>
                    </td>
                    <td className="p-4 font-black text-emerald-800 bg-emerald-50/80 border-x border-emerald-200/50">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-100/90 text-emerald-800 border border-emerald-300 shadow-xs">
                        +{formatMMK(singleCollab)}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-emerald-600">
                      <span>{formatMMK(singleSavings)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-4 space-y-2 bg-purple-50/80 p-4 sm:p-5 rounded-2xl border border-purple-100 text-xs text-slate-700">
          <p className="font-bold text-purple-950 flex items-start space-x-2">
            <span className="bg-amber-400 text-purple-950 text-[10px] font-black px-2 py-0.5 rounded-md flex-shrink-0 mt-0.5">မှတ်ချက် (၁)</span>
            <span>တစ်ဦးစျေးနှုန်းသည် ထိုင်းစာမှ ဖွင့်သော section တန်းတွင်သာ တက်ရောက်ရမည်။ တစ်ဦးချင်း Special class (one on one) မဟုတ်ပါ။</span>
          </p>
          <p className="text-slate-600 flex items-start space-x-2 text-[11px] pt-1 border-t border-purple-100/80">
            <span className="bg-purple-200 text-purple-900 text-[10px] font-bold px-2 py-0.5 rounded-md flex-shrink-0 mt-0.5">မှတ်ချက် (၂)</span>
            <span>Zoom Face to Face အတန်းများအတွက် အထက်ပါအတိုင်းဖြစ်ပြီး အပြင်တန်း အုပ်စုဖွဲ့ သင်ကြားလိုပါက အသွား/အပြန် ခရီးစရိတ် ထပ်ပေါင်းပါမည်။</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};
