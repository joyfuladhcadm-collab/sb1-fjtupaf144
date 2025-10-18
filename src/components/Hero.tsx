import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Hero() {
  const { language } = useLanguage();

  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white rounded-full shadow-lg">
              <Heart className="w-16 h-16 text-emerald-600" />
            </div>
          </div>

          <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {language === 'en'
              ? 'Compassionate Care for Your Loved Ones'
              : '为您的挚爱提供富有同情心的护理'}
          </h2>

          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            {language === 'en'
              ? 'Serving our community since 2001 with comprehensive adult day health care services'
              : '自2001年以来，为我们的社区提供全面的成人日间保健服务'}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {language === 'en' ? 'Contact Us' : '联系我们'}
            </a>
            <a
              href="#services"
              className="px-8 py-4 bg-white hover:bg-gray-50 text-emerald-600 border-2 border-emerald-600 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              {language === 'en' ? 'Our Services' : '我们的服务'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
