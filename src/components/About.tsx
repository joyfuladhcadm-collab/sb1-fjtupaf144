import { useEffect, useState } from 'react';
import { Building2, Users, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { supabase, type SiteContent } from '../lib/supabase';

export function About() {
  const { language } = useLanguage();
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    async function fetchContent() {
      const { data } = await supabase
        .from('site_content')
        .select('*')
        .eq('section_key', 'about_us')
        .maybeSingle();

      if (data) {
        setContent(data);
      }
    }

    fetchContent();
  }, []);

  const aboutText = content
    ? language === 'en'
      ? content.content_en
      : content.content_zh
    : '';

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'About Us' : '关于我们'}
          </h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 transform hover:scale-105 transition-all duration-200">
            <div className="flex justify-center mb-4">
              <Building2 className="w-12 h-12 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {language === 'en' ? '20+ Years' : '20+ 年'}
            </h3>
            <p className="text-gray-600">
              {language === 'en' ? 'Serving the Community' : '服务社区'}
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 transform hover:scale-105 transition-all duration-200">
            <div className="flex justify-center mb-4">
              <Users className="w-12 h-12 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {language === 'en' ? '1,000+' : '1,000+'}
            </h3>
            <p className="text-gray-600">
              {language === 'en' ? 'Participants Served' : '服务参与者'}
            </p>
          </div>

          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 transform hover:scale-105 transition-all duration-200">
            <div className="flex justify-center mb-4">
              <Globe className="w-12 h-12 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {language === 'en' ? '5 Languages' : '5 种语言'}
            </h3>
            <p className="text-gray-600">
              {language === 'en' ? 'Multilingual Staff' : '多语言员工'}
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            {aboutText}
          </p>
        </div>
      </div>
    </section>
  );
}
