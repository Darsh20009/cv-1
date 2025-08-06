import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Eye, FileText, Star, Code, Briefcase, GraduationCap, Mail, Phone, MapPin, Sparkles, Trophy } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function ResumeSection() {
  const { t, currentLanguage } = useLanguage();

  const handleViewResume = () => {
    const resumeUrls = {
      ar: '/hamad-resume-creative.html',
      en: '/hamad-resume-en.html',
      hi: '/hamad-resume-hi.html',
      fr: '/hamad-resume-fr.html'
    };
    window.open(resumeUrls[currentLanguage] || '/hamad-resume-creative.html', '_blank');
  };

  const handleDownloadResume = () => {
    const resumeUrls = {
      ar: '/hamad-resume-creative.html',
      en: '/hamad-resume-en.html',
      hi: '/hamad-resume-hi.html',
      fr: '/hamad-resume-fr.html'
    };
    const resumeNames = {
      ar: 'hamad-majed-resume-arabic.html',
      en: 'hamad-majed-resume-english.html',
      hi: 'hamad-majed-resume-hindi.html',
      fr: 'hamad-majed-resume-french.html'
    };
    const link = document.createElement('a');
    link.href = resumeUrls[currentLanguage] || '/hamad-resume-creative.html';
    link.download = resumeNames[currentLanguage] || 'hamad-majed-resume.html';
    link.click();
  };

  return (
    <section id="resume" className="py-20 bg-gradient-to-br from-emerald-50 to-green-100 dark:from-gray-900 dark:to-emerald-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg mb-6">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="gradient-text">{t("resume_title")}</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t("resume_description")}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Resume Preview Card */}
          <Card className="overflow-hidden shadow-2xl bg-white dark:bg-gray-800 border-0 relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-green-600"></div>
            <div className="bg-gradient-to-r from-emerald-600 to-green-600 p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-28 h-28 bg-white/20 rounded-2xl flex items-center justify-center text-4xl backdrop-blur-sm border border-white/30">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-2">{t("resume_name")}</h3>
                  <p className="text-xl opacity-90">{t("resume_position")}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 text-sm">
                    <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg backdrop-blur-sm">
                      <Mail size={16} />
                      <span>mjmjh1121@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg backdrop-blur-sm">
                      <Phone size={16} />
                      <span>+966597290951</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg backdrop-blur-sm">
                      <MapPin size={16} />
                      <span>{t("location")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <CardContent className="p-8">
              {/* Quick Overview */}
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <Briefcase className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">{t("experience_label")}</h4>
                  <p className="text-gray-600 dark:text-gray-300">{t("experience_years")}</p>
                </div>
                <div className="text-center p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                  <Star className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">التقييم</h4>
                  <p className="text-gray-600 dark:text-gray-300">5/5 ⭐</p>
                </div>
                <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                  <Trophy className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">النجاح</h4>
                  <p className="text-gray-600 dark:text-gray-300">100%</p>
                </div>
                <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
                  <GraduationCap className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                  <h4 className="font-bold text-lg mb-2">التعليم</h4>
                  <p className="text-gray-600 dark:text-gray-300">مرتبة الشرف</p>
                </div>
              </div>

              {/* Key Skills */}
              <div className="mb-8">
                <h4 className="text-xl font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-emerald-600" />
                  {t("skills_title")}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {[
                    'مهارات التواصل الفعال', 'خدمة العملاء المتميزة', 'تحقيق أهداف المبيعات', 'بناء علاقات العملاء',
                    'التفاوض المتقدم', 'عرض المنتجات', 'تحليل السوق', 'الإخلاص والنزاهة'
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 text-emerald-800 dark:text-emerald-300 rounded-full text-sm font-semibold border border-emerald-200 dark:border-emerald-700 hover:scale-105 transition-transform"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleViewResume}
                  size="lg"
                  className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all group"
                >
                  <Eye className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
                  {t("resume_view")}
                </Button>
                <Button
                  onClick={handleDownloadResume}
                  size="lg"
                  variant="outline"
                  className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-400 dark:text-emerald-400 px-8 py-4 rounded-xl hover:shadow-lg transition-all group"
                >
                  <Download className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
                  {t("resume_download")}
                </Button>
              </div>

              {/* Additional Info */}
              <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                <h4 className="font-bold text-lg mb-3 text-gray-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  {t("resume_summary_title")}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  {t("resume_summary")}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}