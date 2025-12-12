import Link from 'next/link';
import { FaHeartbeat, FaUserMd, FaHospital, FaAward, FaStar, FaArrowLeft } from 'react-icons/fa';

export default function Home() {
  const services = [
    {
      icon: <FaHeartbeat className="text-4xl" />,
      title: 'طب القلب',
      description: 'أحدث تقنيات تشخيص وعلاج أمراض القلب',
    },
    {
      icon: <FaUserMd className="text-4xl" />,
      title: 'طب الأطفال',
      description: 'رعاية صحية متخصصة للأطفال من جميع الأعمار',
    },
    {
      icon: <FaHospital className="text-4xl" />,
      title: 'الجراحة العامة',
      description: 'جراحات متقدمة بأحدث المعدات والتقنيات',
    },
    {
      icon: <FaHeartbeat className="text-4xl" />,
      title: 'طب النساء والتوليد',
      description: 'رعاية شاملة للنساء في جميع مراحل الحياة',
    },
  ];

  const stats = [
    { number: '500+', label: 'طبيب متخصص' },
    { number: '50,000+', label: 'مريض راضٍ' },
    { number: '25+', label: 'سنة خبرة' },
    { number: '100+', label: 'تخصص طبي' },
  ];

  const testimonials = [
    {
      name: 'أحمد محمد',
      rating: 5,
      text: 'خدمة ممتازة وطاقم طبي محترف. شكراً لكم على الرعاية المتميزة.',
    },
    {
      name: 'فاطمة علي',
      rating: 5,
      text: 'أفضل مستشفى تعاملت معه. الأطباء متخصصون والخدمة سريعة.',
    },
    {
      name: 'محمد حسن',
      rating: 5,
      text: 'رعاية صحية على أعلى مستوى. أنصح الجميع بالتعامل معهم.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/Images/national-cancer-institute-NFvdKIhxYlU-unsplash.jpg" 
            alt="Medical Team" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/70"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                رعاية صحية متميزة <br />
                <span className="text-accent-400">لحياة أفضل</span>
              </h1>
              <p className="text-xl mb-8 text-gray-100/90">
                نقدم أفضل الخدمات الطبية بأحدث التقنيات وأفضل الأطباء المتخصصين
                لضمان رعاية صحية شاملة ومتميزة.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/appointment"
                  className="bg-accent-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-600 transition-colors shadow-lg"
                >
                  حجز موعد الآن
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
                >
                  اعرف المزيد
                </Link>
              </div>
            </div>
            {/* Image replaced icon placeholder */}
            <div className="hidden md:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <img 
                   src="/Images/online-marketing-hIgeoQjS_iE-unsplash.jpg" 
                   alt="Modern Hospital Interior" 
                   className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-soft">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gradient bg-gradient-to-r from-primary-600 to-medical-teal bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              خدماتنا الطبية
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              نقدم مجموعة واسعة من الخدمات الطبية المتخصصة لتلبية جميع احتياجاتكم الصحية
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="text-primary-600 mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link
                  href="/services"
                  className="text-primary-600 font-semibold hover:text-primary-700 hover:underline flex items-center gap-2"
                >
                  اعرف المزيد
                  <FaArrowLeft className="text-sm" />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-all inline-block"
            >
              عرض جميع الخدمات
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              آراء مرضانا
            </h2>
            <p className="text-gray-600 text-lg">
              نفتخر بثقة مرضانا في خدماتنا
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-gray-800">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            احجز موعدك الآن
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
            لا تنتظر، احجز موعدك مع أفضل الأطباء المتخصصين واحصل على رعاية صحية متميزة
          </p>
          <Link
            href="/appointment"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-block"
          >
            احجز موعد الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
