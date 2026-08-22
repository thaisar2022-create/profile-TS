import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Language, ProposalCalculation } from '../types';
import { translations } from '../data/translations';
import { calculateCourseFees, tmmPricingTiers, tlsPricingTiers } from '../data/courses';
import { 
  Calculator, 
  ShieldCheck, 
  Gift, 
  Printer, 
  CheckCircle2, 
  Table, 
  Sparkles, 
  Check,
  Users,
  Coins
} from 'lucide-react';

interface ProposalTabProps {
  currentLang: Language;
  onOpenPrintModalWithData: (data: ProposalCalculation) => void;
}

export const ProposalTab: React.FC<ProposalTabProps> = ({ 
  currentLang, 
  onOpenPrintModalWithData 
}) => {
  const [qty, setQty] = useState<number>(10);
  const [courseId, setCourseId] = useState<'tmm' | 'tls' | 'one_on_one' | 'agency_collab'>('tmm');
  const [mode, setMode] = useState<'zoom' | 'campus'>('zoom');

  // Rules compliance checklist state
  const [rule1Checked, setRule1Checked] = useState(true);
  const [rule2Checked, setRule2Checked] = useState(true);
  const [rule3Checked, setRule3Checked] = useState(true);

  // Price Calculation Logic based on official Thaisar rate sheet
  const calculation = calculateCourseFees(courseId, qty, mode);
  const { standardFee, specialFee, savings, perStudentNormal = 0, perStudentDiscount = 0, collaboratorFeePerStudent = 0, totalCollaboratorFee = 0 } = calculation;

  const formatMMK = (num: number) => {
    return num.toLocaleString('en-US') + '/- ကျပ်';
  };

  const handleExport = () => {
    onOpenPrintModalWithData(calculation);
  };

  const presetQtys = [1, 10, 20, 30, 50];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Fee Calculator Block */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-purple-100">
        <div className="flex items-center space-x-3 text-purple-900 mb-6 pb-4 border-b border-purple-100">
          <div className="p-3 bg-purple-100 text-purple-800 rounded-2xl">
            <Calculator className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-extrabold text-xl sm:text-2xl text-slate-900">
              {currentLang === 'my' ? translations.proposal.calcTitleMy : translations.proposal.calcTitleEn}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {currentLang === 'my' ? 'တရားဝင် Google Sheet နှုန်းထားများအတိုင်း တိကျစွာ တွက်ချက်ထားသော B2B အေဂျင်စီ သင်တန်းကြေး စနစ်' : 'Official B2B Agency rate calculator grounded in official Thaisar pricing schedule.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6 bg-purple-50/60 p-6 rounded-3xl border border-purple-100">
            {/* 1. Quantity Slider & Quick Preset Buttons */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="student-qty-slider" className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <Users className="w-4 h-4 text-purple-700" />
                  <span>{currentLang === 'my' ? translations.proposal.qtyLabelMy : translations.proposal.qtyLabelEn}</span>
                </label>
                <span className="text-xs font-black text-purple-950 bg-amber-400 px-3 py-1 rounded-full shadow-sm border border-amber-500">
                  {qty} {currentLang === 'my' ? 'ဦး / Candidates' : 'Candidates'}
                </span>
              </div>

              {/* Quick Preset Buttons */}
              <div className="grid grid-cols-5 gap-1.5 mb-3">
                {presetQtys.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQty(preset)}
                    className={`py-1.5 px-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
                      qty === preset 
                        ? 'bg-[#2e0750] text-amber-300 border-amber-400 shadow-sm scale-105' 
                        : 'bg-white text-slate-700 border-purple-200 hover:bg-purple-100 hover:border-purple-300'
                    }`}
                  >
                    {preset} {currentLang === 'my' ? 'ဦး' : 'pax'}
                  </button>
                ))}
              </div>

              <input
                id="student-qty-slider"
                type="range"
                min="1"
                max="50"
                step="1"
                value={qty}
                aria-label={currentLang === 'my' ? 'ကျောင်းသား ဦးရေ ရွေးချယ်ရန်' : 'Select Candidate Count'}
                aria-valuemin={1}
                aria-valuemax={50}
                aria-valuenow={qty}
                aria-valuetext={`${qty} Candidates`}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full h-2.5 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-700"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-500 mt-1.5">
                <span>1 Candidate</span>
                <span>10 Candidates</span>
                <span>20 Candidates</span>
                <span>30 Candidates</span>
                <span>50 Candidates</span>
              </div>
            </div>

            {/* 2. Course Program Select */}
            <div>
              <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-2">
                {currentLang === 'my' ? translations.proposal.courseLabelMy : translations.proposal.courseLabelEn}
              </label>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value as 'tmm' | 'tls' | 'one_on_one' | 'agency_collab')}
                className="w-full bg-white border-2 border-purple-200 rounded-2xl p-3 text-xs sm:text-sm font-extrabold text-slate-900 focus:outline-none focus:border-purple-700 shadow-sm"
              >
                <option value="tmm">{currentLang === 'my' ? '1. TMM Class - စကားပြောသီးသန့် (Zoom - ၃၀ နာရီ)' : '1. TMM Class - Speaking Specialist (Zoom - 30 hrs)'}</option>
                <option value="tls">{currentLang === 'my' ? '2. TLS Class - 4 Skills + Grammar Standard (Zoom - ၅၀ နာရီ)' : '2. TLS Class - 4 Skills + Grammar (Zoom - 50 hrs)'}</option>
                <option value="one_on_one">{currentLang === 'my' ? '3. One on One Special Class (၁ ချင်းစီ သီးသန့် အထူးတန်း)' : '3. One on One Special Class (VIP Coaching)'}</option>
                <option value="agency_collab">{currentLang === 'my' ? '4. Special Collaboration Class with Agency (အေဂျင်စီ သီးသန့်)' : '4. Special Collaboration Class with Agency'}</option>
              </select>
            </div>

            {/* 3. Delivery Format */}
            <div>
              <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-2">
                {currentLang === 'my' ? translations.proposal.modeLabelMy : translations.proposal.modeLabelEn}
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as 'zoom' | 'campus')}
                className="w-full bg-white border-2 border-purple-200 rounded-2xl p-3 text-xs sm:text-sm font-extrabold text-slate-900 focus:outline-none focus:border-purple-700 shadow-sm"
              >
                <option value="zoom">Zoom Live Face to Face (တိုက်ရိုက် အပြန်အလှန်)</option>
                <option value="campus">On-Campus / အပြင်တန်း အုပ်စုဖွဲ့</option>
              </select>
              
              <div className={`mt-2 p-3 rounded-2xl text-xs transition-colors ${
                mode === 'campus' ? 'bg-amber-100 text-amber-900 border border-amber-300 font-medium' : 'text-slate-500 italic'
              }`}>
                {currentLang === 'my' ? translations.proposal.travelNoteMy : translations.proposal.travelNoteEn}
              </div>
            </div>

            {/* Print Export Button */}
            <button
              onClick={handleExport}
              className="w-full bg-[#2e0750] hover:bg-[#3b0764] text-amber-400 font-extrabold py-3.5 rounded-2xl text-xs sm:text-sm shadow-xl flex items-center justify-center space-x-2 transition-all cursor-pointer active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>{currentLang === 'my' ? translations.proposal.exportBtnMy : translations.proposal.exportBtnEn}</span>
            </button>
          </div>

          {/* Live Quote Summary Card */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#1e0338] via-[#2e0750] to-[#3b0764] text-white p-6 sm:p-8 rounded-3xl border border-purple-800 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-purple-800">
                <div>
                  <span className="text-[10px] sm:text-xs text-amber-400 font-black uppercase tracking-widest flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{currentLang === 'my' ? translations.proposal.summaryTitleMy : translations.proposal.summaryTitleEn}</span>
                  </span>
                  <h4 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                    {courseId === 'tmm' && 'TMM Speaking Specialist Package (30 hrs)'}
                    {courseId === 'tls' && 'TLS 4-Skills Standard Package (50 hrs)'}
                    {courseId === 'one_on_one' && '1-on-1 VIP Coaching Special Package'}
                    {courseId === 'agency_collab' && 'Special Agency Collaboration Exclusive Batch'}
                  </h4>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  Special Agency Offer
                </span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-purple-100">
                <li className="flex justify-between py-1.5 border-b border-purple-800/80">
                  <span className="text-purple-300">{currentLang === 'my' ? translations.proposal.targetQtyMy : translations.proposal.targetQtyEn}</span>
                  <span className="font-extrabold text-white">{qty} {currentLang === 'my' ? 'ဦး (Candidates)' : 'Candidates'}</span>
                </li>

                <li className="flex justify-between py-1.5 border-b border-purple-800/80">
                  <span className="text-purple-300">{currentLang === 'my' ? translations.proposal.selectedCourseMy : translations.proposal.selectedCourseEn}</span>
                  <span className="font-extrabold text-amber-300">
                    {courseId === 'tmm' && 'TMM Class (Zoom - ၃၀ နာရီ)'}
                    {courseId === 'tls' && 'TLS Class (Zoom - ၅၀ နာရီ)'}
                    {courseId === 'one_on_one' && (currentLang === 'my' ? 'One on One Special Class (၁ ချင်းစီ သီးသန့်)' : 'One on One Special Class (Private)')}
                    {courseId === 'agency_collab' && (currentLang === 'my' ? 'Special Collaboration Class with Agency (အေဂျင်စီ သီးသန့်)' : 'Special Collaboration Class with Agency')}
                  </span>
                </li>

                <li className="flex justify-between py-2 border-b border-purple-800/80 items-center bg-purple-950/60 px-3 rounded-xl">
                  <span className="text-purple-300 font-semibold">{currentLang === 'my' ? '၁ ဦးလျှင် ပုံမှန်ကြေး / လျှော့ဈေးကြေး' : 'Rate per 1 Student (Normal / Discount)'}</span>
                  <span className="font-bold">
                    <span className="text-slate-400 line-through mr-2.5 text-xs">{formatMMK(perStudentNormal)}</span>
                    <span className="text-amber-300 font-black text-base">{formatMMK(perStudentDiscount)}</span>
                  </span>
                </li>

                {/* Collaborator / Partner Benefit */}
                {totalCollaboratorFee > 0 && (
                  <li className="flex justify-between py-2 bg-emerald-950/60 px-4 rounded-2xl border border-emerald-500/40 text-xs sm:text-sm">
                    <div className="flex items-center space-x-2 text-emerald-300 font-bold">
                      <Coins className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{currentLang === 'my' ? 'အေဂျင်စီ/ပူးပေါင်းသူ ခံစားခွင့် (Collaborator Share)' : 'Collaborator / Agency Partner Benefit'}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-black text-emerald-300 text-sm sm:text-base block">
                        +{formatMMK(totalCollaboratorFee)}
                      </span>
                      <span className="text-[10px] text-emerald-400/80">
                        (၁ ဦးလျှင် {formatMMK(collaboratorFeePerStudent)})
                      </span>
                    </div>
                  </li>
                )}



                {/* Section Class Remark Note */}
                <li className="pt-2 border-t border-purple-800/80">
                  <div className="bg-purple-950/90 border border-amber-400/50 rounded-xl p-3 text-[11px] text-amber-200 leading-relaxed">
                    <span className="font-black text-amber-300">မှတ်ချက်။ ။ </span>
                    {currentLang === 'my' 
                      ? 'တစ်ဦးစျေးနှုန်းသည် ထိုင်းစာမှ ဖွင့်သော section တန်းတွင်သာ တက်ရောက်ရမည်။ တစ်ဦးချင်း Special class (one on one) မဟုတ်ပါ။'
                      : 'Per-student rate applies to enrolling in scheduled Thaisar class sections, not 1-on-1 private classes.'}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 100% Money-Back Guarantee & 3 Rules Policy Box */}
      <div className="bg-gradient-to-r from-[#2e0750] via-[#3b0764] to-[#2e0750] text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-amber-400">
        <div className="flex items-center space-x-3 text-amber-400 mb-6 pb-4 border-b border-purple-800">
          <div className="p-3 bg-amber-400/20 text-amber-400 rounded-2xl border border-amber-400/30">
            <ShieldCheck className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-black text-xl sm:text-2xl text-amber-400">
              {currentLang === 'my' ? translations.proposal.guaranteeTitleMy : translations.proposal.guaranteeTitleEn}
            </h2>
            <p className="text-xs text-purple-200">
              {currentLang === 'my' ? translations.proposal.guaranteeSubtitleMy : translations.proposal.guaranteeSubtitleEn}
            </p>
          </div>
        </div>

        <div className="bg-[#1e0338]/90 p-5 rounded-2xl border border-amber-400/40 mb-6 shadow-inner">
          <p className="text-sm sm:text-base font-bold text-amber-200 leading-relaxed">
            “{currentLang === 'my' ? translations.proposal.guaranteeTextMy : translations.proposal.guaranteeTextEn}”
          </p>
        </div>

        <div>
          <h3 className="font-extrabold text-xs sm:text-sm text-amber-300 uppercase tracking-wider mb-4 flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>အာမခံချက်အတွက် လိုက်နာရမည့် စည်းကမ်း (၃) ချက် (Click to Verify Compliance)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Rule 1 */}
            <button 
              type="button"
              role="checkbox"
              aria-checked={rule1Checked}
              onClick={() => setRule1Checked(!rule1Checked)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                rule1Checked ? 'bg-[#1e0338] border-amber-400 ring-1 ring-amber-400/30' : 'bg-purple-950/40 border-purple-800 opacity-60'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs flex-shrink-0 ${
                rule1Checked ? 'bg-amber-400 text-purple-950' : 'bg-purple-800 text-purple-300'
              }`}>
                {rule1Checked ? <Check className="w-4 h-4" aria-hidden="true" /> : '၁'}
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white mb-1">
                  {currentLang === 'my' ? translations.proposal.rule1TitleMy : translations.proposal.rule1TitleEn}
                </h4>
                <p className="text-[11px] text-purple-200 leading-normal">
                  {currentLang === 'my' ? translations.proposal.rule1DescMy : translations.proposal.rule1DescEn}
                </p>
              </div>
            </button>

            {/* Rule 2 */}
            <button 
              type="button"
              role="checkbox"
              aria-checked={rule2Checked}
              onClick={() => setRule2Checked(!rule2Checked)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                rule2Checked ? 'bg-[#1e0338] border-amber-400 ring-1 ring-amber-400/30' : 'bg-purple-950/40 border-purple-800 opacity-60'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs flex-shrink-0 ${
                rule2Checked ? 'bg-amber-400 text-purple-950' : 'bg-purple-800 text-purple-300'
              }`}>
                {rule2Checked ? <Check className="w-4 h-4" aria-hidden="true" /> : '၂'}
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white mb-1">
                  {currentLang === 'my' ? translations.proposal.rule2TitleMy : translations.proposal.rule2TitleEn}
                </h4>
                <p className="text-[11px] text-purple-200 leading-normal">
                  {currentLang === 'my' ? translations.proposal.rule2DescMy : translations.proposal.rule2DescEn}
                </p>
              </div>
            </button>

            {/* Rule 3 */}
            <button 
              type="button"
              role="checkbox"
              aria-checked={rule3Checked}
              onClick={() => setRule3Checked(!rule3Checked)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start space-x-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                rule3Checked ? 'bg-[#1e0338] border-amber-400 ring-1 ring-amber-400/30' : 'bg-purple-950/40 border-purple-800 opacity-60'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs flex-shrink-0 ${
                rule3Checked ? 'bg-amber-400 text-purple-950' : 'bg-purple-800 text-purple-300'
              }`}>
                {rule3Checked ? <Check className="w-4 h-4" aria-hidden="true" /> : '၃'}
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-white mb-1">
                  {currentLang === 'my' ? translations.proposal.rule3TitleMy : translations.proposal.rule3TitleEn}
                </h4>
                <p className="text-[11px] text-purple-200 leading-normal">
                  {currentLang === 'my' ? translations.proposal.rule3DescMy : translations.proposal.rule3DescEn}
                </p>
              </div>
            </button>
          </div>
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
                const isSelected = courseId === 'tmm' && (
                  (tier.students === 50 && qty >= 50) ||
                  (tier.students === 30 && qty >= 30 && qty < 50) ||
                  (tier.students === 20 && qty >= 20 && qty < 30) ||
                  (tier.students === 10 && qty >= 10 && qty < 20) ||
                  (tier.students === 1 && qty < 10)
                );

                const tierLabelMy = tier.students === 1 
                  ? '၁ ဦးချင်း (Individual)' 
                  : `${tier.students} ဦးနှင့်အထက် (${tier.students}+ Pax Tier)`;

                const tierLabelEn = tier.students === 1 
                  ? '1 Student (Individual)' 
                  : `${tier.students}+ Students Tier`;

                return (
                  <tr 
                    key={`tmm-${tier.students}`}
                    className={`hover:bg-purple-50 transition-colors ${isSelected ? 'bg-amber-100/70 font-bold border-l-4 border-l-amber-500' : ''} ${idx === tmmPricingTiers.length - 1 ? 'border-b-2 border-purple-200' : ''}`}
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
                const isSelected = courseId === 'tls' && (
                  (tier.students === 50 && qty >= 50) ||
                  (tier.students === 30 && qty >= 30 && qty < 50) ||
                  (tier.students === 20 && qty >= 20 && qty < 30) ||
                  (tier.students === 10 && qty >= 10 && qty < 20) ||
                  (tier.students === 1 && qty < 10)
                );

                const tierLabelMy = tier.students === 1 
                  ? '၁ ဦးချင်း (Individual)' 
                  : `${tier.students} ဦးနှင့်အထက် (${tier.students}+ Pax Tier)`;

                const tierLabelEn = tier.students === 1 
                  ? '1 Student (Individual)' 
                  : `${tier.students}+ Students Tier`;

                return (
                  <tr 
                    key={`tls-${tier.students}`}
                    className={`hover:bg-purple-50 transition-colors ${isSelected ? 'bg-amber-100/70 font-bold border-l-4 border-l-amber-500' : ''} ${idx === tlsPricingTiers.length - 1 ? 'border-b-2 border-purple-200' : ''}`}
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


