import type { Dictionary } from './types';

// Source: copy/copy-ar.md. Keep in sync with that file (npm run check:copy).
export const ar: Dictionary = {
  meta: {
    title: 'هاوس بريس — كونسيرج خاص في مصر',
    description:
      'طائرات خاصة، طائرات هليكوبتر، سائقون خاصون، مواكب، فنادق وفلل، يخوت والصحراء. اتصال واحد، بلا حدود.',
  },
  whatsappInterest: 'مرحبًا هاوس بريس، أودّ الاستفسار عن: {item}',
  nav: { home: 'الرئيسية', house: 'من نحن', services: 'الخدمات', journeys: 'الرحلات', menu: 'القائمة', close: 'إغلاق', next: 'التالي', discover: 'اكتشف' },
  cover: { label: 'كونسيرج خاص · مصر' },
  manifesto: {
    heading: 'للقلّة الذين / يتوقعون *كل شيء.*',
    line: 'بيت واحد · اتصال واحد · بلا حدود',
  },
  about: {
    eyebrow: 'صديقك الخاص في مصر',
    heading: 'لسنا / *للجميع.*',
    paragraphs: [
      'هاوس بريس خدمة كونسيرج خاصة في مصر. عن قصد، نستقبل عددًا محدودًا من الضيوف في كل مرة.',
      'نتولّى رحلات المشاهير والفنانين وكبار الشخصيات. معنا تصبح مصر بيتكم: اتصال واحد، وكل شيء جاهز.',
      'اعتبرونا صديقكم الموثوق في مصر. أي طلب، في أي وقت، وبسرّية تامة.',
    ],
  },
  host: {
    eyebrow: 'مضيفك الخاص',
    heading: 'أنت تحلم. / *ونحن نُنفّذ.*',
    withYou: { title: 'معك دائمًا', text: 'من لحظة الوصول حتى الوداع، في كل خطوة من رحلتك.' },
    sos: { title: 'خط النجدة', text: 'على بُعد اتصال أو رسالة، على مدار الساعة. *وكل شيء يُنجز في دقائق.*' },
  },
  index: {
    eyebrow: 'كل الخيارات، بيت واحد',
    heading: 'كل شيء، / *بين أيدينا.*',
    items: {
      jets: { number: '٠١', title: 'طائرات خاصة' },
      helicopters: { number: '٠٢', title: 'طائرات هليكوبتر' },
      chauffeur: { number: '٠٣', title: 'سائقون خاصون' },
      convoys: { number: '٠٤', title: 'المواكب' },
      stays: { number: '٠٥', title: 'فنادق وفلل' },
      yacht: { number: '٠٦', title: 'اليخوت' },
      desert: { number: '٠٧', title: 'الصحراء' },
      afterdark: { number: '٠٨', title: 'بعد الغروب' },
    },
  },
  services: {
    jets: {
      number: '٠١',
      title: 'طائرات *خاصة*',
      lines: ['رحلات خاصة إلى أي وجهة', 'صالة كبار الزوار', 'إجراءات سريعة ذهابًا وإيابًا'],
    },
    helicopters: {
      number: '٠٢',
      title: '*طائرات هليكوبتر*',
      lines: ['من المدينة إلى الساحل', 'تنقلات إلى الصحراء', 'جولات جوية'],
    },
    chauffeur: {
      number: '٠٣',
      title: 'سائقون / *خاصون*',
      lines: ['رولز رويس ومايباخ وغيرها', 'ليلًا ونهارًا', 'استقبال عند باب الطائرة'],
    },
    convoys: {
      number: '٠٤',
      title: '*المواكب*',
      lines: ['أساطيل مايباخ', 'الفئة G والفئة V من مرسيدس', 'فعاليات ووفود', 'أي حجم · أي تشكيل'],
    },
    stays: {
      number: '٠٥',
      title: 'فنادق *وفلل*',
      lines: ['فنادق خمس نجوم · فلل خاصة · منازل بطاقم كامل'],
    },
    yacht: {
      number: '٠٦',
      title: '*اليخوت*',
      lines: ['كل الأحجام', 'كل السواحل', 'طاقم وطاهٍ خاص'],
    },
    desert: {
      number: '٠٧',
      title: '*الصحراء*',
      lines: ['خيول عربية · سيارات الكثبان · عشاء تحت النجوم'],
    },
    afterdark: {
      number: '٠٨',
      title: 'بعد / *الغروب*',
      lines: ['مطاعم راقية', 'أسطح ولاونجات', 'مناسبات خاصة'],
    },
  },
  choose: {
    eyebrow: 'رحلتك',
    heading: 'اختر *رحلتك.*',
    line: 'اختر وجهتك  ·  تواصل معنا',
    options: {
      discover: { numeral: '١', title: 'اكتشف مصر', subtitle: 'القاهرة والجيزة وما بعدها' },
      gouna: { numeral: '٢', title: 'الجونة', subtitle: 'بحيرات ومارينا' },
      hurghada: { numeral: '٣', title: 'الغردقة', subtitle: 'البحر الأحمر والجزر' },
      northcoast: { numeral: '٤', title: 'الساحل الشمالي', subtitle: 'فلل صيفية على البحر' },
      events: { numeral: '٥', title: 'الفعاليات', subtitle: 'مواكب ووفود' },
      measure: { numeral: '٦', title: 'حسب الطلب', subtitle: 'أخبرنا بحلمك' },
    },
  },
  closing: { heading: 'تواصل معنا' },
};
