import Link from 'next/link';
import { FaHeartbeat, FaUserMd, FaHospital, FaBaby, FaEye, FaTooth, FaBrain, FaLungs, FaArrowLeft } from 'react-icons/fa';

export const metadata = {
  title: 'خدماتنا الطبية - مستشفى الصحة',
  description: 'اكتشف خدماتنا الطبية الشاملة: طب القلب، طب الأطفال، الجراحة العامة، طب النساء والتوليد، وأكثر',
};

export default function Services() {
  const services = [
    {
      icon: <FaHeartbeat className="text-4xl" />,
      title: 'طب القلب',
      description: 'تشخيص وعلاج جميع أمراض القلب والشرايين',
      details: 'نقدم خدمات متكاملة في طب القلب تشمل فحوصات القلب الشاملة، قسطرة القلب، جراحة القلب المفتوح، وزراعة أجهزة تنظيم ضربات القلب.',
      slug: 'cardiology',
    },
    {
      icon: <FaUserMd className="text-4xl" />,
      title: 'طب الأطفال',
      description: 'رعاية صحية متخصصة للأطفال من الولادة حتى المراهقة',
      details: 'نقدم رعاية صحية شاملة للأطفال تشمل التطعيمات، فحوصات النمو، علاج الأمراض المزمنة، ورعاية الأطفال ذوي الاحتياجات الخاصة.',
      slug: 'pediatrics',
    },
    {
      icon: <FaHospital className="text-4xl" />,
      title: 'الجراحة العامة',
      description: 'جراحات متقدمة بأحدث التقنيات والمعدات',
      details: 'نقدم خدمات جراحية متخصصة تشمل جراحة المناظير، جراحة الأورام، جراحة الجهاز الهضمي، وجراحة الطوارئ.',
      slug: 'surgery',
    },
    {
      icon: <FaBaby className="text-4xl" />,
      title: 'طب النساء والتوليد',
      description: 'رعاية شاملة للنساء في جميع مراحل الحياة',
      details: 'نقدم خدمات متكاملة في طب النساء والتوليد تشمل متابعة الحمل، الولادة الطبيعية والقيصرية، علاج العقم، وعلاج أمراض النساء.',
      slug: 'obstetrics',
    },
    {
      icon: <FaEye className="text-4xl" />,
      title: 'طب العيون',
      description: 'تشخيص وعلاج جميع أمراض العيون',
      details: 'نقدم خدمات متخصصة في طب العيون تشمل جراحة الساد (المياه البيضاء)، جراحة الشبكية، جراحة تصحيح النظر بالليزر، وعلاج الجلوكوما.',
      slug: 'ophthalmology',
    },
    {
      icon: <FaTooth className="text-4xl" />,
      title: 'طب الأسنان',
      description: 'رعاية شاملة لصحة الفم والأسنان',
      details: 'نقدم خدمات طب الأسنان الشاملة تشمل تنظيف الأسنان، الحشو، التجميل، زراعة الأسنان، وعلاج جذور الأسنان.',
      slug: 'dentistry',
    },
    {
      icon: <FaBrain className="text-4xl" />,
      title: 'طب الأعصاب',
      description: 'تشخيص وعلاج أمراض الجهاز العصبي',
      details: 'نقدم خدمات متخصصة في طب الأعصاب تشمل علاج الصرع، السكتة الدماغية، الصداع المزمن، وأمراض الأعصاب الطرفية.',
      slug: 'neurology',
    },
    {
      icon: <FaLungs className="text-4xl" />,
      title: 'طب الصدر',
      description: 'تشخيص وعلاج أمراض الجهاز التنفسي',
      details: 'نقدم خدمات متخصصة في طب الصدر تشمل علاج الربو، التهاب الشعب الهوائية المزمن، أمراض الرئة، وفحوصات وظائف الرئة.',
      slug: 'pulmonology',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-dots"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            خدماتنا الطبية
          </h1>
          <p className="text-xl text-center text-gray-100 max-w-3xl mx-auto">
            نقدم مجموعة واسعة من الخدمات الطبية المتخصصة لتلبية جميع احتياجاتكم الصحية
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="text-primary-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-gray-500 text-sm mb-4">{service.details}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-primary-600 font-semibold hover:underline flex items-center gap-2"
                >
                  اعرف المزيد
                  <FaArrowLeft className="text-sm" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-soft">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            احجز موعدك الآن
          </h2>
          <p className="text-xl mb-8 text-gray-600 max-w-2xl mx-auto">
            لا تتردد في التواصل معنا لحجز موعدك والحصول على أفضل رعاية صحية
          </p>
          <Link
            href="/appointment"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-colors inline-block"
          >
            احجز موعد الآن
          </Link>
        </div>
      </section>
    </div>
  );
}

