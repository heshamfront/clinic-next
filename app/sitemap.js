export default function sitemap() {
  const baseUrl = 'https://your-domain.com'; // استبدل هذا بالرابط الفعلي لموقعك

  const routes = [
    '',
    '/about',
    '/services',
    '/doctors',
    '/appointment',
    '/blog',
    '/contact',
    '/faq',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}

