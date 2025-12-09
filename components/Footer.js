import Link from 'next/link';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-medical-teal bg-clip-text text-transparent">مستشفى الصحة</h3>
            <p className="text-gray-400 mb-4">
              نحن ملتزمون بتقديم أفضل رعاية صحية للمرضى مع أحدث التقنيات الطبية
              وأفضل الأطباء المتخصصين.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaFacebook className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaTwitter className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaLinkedin className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/about" className="hover:text-primary-500 transition-colors">
                  عن المستشفى
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-500 transition-colors">
                  خدماتنا
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-medical-blue transition-colors">
                  الأطباء
                </Link>
              </li>
              <li>
                <Link href="/appointment" className="hover:text-medical-blue transition-colors">
                  حجز موعد
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-medical-blue transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">خدماتنا</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/services" className="hover:text-primary-500 transition-colors">
                  طب القلب
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-500 transition-colors">
                  طب الأطفال
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-500 transition-colors">
                  طب النساء والتوليد
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-500 transition-colors">
                  الجراحة العامة
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary-500 transition-colors">
                  طب العيون
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">معلومات الاتصال</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-500 mt-1 flex-shrink-0" />
                <span>123 شارع الصحة، القاهرة، مصر</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-primary-500 flex-shrink-0" />
                <a href="tel:+201234567890" className="hover:text-primary-600 transition-colors">
                  +20 123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-primary-500 flex-shrink-0" />
                <a href="mailto:info@hospital.com" className="hover:text-primary-600 transition-colors">
                  info@hospital.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} مستشفى الصحة. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}

