import Link from 'next/link';
import { FaUserMd, FaGraduationCap, FaStar, FaArrowLeft } from 'react-icons/fa';

export const metadata = {
  title: 'فريقنا الطبي - الأطباء المتخصصين',
  description: 'تعرف على فريقنا الطبي المتميز من الأطباء المتخصصين في مختلف التخصصات الطبية',
};

export default function Doctors() {
  const doctors = [
    {
      id: 1,
      name: 'د. أحمد محمد',
      specialty: 'طبيب قلب',
      experience: '15 سنة خبرة',
      education: 'دكتوراه في طب القلب - جامعة القاهرة',
      image: '/doctor-1.jpg',
      rating: 5,
    },
    {
      id: 2,
      name: 'د. فاطمة علي',
      specialty: 'طبيبة أطفال',
      experience: '12 سنة خبرة',
      education: 'دكتوراه في طب الأطفال - جامعة عين شمس',
      image: '/doctor-2.jpg',
      rating: 5,
    },
    {
      id: 3,
      name: 'د. محمد حسن',
      specialty: 'جراح عام',
      experience: '20 سنة خبرة',
      education: 'دكتوراه في الجراحة العامة - جامعة الأزهر',
      image: '/doctor-3.jpg',
      rating: 5,
    },
    {
      id: 4,
      name: 'د. سارة إبراهيم',
      specialty: 'طبيبة نساء وتوليد',
      experience: '10 سنة خبرة',
      education: 'دكتوراه في طب النساء والتوليد - جامعة القاهرة',
      image: '/doctor-4.jpg',
      rating: 5,
    },
    {
      id: 5,
      name: 'د. خالد محمود',
      specialty: 'طبيب عيون',
      experience: '18 سنة خبرة',
      education: 'دكتوراه في طب العيون - جامعة الإسكندرية',
      image: '/doctor-5.jpg',
      rating: 5,
    },
    {
      id: 6,
      name: 'د. نورا أحمد',
      specialty: 'طبيبة أسنان',
      experience: '8 سنة خبرة',
      education: 'دكتوراه في طب الأسنان - جامعة القاهرة',
      image: '/doctor-6.jpg',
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
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="text-center mb-4">
                  <div className="w-32 h-32 bg-medical-light rounded-full mx-auto mb-4 flex items-center justify-center">
                    <FaUserMd className="text-6xl text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{doctor.name}</h3>
                  <p className="text-primary-600 font-semibold mb-2">{doctor.specialty}</p>
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(doctor.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaGraduationCap className="text-primary-600" />
                    <span className="text-sm">{doctor.education}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{doctor.experience}</p>
                </div>
                <Link
                  href={`/doctors/${doctor.id}`}
                  className="mt-4 block text-center bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  عرض الملف الشخصي
                </Link>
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

