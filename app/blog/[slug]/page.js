import Link from 'next/link';
import { FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa';

// Define the static paths for GitHub Pages static export
export function generateStaticParams() {
  return [
    { slug: 'heart-health-tips' },
    { slug: 'winter-child-health' },
    { slug: 'women-health-checkups' },
    { slug: 'eye-health-tips' },
    { slug: 'healthy-food-children' },
    { slug: 'stroke-prevention' },
  ];
}

export default function BlogPost({ params }) {
  const { slug } = params;

  // في التطبيق الحقيقي، ستحصل على بيانات المقال من API أو قاعدة بيانات
  const post = {
    title: 'نصائح للحفاظ على صحة القلب',
    content: `
      <p className="mb-4">صحة القلب هي من أهم الأمور التي يجب الاهتمام بها للحفاظ على حياة صحية وطويلة. في هذا المقال، سنقدم لك أهم النصائح للحفاظ على صحة قلبك.</p>
      
      <h2 className="text-2xl font-bold mb-4 mt-8">1. ممارسة الرياضة بانتظام</h2>
      <p className="mb-4">ممارسة الرياضة بانتظام تساعد على تقوية عضلة القلب وتحسين الدورة الدموية. يُنصح بممارسة الرياضة لمدة 30 دقيقة على الأقل يومياً.</p>
      
      <h2 className="text-2xl font-bold mb-4 mt-8">2. اتباع نظام غذائي صحي</h2>
      <p className="mb-4">تناول الأطعمة الصحية الغنية بالفواكه والخضروات والحبوب الكاملة يساعد على الحفاظ على صحة القلب. تجنب الأطعمة الغنية بالدهون المشبعة والكوليسترول.</p>
      
      <h2 className="text-2xl font-bold mb-4 mt-8">3. تجنب التدخين</h2>
      <p className="mb-4">التدخين من أهم العوامل التي تزيد من خطر الإصابة بأمراض القلب. الإقلاع عن التدخين يحسن صحة القلب بشكل كبير.</p>
      
      <h2 className="text-2xl font-bold mb-4 mt-8">4. إدارة الضغط النفسي</h2>
      <p className="mb-4">الضغط النفسي المزمن يمكن أن يؤثر سلباً على صحة القلب. تعلم تقنيات إدارة الضغط مثل التأمل واليوجا.</p>
      
      <h2 className="text-2xl font-bold mb-4 mt-8">5. الفحوصات الدورية</h2>
      <p className="mb-4">الفحوصات الدورية تساعد على اكتشاف أي مشاكل في القلب مبكراً وعلاجها قبل أن تتفاقم.</p>
    `,
    author: 'د. أحمد محمد',
    date: '2024-01-15',
    category: 'صحة القلب',
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 mb-6 text-gray-100 hover:text-white"
          >
            <FaArrowRight />
            <span>العودة للمدونة</span>
          </Link>
          <div className="max-w-3xl">
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm mb-4 inline-block">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-6 text-gray-100">
              <div className="flex items-center gap-2">
                <FaUser />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCalendar />
                <span>{new Date(post.date).toLocaleDateString('ar-EG')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 md:p-12 rounded-lg shadow-md prose prose-lg max-w-none text-gray-800">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            {/* Share Section */}
            <div className="mt-8 bg-medical-light p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">شارك المقال</h3>
              <div className="flex gap-4">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  فيسبوك
                </button>
                <button className="bg-blue-400 text-white px-6 py-2 rounded-lg hover:bg-blue-500 transition-colors">
                  تويتر
                </button>
                <button className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition-colors">
                  واتساب
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

