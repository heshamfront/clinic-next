'use client';

import { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaCheckCircle } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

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
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }, 3000);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            اتصل بنا
          </h1>
          <p className="text-xl text-center text-gray-100 max-w-3xl mx-auto">
            نحن هنا لمساعدتك. لا تتردد في التواصل معنا
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Image Side */}
            <div className="hidden lg:block relative h-full min-h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/Images/patty-brito-Y-3Dt0us7e0-unsplash.jpg" 
                alt="Customer Service" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8 text-white">
                <h3 className="text-2xl font-bold mb-2">نحن هنا لأجلك</h3>
                <p className="text-gray-200">فريقنا جاهز للإجابة على جميع استفساراتك على مدار الساعة.</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">أرسل لنا رسالة</h2>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 p-6 rounded-lg text-center">
                  <FaCheckCircle className="text-4xl text-medical-green mx-auto mb-4" />
                  <p className="text-green-800 font-semibold">تم إرسال رسالتك بنجاح!</p>
                  <p className="text-green-600 mt-2">سنقوم بالرد عليك في أقرب وقت ممكن.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">الاسم الكامل</label>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني</label>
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
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">رقم الهاتف</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                        placeholder="+20 123 456 7890"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">الموضوع</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder="موضوع الرسالة"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">الرسالة</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                      placeholder="اكتب رسالتك هنا..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-colors"
                  >
                    إرسال الرسالة
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">معلومات الاتصال</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary-600 text-white p-3 rounded-lg">
                      <FaMapMarkerAlt className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">العنوان</h3>
                      <p className="text-gray-600">
                        123 شارع الصحة<br />
                        القاهرة، مصر
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary-600 text-white p-3 rounded-lg">
                      <FaPhone className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">الهاتف</h3>
                      <a href="tel:+201234567890" className="text-gray-600 hover:text-primary-600 transition-colors">
                        +20 123 456 7890
                      </a>
                      <br />
                      <a href="tel:+201234567891" className="text-gray-600 hover:text-primary-600 transition-colors">
                        +20 123 456 7891
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary-600 text-white p-3 rounded-lg">
                      <FaEnvelope className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">البريد الإلكتروني</h3>
                      <a href="mailto:info@hospital.com" className="text-gray-600 hover:text-primary-600 transition-colors">
                        info@hospital.com
                      </a>
                      <br />
                      <a href="mailto:appointments@hospital.com" className="text-gray-600 hover:text-primary-600 transition-colors">
                        appointments@hospital.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary-600 text-white p-3 rounded-lg">
                      <FaClock className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">ساعات العمل</h3>
                      <p className="text-gray-600">
                        السبت - الخميس: 9:00 ص - 5:00 م<br />
                        الجمعة: 9:00 ص - 1:00 م<br />
                        الطوارئ: 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">خريطة الموقع</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

