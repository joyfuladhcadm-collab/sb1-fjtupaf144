import { useEffect, useState } from 'react';
import { Info, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { supabase, type SiteContent } from '../lib/supabase';

export function CBAS() {
  const { language } = useLanguage();
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    async function fetchContent() {
      const { data } = await supabase
        .from('site_content')
        .select('*')
        .eq('section_key', 'cbas_info')
        .maybeSingle();

      if (data) {
        setContent(data);
      }
    }

    fetchContent();
  }, []);

  const cbasText = content
    ? language === 'en'
      ? content.content_en
      : content.content_zh
    : '';

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-3 bg-blue-100 rounded-full">
              <Info className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            {language === 'en' ? 'What is CBAS?' : '什么是社区基础成人服务（CBAS）？'}
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {cbasText}
          </p>

          <div className="flex justify-center">
            <a
              href="https://www.aging.ca.gov/Programs_and_Services/Community-Based_Adult_Services/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>
                {language === 'en' ? 'Learn More at California Department of Aging' : '了解更多信息'}
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
