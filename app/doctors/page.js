'use client';

import Link from 'next/link';
import { FaUserMd, FaGraduationCap, FaStar, FaArrowLeft } from 'react-icons/fa';

export default function Doctors() {
  const doctors = [
    {
      id: 1,
      name: 'د. أحمد محمد',
      specialty: 'طبيب قلب',
      experience: '15 سنة خبرة',
      education: 'دكتوراه في طب القلب - جامعة القاهرة',
      images: ['/Images/usman-yousaf-pTrhfmj2jDA-unsplash.jpg', '/Images/atikah-akhtar-XJptUS8nbhs-unsplash.jpg'],
      rating: 5,
    },
    {
      id: 2,
      name: 'د. فاطمة علي',
      specialty: 'طبيبة أطفال',
      experience: '12 سنة خبرة',
      education: 'دكتوراه في طب الأطفال - جامعة عين شمس',
      images: ['/Images/hush-naidoo-jade-photography-yo01Z-9HQAw-unsplash.jpg', '/Images/benyamin-bohlouli-B_sK_xgzwVA-unsplash.jpg'],
      rating: 5,
    },
    {
      id: 3,
      name: 'د. محمد حسن',
      specialty: 'جراح عام',
      experience: '20 سنة خبرة',
      education: 'دكتوراه في الجراحة العامة - جامعة الأزهر',
      images: ['/Images/ashkan-forouzani-DPEPYPBZpB8-unsplash.jpg', '/Images/cdn-pages-xM_1ZYHOc9E-unsplash.jpg'],
      rating: 5,
    },
    {
      id: 4,
      name: 'د. سارة إبراهيم',
      specialty: 'طبيبة نساء وتوليد',
      experience: '10 سنة خبرة',
      education: 'دكتوراه في طب النساء والتوليد - جامعة القاهرة',
      images: ['/Images/benyamin-bohlouli-e7MJLM5VGjY-unsplash.jpg', '/Images/humberto-chavez-FVh_yqLR9eA-unsplash.jpg'],
      rating: 5,
    },
    {
      id: 5,
      name: 'د. خالد محمود',
      specialty: 'طبيب عيون',
      experience: '18 سنة خبرة',
      education: 'دكتوراه في طب العيون - جامعة الإسكندرية',
      images: ['/Images/martha-dominguez-de-gouveia-nMyM7fxpokE-unsplash.jpg', '/Images/national-cancer-institute-L8tWZT4CcVQ-unsplash.jpg'],
      rating: 5,
    },
    {
      id: 6,
      name: 'د. نورا أحمد',
      specialty: 'طبيبة أسنان',
      experience: '8 سنة خبرة',
      education: 'دكتوراه في طب الأسنان - جامعة القاهرة',
      images: ['/Images/olga-guryanova-tMFeatBSS4s-unsplash.jpg', '/Images/online-marketing-hIgeoQjS_iE-unsplash.jpg'],
      rating: 5,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            فريقنا الطبي
          </h1>
          <p className="text-xl text-center text-gray-100 max-w-3xl mx-auto">
            نخبة من أفضل الأطباء المتخصصين في مختلف التخصصات الطبية
          </p>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={doctor.images[0]}
                    alt={doctor.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <span className="text-white font-semibold">عرض الملف الشخصي</span>
                  </div>
                </div>
                
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{doctor.name}</h3>
                  <p className="text-primary-600 font-medium mb-3">{doctor.specialty}</p>
                  
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(doctor.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-sm" />
                    ))}
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-6">
                    <p className="flex items-center justify-center gap-2">
                      <FaGraduationCap className="text-primary-400" />
                      {doctor.education}
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <FaUserMd className="text-primary-400" />
                      {doctor.experience}
                    </p>
                  </div>

                  <Link
                    href={`/doctors/${doctor.id}`}
                    className="block w-full py-2 px-4 bg-gray-50 text-primary-600 rounded-lg hover:bg-primary-600 hover:text-white transition-colors font-semibold border border-gray-200 hover:border-primary-600"
                  >
                    حجز موعد
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-medical-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            احجز موعدك مع أفضل الأطباء
          </h2>
          <p className="text-xl mb-8 text-gray-600 max-w-2xl mx-auto">
            اختر الطبيب المناسب واحجز موعدك الآن
          </p>
          <Link
            href="/appointment"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors inline-block"
          >
            احجز موعد الآن
          </Link>
        </div>
      </section>
    </div>
  );
}

