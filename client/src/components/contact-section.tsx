import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, ExternalLink, Eye, Download } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Mock isSubmitting and data for the sake of the provided changes,
  // as they were not present in the original code but were in the changes.
  const [isSubmitting, setIsSubmitting] = useState(false);
  const data = { subject: formData.subject }; // Simulating data object used in changes

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create WhatsApp message
    const whatsappMessage = `*New Contact Message*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Subject:* ${formData.subject}\n\n*Message:*\n${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/966597290951?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Show success message
    toast({
      title: "Success!",
      description: t("form_success"),
    });

    // Clear form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t("email_label"),
      value: "mjmjh1121@gmail.com",
      href: "mailto:mjmjh1121@gmail.com",
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      icon: FaWhatsapp,
      label: t("whatsapp_label"),
      value: "+966597290951",
      href: "https://wa.me/966597290951",
      color: "text-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      icon: MapPin,
      label: t("location_label"),
      value: t("location"),
      href: "#",
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
  ];



  return (
    <section id="contact" className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{t("contact_title")}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-4">
            {t("contact_subtitle")}
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("contact_description")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center space-x-4 p-6 bg-card rounded-xl border hover:shadow-md transition-all duration-300 hover:-translate-y-1 group"
                  target={info.href.startsWith('http') ? '_blank' : '_self'}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : ''}
                >
                  <div className={`w-12 h-12 ${info.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <info.icon className={`w-5 h-5 ${info.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <p className="font-semibold group-hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </div>
                  {info.href !== '#' && (
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  )}
                </a>
              ))}
            </div>

              {/* Resume Download Section */}
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {t("resume_download_title")}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {t("resume_download_description")}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                      onClick={() => {
                        const resumeUrls = {
                          ar: '/hamad-resume-creative.html',
                          en: '/hamad-resume-en.html',
                          hi: '/hamad-resume-hi.html',
                          fr: '/hamad-resume-fr.html'
                        };
                        window.open(resumeUrls[language] || '/hamad-resume-creative.html', '_blank');
                      }}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all group"
                    >
                      <Eye className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'} group-hover:scale-110 transition-transform`} />
                      {t("view_resume")}
                    </Button>
                    <Button
                      onClick={() => {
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
                        link.href = resumeUrls[language] || '/hamad-resume-creative.html';
                        link.download = resumeNames[language] || 'hamad-majed-resume.html';
                        link.click();
                      }}
                      variant="outline"
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 px-6 py-2 rounded-lg hover:shadow-lg transition-all group"
                    >
                      <Download className={`w-4 h-4 ${language === 'ar' ? 'ml-2' : 'mr-2'} group-hover:scale-110 transition-transform`} />
                      {t("download_resume")}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

          {/* Contact Form */}
          <div className="bg-card p-8 rounded-xl border shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    {t("form_name")}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    {t("form_email")}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  {t("form_subject")}
                </label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  {t("form_message")}
                </label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project or idea..."
                  className="resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? t("loading") : t("form_send")}
              </Button>

              <a
                href={`https://wa.me/966597290951?text=${encodeURIComponent(
                  `${language === 'ar' ? 'مرحباً، أريد التواصل معك بخصوص: ' : language === 'hi' ? 'नमस्ते, मैं आपसे संपर्क करना चाहता हूँ विषय: ' : language === 'fr' ? 'Bonjour, je souhaite vous contacter concernant: ' : 'Hello, I want to contact you about: '}${data.subject || (language === 'ar' ? 'فرصة عمل' : language === 'hi' ? 'नौकरी का अवसर' : language === 'fr' ? 'opportunité d\'emploi' : 'job opportunity')}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button
                  type="button"
                  variant="outline"
                  className="w-full border-2 border-green-500 text-green-600 hover:bg-green-50 dark:border-green-400 dark:text-green-400 dark:hover:bg-green-950/20"
                >
                  <FaWhatsapp className={`w-5 h-5 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                  {t("form_whatsapp")}
                </Button>
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}