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
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            احجز موعدك
          </h1>
          <p className="text-xl text-center text-gray-100 max-w-3xl mx-auto">
            املأ النموذج أدناه لحجز موعدك مع أفضل الأطباء المتخصصين
          </p>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">المعلومات الشخصية</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <FaUser className="inline mr-2 text-primary-600" />
                        الاسم الكامل
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <FaPhone className="inline mr-2 text-primary-600" />
                        رقم الهاتف
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                        placeholder="+20 123 456 7890"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-gray-700 font-medium mb-2">
                        <FaEnvelope className="inline mr-2 text-primary-600" />
                        البريد الإلكتروني
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">تفاصيل الموعد</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <FaUser className="inline mr-2 text-primary-600" />
                        اختر الطبيب (اختياري)
                      </label>
                      <select
                        name="doctor"
                        value={formData.doctor}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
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
                      <label className="block text-gray-700 font-medium mb-2">
                        الخدمة المطلوبة
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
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
                      <label className="block text-gray-700 font-medium mb-2">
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
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        <FaClock className="inline mr-2 text-primary-600" />
                        الوقت
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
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
                      <label className="block text-gray-700 font-medium mb-2">
                        رسالة إضافية (اختياري)
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                        placeholder="أضف أي معلومات إضافية..."
                      ></textarea>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-lg"
                  >
                    إرسال طلب الحجز
                  </button>
                </div>
              </form>
            </div>

            {/* Info Box */}
            <div className="mt-8 bg-medical-light p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">معلومات مهمة</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• سيتم التواصل معك خلال 24 ساعة لتأكيد الموعد</li>
                <li>• يرجى الحضور قبل الموعد بـ 15 دقيقة</li>
                <li>• في حالة التأخير، يرجى الاتصال بنا</li>
                <li>• يمكنك إلغاء الموعد قبل 24 ساعة من الموعد المحدد</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

