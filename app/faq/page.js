'use client';

import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز موعد؟',
      answer: 'يمكنك حجز موعد من خلال صفحة "احجز موعد" على الموقع، أو الاتصال بنا مباشرة على الرقم +20 123 456 7890. يمكنك أيضاً حجز موعد عبر البريد الإلكتروني على appointments@hospital.com',
    },
    {
      question: 'ما هي ساعات العمل؟',
      answer: 'نعمل من السبت إلى الخميس من الساعة 9:00 صباحاً حتى 5:00 مساءً، والجمعة من 9:00 صباحاً حتى 1:00 ظهراً. قسم الطوارئ يعمل على مدار 24 ساعة طوال أيام الأسبوع.',
    },
    {
      question: 'هل تقبلون التأمين الصحي؟',
      answer: 'نعم، نقبل معظم شركات التأمين الصحي المحلية والدولية. يرجى التواصل معنا قبل الموعد للتأكد من أن شركة التأمين الخاصة بك متعاقدة معنا.',
    },
    {
      question: 'كم تكلفة الكشف؟',
      answer: 'تختلف تكلفة الكشف حسب التخصص والطبيب. يرجى الاتصال بنا للحصول على معلومات دقيقة عن الأسعار. يمكنك أيضاً زيارة صفحة الخدمات لمعرفة المزيد.',
    },
    {
      question: 'هل يمكنني إلغاء أو تغيير موعدي؟',
      answer: 'نعم، يمكنك إلغاء أو تغيير موعدك قبل 24 ساعة من الموعد المحدد. يرجى الاتصال بنا على +20 123 456 7890 أو إرسال بريد إلكتروني إلى appointments@hospital.com',
    },
    {
      question: 'ما هي المستندات المطلوبة في أول زيارة؟',
      answer: 'يرجى إحضار بطاقة الهوية، بطاقة التأمين الصحي (إن وجدت)، والتقارير الطبية السابقة إن كانت متوفرة. إذا كان لديك أي فحوصات أو أشعة سابقة، يرجى إحضارها أيضاً.',
    },
    {
      question: 'هل يوجد مواقف سيارات؟',
      answer: 'نعم، يوجد موقف سيارات مجاني للمرضى والزوار. الموقف متاح على مدار الساعة.',
    },
    {
      question: 'هل يمكنني الحصول على تقرير طبي؟',
      answer: 'نعم، يمكنك الحصول على تقرير طبي بعد الكشف. يرجى طلب التقرير من الطبيب أو من قسم السجلات الطبية. قد تكون هناك رسوم إضافية للتقرير حسب نوعه.',
    },
    {
      question: 'هل تقدمون خدمات الطوارئ؟',
      answer: 'نعم، لدينا قسم طوارئ يعمل على مدار 24 ساعة طوال أيام الأسبوع. يمكنك الحضور مباشرة أو الاتصال بنا على رقم الطوارئ.',
    },
    {
      question: 'كيف يمكنني التواصل مع طبيبي بعد الموعد؟',
      answer: 'يمكنك التواصل مع طبيبك عبر البريد الإلكتروني أو الهاتف. يرجى الحصول على معلومات الاتصال من الطبيب أثناء الموعد. يمكنك أيضاً استخدام نظام الرسائل على موقعنا.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            الأسئلة الشائعة
          </h1>
          <p className="text-xl text-center text-gray-100 max-w-3xl mx-auto">
            إجابات على أكثر الأسئلة شيوعاً حول خدماتنا
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-right flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-lg font-semibold text-gray-800 flex-1">
                      {faq.question}
                    </span>
                    {openIndex === index ? (
                      <FaChevronUp className="text-primary-600 ml-4 flex-shrink-0" />
                    ) : (
                      <FaChevronDown className="text-primary-600 ml-4 flex-shrink-0" />
                    )}
                  </button>
                  {openIndex === index && (
                    <div className="px-6 py-4 bg-gray-50 border-t">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Still Have Questions */}
            <div className="mt-12 bg-gradient-soft p-8 rounded-lg text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                لا تزال لديك أسئلة؟
              </h2>
              <p className="text-gray-600 mb-6">
                إذا لم تجد إجابة لسؤالك، لا تتردد في التواصل معنا
              </p>
              <a
                href="/contact"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/50 transition-colors inline-block"
              >
                اتصل بنا
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

