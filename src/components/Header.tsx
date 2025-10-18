import { Languages, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">J</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {language === 'en' ? 'Joyful ADHC' : '佳福成人日间保健中心'}
              </h1>
              <p className="text-sm text-gray-600">
                {language === 'en' ? 'Adult Day Health Care' : '成人日间保健中心'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="tel:626-333-2222"
              className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="hidden sm:inline font-medium">626-333-2222</span>
            </a>

            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all duration-200 transform hover:scale-105"
              aria-label="Toggle language"
            >
              <Languages className="w-5 h-5 text-gray-700" />
              <span className="font-medium text-gray-700">
                {language === 'en' ? '中文' : 'English'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
