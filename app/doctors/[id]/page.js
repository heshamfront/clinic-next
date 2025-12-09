import Link from 'next/link';
import { FaUserMd, FaGraduationCap, FaStar, FaArrowRight, FaCalendar, FaClock, FaPhone } from 'react-icons/fa';

export default function DoctorDetail({ params }) {
  const { id } = params;

  // في التطبيق الحقيقي، ستحصل على بيانات الطبيب من API أو قاعدة بيانات
  const doctor = {
    id: parseInt(id),
    name: 'د. أحمد محمد',
    specialty: 'طبيب قلب',
    experience: '15 سنة خبرة',
    education: 'دكتوراه في طب القلب - جامعة القاهرة',
    rating: 5,
    bio: 'طبيب قلب متخصص مع أكثر من 15 عاماً من الخبرة في تشخيص وعلاج أمراض القلب والشرايين. حاصل على شهادات متقدمة في قسطرة القلب وجراحة القلب المفتوح.',
    specialties: [
      'قسطرة القلب',
      'جراحة القلب المفتوح',
      'أمراض الشرايين التاجية',
      'قصور القلب',
      'اضطرابات ضربات القلب',
    ],
    schedule: [
      { day: 'السبت', time: '10:00 ص - 2:00 م' },
      { day: 'الأحد', time: '10:00 ص - 2:00 م' },
      { day: 'الاثنين', time: '10:00 ص - 2:00 م' },
      { day: 'الثلاثاء', time: '10:00 ص - 2:00 م' },
      { day: 'الأربعاء', time: '10:00 ص - 2:00 م' },
    ],
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 mb-6 text-gray-100 hover:text-white"
          >
            <FaArrowRight />
            <span>العودة للأطباء</span>
          </Link>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-48 h-48 bg-white/20 rounded-full flex items-center justify-center">
              <FaUserMd className="text-8xl text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{doctor.name}</h1>
              <p className="text-xl text-gray-100 mb-4">{doctor.specialty}</p>
              <div className="flex items-center gap-2 mb-2">
                {[...Array(doctor.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-300" />
                ))}
                <span className="text-gray-100">({doctor.rating}.0)</span>
              </div>
              <p className="text-gray-100">{doctor.experience}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Bio */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">نبذة عن الطبيب</h2>
                <p className="text-gray-600 leading-relaxed">{doctor.bio}</p>
              </div>

              {/* Education */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">المؤهلات العلمية</h2>
                <div className="flex items-start gap-3">
                  <FaGraduationCap className="text-primary-600 text-xl mt-1" />
                  <p className="text-gray-600">{doctor.education}</p>
                </div>
              </div>

              {/* Specialties */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">التخصصات</h2>
                <ul className="space-y-2">
                  {doctor.specialties.map((specialty, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-600">
                      <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
                      {specialty}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Schedule */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FaCalendar className="text-primary-600" />
                  مواعيد العمل
                </h3>
                <ul className="space-y-3">
                  {doctor.schedule.map((item, index) => (
                    <li key={index} className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{item.day}</span>
                      <span className="text-gray-600 flex items-center gap-1">
                        <FaClock className="text-sm" />
                        {item.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book Appointment */}
              <div className="bg-gradient-soft p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">احجز موعد</h3>
                <p className="text-gray-600 mb-4">
                  احجز موعدك مع {doctor.name} الآن
                </p>
                <Link
                  href={`/appointment?doctor=${doctor.id}`}
                  className="block text-center bg-primary-600 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-primary-500/50 transition-colors font-semibold"
                >
                  احجز موعد الآن
                </Link>
              </div>

              {/* Contact */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-gray-800 mb-4">للتواصل</h3>
                <a
                  href="tel:+201234567890"
                  className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <FaPhone className="text-primary-600" />
                  +20 123 456 7890
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

