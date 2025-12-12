import { FaAward, FaUsers, FaHeartbeat, FaHospital, FaCheckCircle } from 'react-icons/fa';

export const metadata = {
  title: 'عن مستشفى الصحة - معلومات عنا',
  description: 'تعرف على مستشفى الصحة، رؤيتنا، رسالتنا، قيمنا وإنجازاتنا في تقديم أفضل رعاية صحية',
};

export default function About() {
  const values = [
    {
      icon: <FaHeartbeat className='text-3xl' />,
      title: 'الرعاية المتميزة',
      description: 'نقدم رعاية صحية شاملة ومتميزة لجميع المرضى',
    },
    {
      icon: <FaUsers className='text-3xl' />,
      title: 'فريق متخصص',
      description: 'طاقم طبي محترف وذو خبرة عالية في جميع التخصصات',
    },
    {
      icon: <FaAward className='text-3xl' />,
      title: 'الجودة والتميز',
      description: 'نلتزم بأعلى معايير الجودة في الخدمات الطبية',
    },
    {
      icon: <FaHospital className='text-3xl' />,
      title: 'التقنيات الحديثة',
      description: 'أحدث الأجهزة والتقنيات الطبية المتطورة',
    },
  ];

  const achievements = [
    'اعتماد من الهيئة العامة للاعتماد والرقابة الصحية',
    'شهادة الجودة ISO 9001',
    'أفضل مستشفى في المنطقة لعام 2023',
    'مركز تميز في جراحة القلب',
  ];

  return (
    <div>
      <section className='bg-gradient-hero text-white py-20'>
        <div className='container mx-auto px-4'>
          <h1 className='text-4xl md:text-5xl font-bold text-center mb-4'>
            عن مستشفى الصحة
          </h1>
          <p className='text-xl text-center text-gray-100 max-w-3xl mx-auto'>
            نحن ملتزمون بتقديم أفضل رعاية صحية للمرضى مع أحدث التقنيات الطبية
          </p>
        </div>
      </section>

      <section className='py-20'>
        <div className='container mx-auto px-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16'>
            <div>
              <h2 className='text-3xl font-bold text-gray-800 mb-6'>قصتنا</h2>
              <p className='text-gray-600 mb-4 text-lg leading-relaxed'>
                تأسس مستشفى الصحة عام 1998 بهدف تقديم رعاية صحية متميزة وشاملة
                للمرضى. على مدار أكثر من 25 عاماً أصبحنا من أبرز المؤسسات الطبية
                في المنطقة.
              </p>
              <p className='text-gray-600 mb-4 text-lg leading-relaxed'>
                نحن نؤمن بأن الصحة حق للجميع لذلك نعمل على تقديم خدمات طبية
                عالية الجودة بأسعار معقولة مع التركيز على راحة المرضى ورضاهم.
              </p>
              <p className='text-gray-600 text-lg leading-relaxed'>
                فريقنا الطبي يتكون من أكثر من 500 طبيب متخصص في مختلف التخصصات
                الطبية وهم على استعداد دائم لتقديم أفضل رعاية صحية ممكنة.
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]">
              <img 
                src="/Images/martha-dominguez-de-gouveia-nMyM7fxpokE-unsplash.jpg" 
                alt="Hospital Building" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/40 to-transparent flex items-end p-8">
                <div className='grid grid-cols-2 gap-6 w-full text-white'>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-accent-400 mb-1'>25+</div>
                    <div className='text-sm opacity-90'>سنة خبرة</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-accent-400 mb-1'>500+</div>
                    <div className='text-sm opacity-90'>طبيب متخصص</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-accent-400 mb-1'>50K+</div>
                    <div className='text-sm opacity-90'>مريض راضٍ</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-3xl font-bold text-accent-400 mb-1'>100+</div>
                    <div className='text-sm opacity-90'>تخصص طبي</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='py-20 bg-gray-50'>
        <div className='container mx-auto px-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
            <div className='bg-white p-8 rounded-lg shadow-md'>
              <h2 className='text-3xl font-bold text-gray-800 mb-6'>رؤيتنا</h2>
              <p className='text-gray-600 text-lg leading-relaxed'>
                أن نكون المستشفى الرائد في تقديم الرعاية الصحية المتميزة في المنطقة
                وأن نكون الخيار الأول للمرضى الذين يبحثون عن أفضل رعاية صحية.
              </p>
            </div>
            <div className='bg-white p-8 rounded-lg shadow-md'>
              <h2 className='text-3xl font-bold text-gray-800 mb-6'>رسالتنا</h2>
              <p className='text-gray-600 text-lg leading-relaxed'>
                تقديم رعاية صحية شاملة ومتميزة لجميع المرضى باستخدام أحدث التقنيات
                الطبية وأفضل الممارسات العالمية مع التركيز على راحة المرضى ورضاهم.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className='py-20'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>
              قيمنا
            </h2>
            <p className='text-gray-600 text-lg'>
              القيم التي نؤمن بها ونتعامل بها مع جميع مرضانا
            </p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
            {values.map((value, index) => (
              <div
                key={index}
                className='bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow'
              >
                <div className='text-primary-600 mb-4 flex justify-center'>
                  {value.icon}
                </div>
                <h3 className='text-xl font-bold text-gray-800 mb-3'>{value.title}</h3>
                <p className='text-gray-600'>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='py-20 bg-medical-light'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-12'>
            <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4'>
              إنجازاتنا
            </h2>
          </div>
          <div className='max-w-3xl mx-auto'>
            <div className='bg-white p-8 rounded-lg shadow-md'>
              <ul className='space-y-4'>
                {achievements.map((achievement, index) => (
                  <li key={index} className='flex items-start gap-3'>
                    <FaCheckCircle className='text-medical-teal text-xl mt-1 flex-shrink-0' />
                    <span className='text-gray-700 text-lg'>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
