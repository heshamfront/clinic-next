import Link from 'next/link';
import { FaCalendar, FaUser, FaArrowLeft } from 'react-icons/fa';

export const metadata = {
  title: 'المدونة الطبية - مقالات ونصائح صحية',
  description: 'اقرأ أحدث المقالات الطبية والنصائح الصحية من أفضل الأطباء المتخصصين',
};

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'نصائح للحفاظ على صحة القلب',
      excerpt: 'تعرف على أهم النصائح للحفاظ على صحة قلبك وتجنب أمراض القلب والشرايين...',
      author: 'د. أحمد محمد',
      date: '2024-01-15',
      category: 'صحة القلب',
      image: '/Images/national-cancer-institute-L8tWZT4CcVQ-unsplash.jpg',
      slug: 'heart-health-tips',
    },
    {
      id: 2,
      title: 'الوقاية من أمراض الأطفال في الشتاء',
      excerpt: 'كيف تحمي طفلك من الأمراض الشائعة في فصل الشتاء وما هي أفضل طرق الوقاية...',
      author: 'د. فاطمة علي',
      date: '2024-01-10',
      category: 'صحة الأطفال',
      image: '/Images/humberto-chavez-FVh_yqLR9eA-unsplash.jpg',
      slug: 'winter-child-health',
    },
    {
      id: 3,
      title: 'أهمية الفحوصات الدورية للنساء',
      excerpt: 'لماذا تعتبر الفحوصات الدورية مهمة جداً للنساء وما هي الفحوصات الأساسية...',
      author: 'د. سارة إبراهيم',
      date: '2024-01-05',
      category: 'صحة المرأة',
      image: '/Images/national-cancer-institute-NFvdKIhxYlU-unsplash.jpg',
      slug: 'women-health-checkups',
    },
    {
      id: 4,
      title: 'نصائح للحفاظ على صحة العيون',
      excerpt: 'تعرف على أفضل الطرق للحفاظ على صحة عينيك وتجنب مشاكل النظر...',
      author: 'د. خالد محمود',
      date: '2023-12-28',
      category: 'صحة العيون',
      image: '/Images/atikh-bana-_KaMTEmJnxY-unsplash.jpg', // Using a placeholder if specific not found, or reusing existing suitable one
      slug: 'eye-health-tips',
    },
    {
      id: 5,
      title: 'الغذاء الصحي للأطفال',
      excerpt: 'ما هي أفضل الأطعمة للأطفال وكيف تحافظ على نظام غذائي صحي ومتوازن...',
      author: 'د. فاطمة علي',
      date: '2023-12-20',
      category: 'صحة الأطفال',
      image: '/Images/cdc-GDokEYnOfnE-unsplash.jpg', // Placeholder fallback
      slug: 'healthy-food-children',
    },
    {
      id: 6,
      title: 'الوقاية من السكتة الدماغية',
      excerpt: 'تعرف على عوامل الخطر وأهم طرق الوقاية من السكتة الدماغية...',
      author: 'د. محمد حسن',
      date: '2023-12-15',
      category: 'صحة عامة',
      image: '/Images/piron-guillaume-U4FyCp3-KzY-unsplash.jpg', // Placeholder fallback
      slug: 'stroke-prevention',
    },
  ];

  const categories = ['جميع المقالات', 'صحة القلب', 'صحة الأطفال', 'صحة المرأة', 'صحة العيون', 'صحة عامة'];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            المدونة الطبية
          </h1>
          <p className="text-xl text-center text-gray-100 max-w-3xl mx-auto">
            مقالات ونصائح طبية من أفضل الأطباء المتخصصين
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Categories */}
          <div className="mb-8 flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-primary-600 hover:text-white transition-colors"
              >
                {category}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="h-48 bg-medical-light flex items-center justify-center">
                  <span className="text-4xl text-primary-600">📄</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-primary-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-primary-600" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendar className="text-primary-600" />
                      <span>{new Date(post.date).toLocaleDateString('ar-EG')}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

