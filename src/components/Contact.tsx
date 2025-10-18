import { useEffect, useState } from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { supabase, type SiteContent } from '../lib/supabase';

export function Contact() {
  const { language } = useLanguage();
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    async function fetchContent() {
      const { data } = await supabase
        .from('site_content')
        .select('*')
        .eq('section_key', 'contact_info')
        .maybeSingle();

      if (data) {
        setContent(data);
      }
    }

    fetchContent();
  }, []);

  const address = content
    ? language === 'en'
      ? content.content_en
      : content.content_zh
    : '';

  const phone = content?.metadata?.phone || '626-333-2222';
  const hours = content?.metadata
    ? language === 'en'
      ? content.metadata.hours_en
      : content.metadata.hours_zh
    : '';

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Location & Hours' : '地址与营业时间'}
          </h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
              <div className="flex-shrink-0">
                <MapPin className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {language === 'en' ? 'Address' : '地址'}
                </h3>
                <p className="text-gray-700">{address}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
              <div className="flex-shrink-0">
                <Phone className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {language === 'en' ? 'Phone' : '电话'}
                </h3>
                <a
                  href={`tel:${phone}`}
                  className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors"
                >
                  {phone}
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
              <div className="flex-shrink-0">
                <Clock className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {language === 'en' ? 'Hours' : '营业时间'}
                </h3>
                <p className="text-gray-700">{hours}</p>
              </div>
            </div>
          </div>

          <div className="h-96 rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.2687845870595!2d-117.90495!3d33.989425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2d3f0f0f0f0f1%3A0x0!2s18951%20Colima%20Rd%2C%20Rowland%20Heights%2C%20CA%2091748!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Joyful ADHC Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
