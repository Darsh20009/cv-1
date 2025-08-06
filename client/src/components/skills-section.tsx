import { useLanguage } from "@/hooks/use-language";
import { Phone, Users, Target, Handshake, TrendingUp, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function SkillsSection() {
  const { t } = useLanguage();

  const skillCategories = [
    {
      title: t("frontend_title"),
      icon: Phone,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "مهارات التواصل الفعال", level: "Expert", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" },
        { name: "مهارات خدمة العملاء", level: "Expert", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" },
        { name: "القدرة على الإقناع", level: "Advanced", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
        { name: "تحليل المنافسة", level: "Advanced", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
      ],
    },
    {
      title: t("backend_title"),
      icon: Users,
      color: "from-emerald-500 to-teal-500",
      skills: [
        { name: "الالتزام بالمواعيد", level: "Expert", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" },
        { name: "الابتكار والإبداع", level: "Advanced", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
        { name: "الإخلاص والنزاهة", level: "Expert", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" },
        { name: "العمل الجماعي", level: "Advanced", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
      ],
    },
    {
      title: t("cloud_title"),
      icon: Target,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "تحقيق أهداف المبيعات", level: "Expert", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" },
        { name: "إدارة الوقت", level: "Expert", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" },
        { name: "التخطيط الاستراتيجي", level: "Advanced", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
        { name: "الثقة بالنفس", level: "Expert", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{t("skills_title")}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("skills_subtitle")}
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="bg-card p-8 rounded-xl border shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <category.icon className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between">
                    <span className="font-medium">{skill.name}</span>
                    <Badge variant="secondary" className={skill.color}>
                      {skill.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
