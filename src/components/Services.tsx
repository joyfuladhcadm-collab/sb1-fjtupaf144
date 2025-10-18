import {
  Music,
  Activity,
  Heart,
  Bus,
  FileText,
  Utensils,
  Gift,
  Stethoscope
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Service } from '../types';

const services: Service[] = [
  {
    icon: 'music',
    titleEn: 'Socialization & Entertainment',
    titleZh: '社交与娱乐活动',
    descriptionEn: 'Singing, dancing, Tai Chi, yoga, board games, arts & crafts, English classes, makeup, computer lessons, and cultural events',
    descriptionZh: '唱歌、跳舞、太极、瑜伽、棋类游戏、书画、英语课程、化妆、电脑教学和文化活动'
  },
  {
    icon: 'activity',
    titleEn: 'Therapeutic Activities',
    titleZh: '治疗活动',
    descriptionEn: 'Physical therapy, occupational therapy, speech therapy, and rehabilitation services',
    descriptionZh: '物理治疗、职业治疗、语言治疗和康复服务'
  },
  {
    icon: 'stethoscope',
    titleEn: 'Nursing Services',
    titleZh: '护理服务',
    descriptionEn: 'Professional care from registered nurses and healthcare providers',
    descriptionZh: '由注册护士和医疗服务提供者提供专业护理'
  },
  {
    icon: 'bus',
    titleEn: 'Transportation',
    titleZh: '交通服务',
    descriptionEn: 'Convenient pick-up and drop-off services',
    descriptionZh: '方便的接送服务'
  },
  {
    icon: 'filetext',
    titleEn: 'Case Management & Counseling',
    titleZh: '个案管理与心理咨询',
    descriptionEn: 'Assistance with social welfare applications and personalized support',
    descriptionZh: '协助申请社会福利和提供个性化支持'
  },
  {
    icon: 'utensils',
    titleEn: 'Nutritious Meals',
    titleZh: '营养餐饮',
    descriptionEn: 'Healthy breakfast and lunch options',
    descriptionZh: '提供健康的早餐和午餐选择'
  },
  {
    icon: 'gift',
    titleEn: 'Celebrations & Gifts',
    titleZh: '庆祝活动与礼品',
    descriptionEn: 'Weekly surprises, birthday parties, and holiday events',
    descriptionZh: '每周惊喜、生日派对和节日活动'
  }
];

const iconMap: Record<string, any> = {
  music: Music,
  activity: Activity,
  heart: Heart,
  bus: Bus,
  filetext: FileText,
  utensils: Utensils,
  gift: Gift,
  stethoscope: Stethoscope
};

export function Services() {
  const { language } = useLanguage();

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Our Services' : '我们的服务'}
          </h2>
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {language === 'en'
              ? 'Comprehensive care tailored to meet the needs of our participants'
              : '量身定制的全面护理，满足参与者的需求'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <Icon className="w-8 h-8 text-emerald-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {language === 'en' ? service.titleEn : service.titleZh}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {language === 'en' ? service.descriptionEn : service.descriptionZh}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
