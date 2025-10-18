import { useEffect, useState } from 'react';
import { Heart, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { supabase, type SiteContent } from '../lib/supabase';

export function CTA() {
  const { language } = useLanguage();
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    async function fetchContent() {
      const { data } = await supabase
        .from('site_content')
        .select('*')
        .eq('section_key', 'cta')
        .maybeSingle();

      if (data) {
        setContent(data);
      }
    }

    fetchContent();
  }, []);

  const ctaText = content
    ? language === 'en'
      ? content.content_en
      : content.content_zh
    : '';

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white rounded-full">
            <Heart className="w-12 h-12 text-emerald-600" />
          </div>
        </div>

        <h2 className="text-4xl font-bold text-white mb-6">
          {language === 'en' ? 'Join Us Today!' : '今天加入我们！'}
        </h2>

        <p className="text-xl text-white/95 mb-8 leading-relaxed">{ctaText}</p>

        <a
          href="tel:626-333-2222"
          className="inline-flex items-center space-x-3 px-8 py-4 bg-white text-emerald-600 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 shadow-xl"
        >
          <Phone className="w-6 h-6" />
          <span>{language === 'en' ? 'Call Us: 626-333-2222' : '致电：626-333-2222'}</span>
        </a>
      </div>
    </section>
  );
}
