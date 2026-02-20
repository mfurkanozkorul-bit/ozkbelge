const STORAGE_KEY = 'edusatis-data-v2';

const defaultData = {
  site: {
    brand: 'EduSatış',
    registrationLabel: '2026 Dönemi Kayıtları Açıldı',
    heroTitle: 'Eğitim Satış Platformu: Kariyerini Bir Üst Seviyeye Taşı',
    heroDescription:
      'Yazılım, veri, tasarım ve dijital pazarlama alanında uygulamalı eğitimler. Her eğitim kartından form veya WhatsApp ile anında başvuru yapabilirsin.',
    footer: '© 2026 EduSatış. Tüm hakları saklıdır.',
    whatsappNumber: '905551112233'
  },
  stats: [
    { value: '12K+', label: 'Toplam Mezun' },
    { value: '94%', label: 'Memnuniyet Oranı' },
    { value: '45+', label: 'Eğitim Programı' },
    { value: '7/24', label: 'Mentor Desteği' }
  ],
  features: {
    title: 'Neden EduSatış?',
    description:
      'Gelişmiş eğitim satış deneyimi: otomatik hatırlatmalar, danışman eşleştirme, canlı destek ve başvuru dönüş takibi tek platformda.',
    list: [
      'Danışman atamalı başvuru süreci',
      'Kurumsal ekipler için toplu kayıt seçenekleri',
      'Ön değerlendirme ve seviyeye göre sınıf yerleşimi',
      'Form + WhatsApp ile çift kanallı hızlı iletişim'
    ]
  },
  courses: [
    {
      id: 'course-1',
      badge: 'Yeni',
      title: 'Full-Stack Web Geliştirme',
      description: 'React, Node.js ve PostgreSQL ile sıfırdan proje bazlı eğitim.',
      duration: '16 Hafta',
      mode: 'Canlı + Kayıt',
      certificate: 'Sertifikalı',
      category: 'yazilim',
      image:
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'course-2',
      badge: 'Popüler',
      title: 'UI/UX Tasarım Uzmanlığı',
      description: 'Figma, kullanıcı araştırması ve prototipleme ile profesyonel portföy üretimi.',
      duration: '12 Hafta',
      mode: 'Canlı Atölye',
      certificate: 'Mentorluk',
      category: 'tasarim',
      image:
        'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'course-3',
      badge: 'Kurumsal',
      title: 'Dijital Pazarlama Liderliği',
      description: 'SEO, performans reklamcılığı ve growth stratejileri ile satış odaklı program.',
      duration: '10 Hafta',
      mode: 'Vaka Analizi',
      certificate: 'Canlı Q&A',
      category: 'pazarlama',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80'
    }
  ]
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seeded = deepClone(defaultData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      ...deepClone(defaultData),
      ...parsed,
      site: { ...deepClone(defaultData.site), ...(parsed.site || {}) },
      features: { ...deepClone(defaultData.features), ...(parsed.features || {}) },
      stats: parsed.stats?.length ? parsed.stats : deepClone(defaultData.stats),
      courses: parsed.courses?.length ? parsed.courses : deepClone(defaultData.courses)
    };
  } catch (_error) {
    const reset = deepClone(defaultData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reset));
    return reset;
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function createWhatsAppLink(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
