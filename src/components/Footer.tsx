import { Heart, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { language } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="w-6 h-6 text-emerald-400" />
              <h3 className="text-xl font-bold">
                {language === 'en' ? 'Joyful ADHC' : '佳福成人日间保健中心'}
              </h3>
            </div>
            <p className="text-gray-400">
              {language === 'en'
                ? 'Providing compassionate care since 2001'
                : '自2001年以来提供富有同情心的护理'}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">
              {language === 'en' ? 'Quick Links' : '快速链接'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                  {language === 'en' ? 'About Us' : '关于我们'}
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                  {language === 'en' ? 'Services' : '服务'}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  {language === 'en' ? 'Contact' : '联系'}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">
              {language === 'en' ? 'Resources' : '资源'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.aging.ca.gov/Programs_and_Services/Community-Based_Adult_Services/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center space-x-1"
                >
                  <span>
                    {language === 'en' ? 'California Dept. of Aging' : '加州老龄部'}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.molinahealthcare.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center space-x-1"
                >
                  <span>Medi-Cal CBAS Benefits</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Joyful Adult Day Health Care.{' '}
            {language === 'en' ? 'All rights reserved.' : '版权所有。'}
          </p>
        </div>
      </div>
    </footer>
  );
}
