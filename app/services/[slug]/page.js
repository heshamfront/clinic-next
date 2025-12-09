import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return [
    { slug: 'cardiology' },
    { slug: 'pediatrics' },
    { slug: 'surgery' },
    { slug: 'obstetrics' },
    { slug: 'ophthalmology' },
    { slug: 'dentistry' },
    { slug: 'neurology' },
    { slug: 'pulmonology' },
  ];
}

const serviceDetails = {
  cardiology: {
    title: 'طب القلب',
    description: 'نقدم خدمات متكاملة في طب القلب والشرايين بأحدث التقنيات',
    features: [
      'فحوصات القلب الشاملة (ECG, Echo, Stress Test)',
      'قسطرة القلب التشخيصية والعلاجية',
      'جراحة القلب المفتوح',
      'زراعة أجهزة تنظيم ضربات القلب',
      'علاج قصور القلب',
      'برامج إعادة تأهيل القلب',
    ],
  },
  pediatrics: {
    title: 'طب الأطفال',
    description: 'رعاية صحية متخصصة للأطفال من الولادة حتى المراهقة',
    features: [
      'فحوصات النمو والتطور',
      'التطعيمات الشاملة',
      'علاج الأمراض المزمنة عند الأطفال',
      'رعاية الأطفال الخدج',
      'رعاية الأطفال ذوي الاحتياجات الخاصة',
      'استشارات التغذية للأطفال',
    ],
  },
  surgery: {
    title: 'الجراحة العامة',
    description: 'جراحات متقدمة بأحدث التقنيات والمعدات الطبية',
    features: [
      'جراحة المناظير (Laparoscopic Surgery)',
      'جراحة الأورام',
      'جراحة الجهاز الهضمي',
      'جراحة الطوارئ',
      'جراحة الغدد الصماء',
      'جراحة الأوعية الدموية',
    ],
  },
  obstetrics: {
    title: 'طب النساء والتوليد',
    description: 'رعاية شاملة للنساء في جميع مراحل الحياة',
    features: [
      'متابعة الحمل الشاملة',
      'الولادة الطبيعية والقيصرية',
      'علاج العقم',
      'جراحة أمراض النساء',
      'فحوصات سرطان الثدي والرحم',
      'استشارات تنظيم الأسرة',
    ],
  },
  ophthalmology: {
    title: 'طب العيون',
    description: 'تشخيص وعلاج جميع أمراض العيون بأحدث التقنيات',
    features: [
      'جراحة الساد (المياه البيضاء)',
      'جراحة الشبكية',
      'جراحة تصحيح النظر بالليزر',
      'علاج الجلوكوما',
      'جراحة الجفون',
      'علاج أمراض القرنية',
    ],
  },
  dentistry: {
    title: 'طب الأسنان',
    description: 'رعاية شاملة لصحة الفم والأسنان',
    features: [
      'تنظيف الأسنان والوقاية',
      'حشو الأسنان',
      'تجميل الأسنان',
      'زراعة الأسنان',
      'علاج جذور الأسنان',
      'تقويم الأسنان',
    ],
  },
  neurology: {
    title: 'طب الأعصاب',
    description: 'تشخيص وعلاج أمراض الجهاز العصبي',
    features: [
      'علاج الصرع',
      'علاج السكتة الدماغية',
      'علاج الصداع المزمن',
      'أمراض الأعصاب الطرفية',
      'فحوصات الدماغ (MRI, CT Scan)',
      'علاج أمراض الحركة',
    ],
  },
  pulmonology: {
    title: 'طب الصدر',
    description: 'تشخيص وعلاج أمراض الجهاز التنفسي',
    features: [
      'علاج الربو',
      'التهاب الشعب الهوائية المزمن',
      'أمراض الرئة',
      'فحوصات وظائف الرئة',
      'علاج انقطاع التنفس أثناء النوم',
      'جراحة الصدر',
    ],
  },
};

export default function ServiceDetail({ params }) {
  const { slug } = params;
  const service = serviceDetails[slug];

  if (!service) {
    notFound();
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 mb-6 text-gray-100 hover:text-white"
          >
            <FaArrowRight />
            <span>العودة للخدمات</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
          <p className="text-xl text-gray-100 max-w-3xl">{service.description}</p>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">الخدمات المقدمة</h2>
              <ul className="space-y-4">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <FaCheckCircle className="text-medical-teal text-xl mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/appointment"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-colors inline-block"
              >
                احجز موعد الآن
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

