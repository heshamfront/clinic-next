'use client';

import { useState } from 'react';
import { FaCalendar, FaClock, FaUser, FaPhone, FaEnvelope, FaCheckCircle } from 'react-icons/fa';

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    doctor: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const doctors = [
    { id: 1, name: 'د. أحمد محمد - طبيب قلب' },
    { id: 2, name: 'د. فاطمة علي - طبيبة أطفال' },
    { id: 3, name: 'د. محمد حسن - جراح عام' },
    { id: 4, name: 'د. سارة إبراهيم - طبيبة نساء وتوليد' },
    { id: 5, name: 'د. خالد محمود - طبيب عيون' },
    { id: 6, name: 'د. نورا أحمد - طبيبة أسنان' },
  ];

  const services = [
    'طب القلب',
    'طب الأطفال',
    'الجراحة العامة',
    'طب النساء والتوليد',
    'طب العيون',
    'طب الأسنان',
    'طب الأعصاب',
    'طب الصدر',
  ];

  const timeSlots = [
    '9:00 ص',
    '10:00 ص',
    '11:00 ص',
    '12:00 م',
    '1:00 م',
    '2:00 م',
    '3:00 م',
    '4:00 م',
    '5:00 م',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا يمكنك إرسال البيانات إلى API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        doctor: '',
        service: '',
        date: '',
        time: '',
        message: '',
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-medical-light">
        <div className="bg-white p-12 rounded-lg shadow-lg text-center max-w-md">
          <FaCheckCircle className="text-6xl text-medical-teal mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">تم إرسال طلبك بنجاح!</h2>
          <p className="text-gray-600 mb-6">
            شكراً لك! سيتم التواصل معك قريباً لتأكيد موعدك.
          </p>
          <a
            href="/"
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors inline-block"
          >
            العودة للصفحة الرئيسية
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-dots"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">حجز موعد</h1>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            احجز موعدك الآن مع أفضل الأطباء المتخصصين بسهولة ويسر
          </p>
        </div>
      </section>

      <section className="py-10 md:py-20">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

            {/* Mobile Layout: Image at top */}
            <div className="block lg:hidden relative h-48 md:h-64">
              <img
                src="/Images/benyamin-bohlouli-e7MJLM5VGjY-unsplash.jpg"
                alt="Medical Appointment"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-[2px]"></div>
              <div className="absolute bottom-0 left-0 p-4 md:p-6 text-white z-10">
                <h3 className="text-lg md:text-xl font-bold mb-2">لماذا تختارنا؟</h3>
                <ul className="space-y-1 text-sm opacity-90">
                  <li className="flex items-center gap-2"><FaCheckCircle /> أطباء متخصصون</li>
                  <li className="flex items-center gap-2"><FaCheckCircle /> أحدث التقنيات</li>
                  <li className="flex items-center gap-2"><FaCheckCircle /> رعاية على مدار الساعة</li>
                </ul>
              </div>
            </div>

            {/* Desktop Layout: Side by side */}
            <div className="flex flex-col lg:flex-row">

              {/* Form Side */}
              <div className="flex-1 p-4 md:p-6 lg:p-12">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 md:mb-6 border-b pb-4">بيانات الحجز</h2>
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800 mb-3 md:mb-4">المعلومات الشخصية</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:gap-6">
                      <div>
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          <FaUser className="inline mr-2 text-primary-600" />
                          الاسم الكامل
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                          placeholder="أدخل اسمك الكامل"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          <FaPhone className="inline mr-2 text-primary-600" />
                          رقم الهاتف
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                          placeholder="+20 123 456 7890"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          <FaEnvelope className="inline mr-2 text-primary-600" />
                          البريد الإلكتروني
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                          placeholder="example@email.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div>
                    <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-800 mb-3 md:mb-4">تفاصيل الموعد</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 lg:gap-6">
                      <div>
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          <FaUser className="inline mr-2 text-primary-600" />
                          اختر الطبيب (اختياري)
                        </label>
                        <select
                          name="doctor"
                          value={formData.doctor}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                        >
                          <option value="">اختر طبيب</option>
                          {doctors.map((doctor) => (
                            <option key={doctor.id} value={doctor.id}>
                              {doctor.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          الخدمة المطلوبة
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                        >
                          <option value="">اختر الخدمة</option>
                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          <FaCalendar className="inline mr-2 text-primary-600" />
                          التاريخ
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          <FaClock className="inline mr-2 text-primary-600" />
                          الوقت
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                        >
                          <option value="">اختر الوقت</option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-gray-700 font-medium mb-1 md:mb-2 text-sm md:text-base">
                          رسالة إضافية (اختياري)
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows="3"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent text-sm md:text-base"
                          placeholder="أضف أي معلومات إضافية..."
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-base md:text-lg"
                    >
                      إرسال طلب الحجز
                    </button>
                  </div>
                </form>
              </div>

              {/* Info Box and Image Side */}
              <div className="lg:w-1/3 flex flex-col">
                {/* Desktop Image */}
                <div className="hidden lg:block relative flex-1">
                  <img
                    src="/Images/benyamin-bohlouli-e7MJLM5VGjY-unsplash.jpg"
                    alt="Medical Appointment"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-[2px]"></div>
                  <div className="absolute bottom-0 left-0 p-6 text-white z-10">
                    <h3 className="text-xl font-bold mb-2">لماذا تختارنا؟</h3>
                    <ul className="space-y-1 text-sm opacity-90">
                      <li className="flex items-center gap-2"><FaCheckCircle /> أطباء متخصصون</li>
                      <li className="flex items-center gap-2"><FaCheckCircle /> أحدث التقنيات</li>
                      <li className="flex items-center gap-2"><FaCheckCircle /> رعاية على مدار الساعة</li>
                    </ul>
                  </div>
                </div>

                {/* Info Box */}
                <div className="bg-medical-light p-4 md:p-6 lg:p-6">
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3 md:mb-4">معلومات مهمة</h3>
                  <ul className="space-y-2 text-gray-600 text-sm md:text-base">
                    <li>• سيتم التواصل معك خلال 24 ساعة لتأكيد الموعد</li>
                    <li>• يرجى الحضور قبل الموعد بـ 15 دقيقة</li>
                    <li>• في حالة التأخير، يرجى الاتصال بنا</li>
                    <li>• يمكنك إلغاء الموعد قبل 24 ساعة من الموعد المحدد</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
