import { useMemo, useState } from 'react'

const WHATSAPP_NUMBER = '201017238942'

type Template = {
  id: string
  name: string
  niche: string
  price: number
  desc: string
  icon: string
  gradient: string
  headline: string
  features: string[]
}

const NICHES = [
  'مطعم',
  'عيادة/طبيب',
  'عقارات',
  'جيم',
  'صالون تجميل',
  'منتج واحد (COD)',
  'كورس/مدرب',
  'خدمات منزلية',
] as const

const TEMPLATES: Template[] = [
  {
    id: 'taste',
    name: 'مذاق',
    niche: 'مطعم',
    price: 1500,
    desc: 'قائمة طعام واضحة، صور الأطباق، وزر طلب سريع على واتساب.',
    icon: '🍽️',
    gradient: 'from-orange-500 via-amber-500 to-red-500',
    headline: 'أكل بيتي بطعم أصيل',
    features: ['قائمة الطعام بالأسعار', 'زر طلب واتساب', 'مواعيد العمل والموقع'],
  },
  {
    id: 'clinic',
    name: 'عيادتي',
    niche: 'عيادة/طبيب',
    price: 1500,
    desc: 'تعريف بالطبيب والخدمات، وزر حجز موعد يوصلك على واتساب.',
    icon: '🩺',
    gradient: 'from-teal-500 via-emerald-500 to-cyan-600',
    headline: 'صحتك أولاً، والحجز أسهل',
    features: ['خدمات العيادة', 'حجز موعد سريع', 'عنوان العيادة ومواعيدها'],
  },
  {
    id: 'estate',
    name: 'عقاري',
    niche: 'عقارات',
    price: 1500,
    desc: 'عرض الوحدات المتاحة بالأسعار والمساحات، وتواصل مباشر مع الوسيط.',
    icon: '🏠',
    gradient: 'from-blue-600 via-indigo-500 to-violet-600',
    headline: 'بيتك الجديد يبدأ من هنا',
    features: ['وحدات متاحة بالأسعار', 'فلترة حسب المساحة', 'تواصل مباشر'],
  },
  {
    id: 'gym',
    name: 'لياقتي',
    niche: 'جيم',
    price: 1500,
    desc: 'باقات الاشتراك وجدول الحصص، وزر اشترك الآن يوصلك على واتساب.',
    icon: '💪',
    gradient: 'from-slate-800 via-slate-700 to-zinc-900',
    headline: 'ابدأ رحلة لياقتك اليوم',
    features: ['باقات الاشتراك', 'جدول الحصص', 'فريق المدربين'],
  },
  {
    id: 'salon',
    name: 'أناقتي',
    niche: 'صالون تجميل',
    price: 1500,
    desc: 'خدمات الصالون وأسعارها، وحجز موعدك في دقيقة واحدة.',
    icon: '💅',
    gradient: 'from-pink-500 via-rose-500 to-fuchsia-500',
    headline: 'أناقتك تستاهل الأفضل',
    features: ['الخدمات والأسعار', 'حجز موعد', 'آراء العميلات'],
  },
  {
    id: 'product',
    name: 'منتجي',
    niche: 'منتج واحد (COD)',
    price: 1500,
    desc: 'صفحة منتج واحد بفيديو وصور، ونموذج طلب بالدفع عند الاستلام.',
    icon: '📦',
    gradient: 'from-amber-500 via-yellow-500 to-orange-600',
    headline: 'اطلب الآن وادفع عند الاستلام',
    features: ['عرض المنتج ومميزاته', 'نموذج طلب سريع', 'الدفع عند الاستلام'],
  },
  {
    id: 'coach',
    name: 'مدربي',
    niche: 'كورس/مدرب',
    price: 1500,
    desc: 'تفاصيل الكورس ومحاوره، وزر تسجيل يوصلك ببيانات الطالب.',
    icon: '🎓',
    gradient: 'from-violet-600 via-purple-500 to-indigo-600',
    headline: 'تعلّم مهارة جديدة من بيتك',
    features: ['محاور الكورس', 'من هو المدرب؟', 'تسجيل فوري'],
  },
  {
    id: 'home',
    name: 'بيتي',
    niche: 'خدمات منزلية',
    price: 1500,
    desc: 'سباكة وكهرباء وتنظيف — اطلب الخدمة وحدد موعدك من الصفحة.',
    icon: '🔧',
    gradient: 'from-cyan-600 via-sky-500 to-blue-600',
    headline: 'خدمة بيتك في نفس اليوم',
    features: ['الخدمات والأسعار', 'اطلب خدمة الآن', 'فنيون معتمدون'],
  },
]

const COLOURS = [
  { name: 'أخضر', hex: '#059669' },
  { name: 'أزرق', hex: '#2563eb' },
  { name: 'بنفسجي', hex: '#7c3aed' },
  { name: 'برتقالي', hex: '#ea580c' },
  { name: 'وردي', hex: '#db2777' },
]

type Pack = { id: string; name: string; price: number; features: string[]; delivery: string; popular?: boolean }

const PACKS: Pack[] = [
  {
    id: 'ready',
    name: 'جاهزة',
    price: 1500,
    delivery: 'تسليم خلال 48 ساعة',
    features: ['قالب جاهز من الكتالوج', 'اسم نشاطك وألوانك', 'زر واتساب للطلبات', 'تسليم خلال 48 ساعة'],
  },
  {
    id: 'custom',
    name: 'مخصصة',
    price: 3500,
    delivery: 'تسليم خلال 72 ساعة',
    popular: true,
    features: [
      'كل مميزات باقة جاهزة',
      'كتابة نصوص عربية لصفحتك',
      'صورك أنت بدل الصور الافتراضية',
      'نموذج تواصل داخل الصفحة',
      'سيو أساسي (ظهور أفضل في جوجل)',
      'تسليم خلال 72 ساعة',
    ],
  },
  {
    id: 'business',
    name: 'أعمال',
    price: 7500,
    delivery: 'تسليم خلال 7 أيام',
    features: [
      '3 صفحات (رئيسية + صفحتان)',
      'دومين خاص بنشاطك',
      'إعداد الاستضافة',
      'تحديثات شهرية لمدة 3 شهور',
    ],
  },
]

const FAQS = [
  {
    q: 'هل الصفحة ملكي؟',
    a: 'نعم، الصفحة ملكك بالكامل. نجهزها باسم نشاطك ومحتواك، وتستطيع طلب نقلها أو تعديلها في أي وقت.',
  },
  {
    q: 'هل أحتاج استضافة أو دومين؟',
    a: 'في باقتي «جاهزة» و«مخصصة» نستضيف الصفحة لك ولا تحتاج أي شيء. أما باقة «أعمال» فتشمل دومين خاص بك وإعداد الاستضافة.',
  },
  {
    q: 'كيف أدفع؟',
    a: 'الدفع عند الطلب عبر تحويل بنكي أو محفظة كاش. التفاصيل النهائية تُتفق عليها معك على واتساب قبل بدء التنفيذ، ولا نطلب أي دفع قبل تأكيد طلبك.',
  },
  {
    q: 'كم يستغرق التسليم؟',
    a: 'القالب الجاهز يُسلَّم خلال 48 ساعة من تأكيد الطلب والبيانات. الباقة المخصصة خلال 72 ساعة، وباقة الأعمال خلال 7 أيام.',
  },
  {
    q: 'هل يمكن تعديل الصفحة لاحقًا؟',
    a: 'نعم. التعديلات البسيطة مثل تغيير رقم الهاتف أو الأسعار متاحة بعد التسليم، والتحديثات الكبيرة تُتفق عليها حسب حجمها. باقة «أعمال» تشمل تحديثات شهرية لمدة 3 شهور.',
  },
]

const EGYPT_MOBILE = /^01[0125][0-9]{8}$/

function formatEGP(n: number) {
  return n.toLocaleString('en-US') + ' ج.م'
}

function bgStyle(hex: string) {
  return { backgroundColor: hex }
}

export default function App() {
  const [filter, setFilter] = useState<string>('الكل')
  const [preview, setPreview] = useState<Template | null>(null)
  const [selectedPack, setSelectedPack] = useState<string>('ready')
  const [businessName, setBusinessName] = useState('')
  const [niche, setNiche] = useState<string>(NICHES[0])
  const [whatsapp, setWhatsapp] = useState('')
  const [templateId, setTemplateId] = useState<string>(TEMPLATES[0].id)
  const [colour, setColour] = useState(COLOURS[0])
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<{ name?: string; whatsapp?: string }>({})
  const [order, setOrder] = useState<null | {
    businessName: string
    niche: string
    whatsapp: string
    template: string
    pack: string
    colour: string
    notes: string
    date: string
  }>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const filtered = useMemo(
    () => (filter === 'الكل' ? TEMPLATES : TEMPLATES.filter((t) => t.niche === filter)),
    [filter],
  )

  const selectedTemplate = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0]
  const selectedPackObj = PACKS.find((p) => p.id === selectedPack) ?? PACKS[0]

  function orderTemplate(t: Template) {
    setTemplateId(t.id)
    setNiche(t.niche)
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }

  function orderPack(p: Pack) {
    setSelectedPack(p.id)
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }

  function submitOrder(e: React.FormEvent) {
    e.preventDefault()
    const errs: { name?: string; whatsapp?: string } = {}
    if (!businessName.trim()) errs.name = 'اكتب اسم النشاط من فضلك.'
    const digits = whatsapp.replace(/[^0-9]/g, '')
    if (!digits) errs.whatsapp = 'اكتب رقم واتساب من فضلك.'
    else if (!EGYPT_MOBILE.test(digits)) errs.whatsapp = 'رقم غير صحيح — اكتب رقم موبايل مصري يبدأ بـ 01 ويتكون من 11 رقمًا (مثال: 01012345678).'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    const newOrder = {
      businessName: businessName.trim(),
      niche,
      whatsapp: digits,
      template: selectedTemplate.name,
      pack: selectedPackObj.name,
      colour: colour.name,
      notes: notes.trim(),
      date: new Date().toISOString(),
    }
    try {
      const prev = JSON.parse(localStorage.getItem('safhati-orders') ?? '[]') as unknown[]
      prev.push(newOrder)
      localStorage.setItem('safhati-orders', JSON.stringify(prev))
    } catch {
      // التخزين المحلي غير متاح — نكمل عرض رسالة النجاح بدون حفظ
    }
    setOrder(newOrder)
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }

  function resetOrder() {
    setOrder(null)
    setBusinessName('')
    setNiche(NICHES[0])
    setWhatsapp('')
    setTemplateId(TEMPLATES[0].id)
    setColour(COLOURS[0])
    setNotes('')
    setErrors({})
    setSelectedPack('ready')
  }

  const waText = order
    ? encodeURIComponent(
        `طلب جديد من صفحتي\n` +
          `اسم النشاط: ${order.businessName}\n` +
          `نوع النشاط: ${order.niche}\n` +
          `القالب: ${order.template}\n` +
          `الباقة: ${order.pack} (${formatEGP(selectedPackObj.price)})\n` +
          `اللون: ${order.colour}\n` +
          `رقم واتساب العميل: ${order.whatsapp}` +
          (order.notes ? `\nملاحظات: ${order.notes}` : ''),
      )
    : ''

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-2xl font-black text-white">ص</span>
            <span className="text-2xl font-black text-slate-900">صفحتي</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-bold text-slate-600 md:flex">
            <a href="#templates" className="hover:text-emerald-700">القوالب</a>
            <a href="#pricing" className="hover:text-emerald-700">الأسعار</a>
            <a href="#how" className="hover:text-emerald-700">كيف نعمل</a>
            <a href="#faq" className="hover:text-emerald-700">الأسئلة</a>
          </nav>
          <a href="#order" className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white shadow hover:bg-emerald-700">
            اطلب صفحتك
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="bg-gradient-to-b from-emerald-50 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-24">
          <p className="mb-4 inline-block rounded-full bg-emerald-100 px-4 py-1 text-sm font-bold text-emerald-800">
            صفحات هبوط عربية جاهزة للأنشطة الصغيرة
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            صفحتك الجاهزة في <span className="text-emerald-600">48 ساعة</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            اختار قالبًا جاهزًا يناسب نشاطك، ابعت بياناتك، واستلم صفحة عربية احترافية
            تعرض خدماتك وتستقبل طلبات عملائك على واتساب — بدون تصميم من الصفر وبدون انتظار أسابيع.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#templates" className="rounded-full bg-emerald-600 px-8 py-3.5 font-extrabold text-white shadow-lg hover:bg-emerald-700">
              تصفح القوالب
            </a>
            <a href="#pricing" className="rounded-full border-2 border-slate-300 bg-white px-8 py-3.5 font-extrabold text-slate-800 hover:border-emerald-600 hover:text-emerald-700">
              شوف الأسعار
            </a>
          </div>
          <p className="mx-auto mt-8 max-w-2xl rounded-2xl border border-emerald-200 bg-white px-5 py-3 text-sm leading-relaxed text-slate-600">
            في مصر حوالي <strong className="text-slate-900">3.858 مليون</strong> منشأة صغيرة ومتوسطة
            ومتناهية الصغر — والسوق يحتاج صفحات عربية سريعة توصل كل نشاط لعملائه.
            <span className="block text-xs text-slate-400">المصدر: البنك المركزي المصري، 2026</span>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-black">كيف نعمل؟</h2>
        <p className="mt-2 text-center text-slate-600">ثلاث خطوات فقط تفصلك عن صفحتك</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { n: '1', t: 'اختار القالب', d: 'تصفح كتالوج القوالب واختار القالب المناسب لنشاطك ولونك المفضل.' },
            { n: '2', t: 'ابعت بياناتك', d: 'املأ نموذج الطلب: اسم نشاطك، نوعه، ورقم واتسابك — ويوصلنا طلبك فورًا.' },
            { n: '3', t: 'استلم صفحتك خلال 48 ساعة', d: 'نجهز صفحتك باسمك وألوانك ومحتواك، ونرسل لك الرابط جاهزًا للنشر.' },
          ].map((s) => (
            <div key={s.n} className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-2xl font-black text-white">{s.n}</span>
              <h3 className="mt-4 text-xl font-extrabold">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-black">قوالب جاهزة لكل نشاط</h2>
          <p className="mt-2 text-center text-slate-600">كل قالب بسعر باقة «جاهزة» — {formatEGP(1500)} — ويُسلَّم خلال 48 ساعة</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['الكل', ...NICHES].map((n) => (
              <button
                key={n}
                onClick={() => setFilter(n)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  filter === n ? 'bg-emerald-600 text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((t) => (
              <article key={t.id} className="fade-up overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
                <div className={`flex h-40 flex-col items-center justify-center bg-gradient-to-br ${t.gradient} text-white`}>
                  <span className="text-5xl">{t.icon}</span>
                  <span className="mt-2 text-2xl font-black">{t.name}</span>
                  <span className="text-sm opacity-90">{t.niche}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold">{t.name}</h3>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-extrabold text-emerald-800">{formatEGP(t.price)}</span>
                  </div>
                  <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-600">{t.desc}</p>
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => setPreview(t)} className="flex-1 rounded-full border-2 border-slate-300 bg-white py-2 text-sm font-extrabold text-slate-800 hover:border-emerald-600 hover:text-emerald-700">
                      معاينة
                    </button>
                    <button onClick={() => orderTemplate(t)} className="flex-1 rounded-full bg-emerald-600 py-2 text-sm font-extrabold text-white hover:bg-emerald-700">
                      اطلبها
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && <p className="mt-8 text-center text-slate-500">لا توجد قوالب في هذا التصنيف حاليًا.</p>}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-black">أسعار الإطلاق</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-600">
          أسعار واضحة من البداية. للمقارنة: المستقلون عالميًا يتقاضون وسيطًا يقارب 800 دولار
          لصفحة هبوط واحدة (قوائم Dribbble، نوفمبر 2026).
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PACKS.map((p) => (
            <div
              key={p.id}
              className={`relative rounded-3xl border-2 bg-white p-6 shadow-sm ${p.popular ? 'border-emerald-600 shadow-lg' : 'border-slate-200'}`}
            >
              {p.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">الأكثر طلبًا</span>
              )}
              <h3 className="text-xl font-extrabold">{p.name}</h3>
              <p className="mt-3">
                <span className="text-4xl font-black">{p.price.toLocaleString('en-US')}</span>{' '}
                <span className="font-bold text-slate-600">ج.م</span>
              </p>
              <p className="mt-1 text-sm font-bold text-emerald-700">{p.delivery}</p>
              <ul className="mt-5 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                    <span className="mt-0.5 text-emerald-600">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => orderPack(p)}
                className={`mt-6 w-full rounded-full py-3 font-extrabold text-white ${p.popular ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-800 hover:bg-slate-900'}`}
              >
                اطلب باقة {p.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Order form */}
      <section id="order" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-black">اطلب صفحتك</h2>
          <p className="mt-2 text-center text-slate-600">املأ البيانات وسيصلنا طلبك على واتساب — بدون دفع مقدم</p>

          {order ? (
            <div className="fade-up mx-auto mt-10 max-w-2xl rounded-3xl border-2 border-emerald-500 bg-emerald-50 p-8 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-3xl text-white">✓</span>
              <h3 className="mt-4 text-2xl font-black text-emerald-900">تم استلام طلبك بنجاح!</h3>
              <p className="mt-2 text-slate-700">حفظنا طلبك، وكل ما تبقى خطوة واحدة: أكّد الطلب معنا على واتساب.</p>
              <div className="mt-6 rounded-2xl bg-white p-5 text-right text-sm leading-loose shadow-sm">
                <p><strong>اسم النشاط:</strong> {order.businessName}</p>
                <p><strong>نوع النشاط:</strong> {order.niche}</p>
                <p><strong>القالب:</strong> {order.template}</p>
                <p><strong>الباقة:</strong> {order.pack} — {formatEGP(selectedPackObj.price)}</p>
                <p><strong>اللون:</strong> {order.colour}</p>
                <p><strong>رقم واتساب:</strong> <span dir="ltr">{order.whatsapp}</span></p>
                {order.notes && <p><strong>ملاحظات:</strong> {order.notes}</p>}
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block rounded-full bg-green-600 px-8 py-3.5 font-extrabold text-white shadow-lg hover:bg-green-700"
              >
                أكمل الطلب على واتساب
              </a>
              <button onClick={resetOrder} className="mt-4 block w-full rounded-full border-2 border-slate-300 bg-white py-3 font-extrabold text-slate-800 hover:border-emerald-600 hover:text-emerald-700">
                طلب جديد
              </button>
            </div>
          ) : (
            <div className="mx-auto mt-10 grid max-w-4xl gap-8 md:grid-cols-5">
              <form onSubmit={submitOrder} noValidate className="space-y-5 rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm md:col-span-3">
                <div>
                  <label htmlFor="biz" className="mb-1 block font-bold">اسم النشاط *</label>
                  <input
                    id="biz"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="مثال: مطعم بيت المشاوي"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                  />
                  {errors.name && <p className="mt-1 text-sm font-bold text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="niche" className="mb-1 block font-bold">نوع النشاط</label>
                  <select
                    id="niche"
                    value={niche}
                    onChange={(e) => { setNiche(e.target.value); const t = TEMPLATES.find((x) => x.niche === e.target.value); if (t) setTemplateId(t.id) }}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                  >
                    {NICHES.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="wa" className="mb-1 block font-bold">رقم واتساب العميل *</label>
                  <input
                    id="wa"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="01012345678"
                    inputMode="tel"
                    dir="ltr"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-left outline-none focus:border-emerald-600"
                  />
                  {errors.whatsapp && <p className="mt-1 text-sm font-bold text-red-600">{errors.whatsapp}</p>}
                </div>
                <div>
                  <label htmlFor="tpl" className="mb-1 block font-bold">اختيار القالب</label>
                  <select
                    id="tpl"
                    value={templateId}
                    onChange={(e) => { setTemplateId(e.target.value); const t = TEMPLATES.find((x) => x.id === e.target.value); if (t) setNiche(t.niche) }}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                  >
                    {TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.name} — {t.niche} ({formatEGP(t.price)})</option>)}
                  </select>
                </div>
                <div>
                  <span className="mb-2 block font-bold">اختيار اللون</span>
                  <div className="flex gap-3">
                    {COLOURS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setColour(c)}
                        aria-label={`اللون ${c.name}`}
                        title={c.name}
                        className={`flex h-11 w-11 items-center justify-center rounded-full text-white transition ${colour.hex === c.hex ? 'ring-4 ring-slate-300 ring-offset-2' : ''}`}
                        style={bgStyle(c.hex)}
                      >
                        {colour.hex === c.hex ? '✓' : ''}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">اللون المختار: <strong>{colour.name}</strong></p>
                </div>
                <div>
                  <label htmlFor="notes" className="mb-1 block font-bold">ملاحظات (اختياري)</label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="أي تفاصيل إضافية عن نشاطك أو صفحتك..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <span className="mb-2 block font-bold">الباقة المختارة</span>
                  <div className="flex flex-wrap gap-2">
                    {PACKS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPack(p.id)}
                        className={`rounded-full px-4 py-2 text-sm font-bold ${selectedPack === p.id ? 'text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300'}`}
                        style={selectedPack === p.id ? bgStyle(colour.hex) : undefined}
                      >
                        {p.name} — {formatEGP(p.price)}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full py-3.5 text-lg font-extrabold text-white shadow-lg transition hover:brightness-110"
                  style={bgStyle(colour.hex)}
                >
                  إرسال الطلب
                </button>
                <p className="text-center text-xs text-slate-500">بإرسالك الطلب أنت توافق على أن نتواصل معك على واتساب لتأكيد التفاصيل.</p>
              </form>

              {/* Live preview of the chosen template with chosen colour */}
              <div className="md:col-span-2">
                <div className="sticky top-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                  <div className="px-5 py-3 text-sm font-bold text-slate-500">معاينة سريعة لاختيارك</div>
                  <div className={`flex h-36 flex-col items-center justify-center bg-gradient-to-br ${selectedTemplate.gradient} text-white`}>
                    <span className="text-4xl">{selectedTemplate.icon}</span>
                    <span className="mt-1 text-xl font-black">{businessName.trim() || selectedTemplate.name}</span>
                    <span className="text-sm opacity-90">{selectedTemplate.headline}</span>
                  </div>
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-3/4 rounded bg-slate-200" />
                    <div className="h-3 w-1/2 rounded bg-slate-200" />
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {selectedTemplate.features.map((f) => (
                        <div key={f} className="rounded-xl bg-slate-100 p-2 text-center text-[11px] font-bold leading-snug text-slate-600">{f}</div>
                      ))}
                    </div>
                    <div
                      className="mt-2 rounded-full py-2.5 text-center font-extrabold text-white"
                      style={bgStyle(colour.hex)}
                    >
                      تواصل واتساب
                    </div>
                    <p className="text-center text-xs text-slate-500">
                      القالب: {selectedTemplate.name} • الباقة: {selectedPackObj.name} ({formatEGP(selectedPackObj.price)})
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-center text-3xl font-black">الأسئلة الشائعة</h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between px-5 py-4 text-right font-extrabold">
                {f.q}
                <span className="text-xl text-emerald-600">{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <p className="border-t border-slate-100 px-5 py-4 leading-relaxed text-slate-600">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-10 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-2xl font-black text-white">صفحتي</p>
          <p className="mt-2 text-sm">صفحات هبوط عربية جاهزة للأنشطة الصغيرة في مصر والخليج — اختار قالبك واستلم صفحتك خلال 48 ساعة.</p>
          <p className="mt-1 text-xs text-slate-400">مصدر رقم المنشآت: البنك المركزي المصري 2026</p>
        </div>
      </footer>

      {/* Preview modal */}
      {preview && (
        <div className="fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setPreview(null)}>
          <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className={`flex h-48 flex-col items-center justify-center bg-gradient-to-br ${preview.gradient} px-6 text-center text-white`}>
              <span className="text-6xl">{preview.icon}</span>
              <span className="mt-2 text-3xl font-black">{preview.name}</span>
              <span className="text-lg font-bold opacity-95">{preview.headline}</span>
            </div>
            <div className="space-y-3 p-6">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-500">{preview.niche}</span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 font-extrabold text-emerald-800">{formatEGP(preview.price)}</span>
              </div>
              <p className="leading-relaxed text-slate-600">{preview.desc}</p>
              <div className="grid grid-cols-3 gap-2">
                {preview.features.map((f) => (
                  <div key={f} className="rounded-xl bg-slate-100 p-3 text-center text-xs font-bold leading-snug text-slate-700">{f}</div>
                ))}
              </div>
              <div className={`rounded-full py-3 text-center font-extrabold text-white bg-gradient-to-l ${preview.gradient}`}>
                زر واتساب — مثال على شكل الصفحة
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => { const t = preview; setPreview(null); orderTemplate(t) }}
                  className="flex-1 rounded-full bg-emerald-600 py-3 font-extrabold text-white hover:bg-emerald-700"
                >
                  اطلب هذا القالب
                </button>
                <button onClick={() => setPreview(null)} className="flex-1 rounded-full border-2 border-slate-300 py-3 font-extrabold text-slate-800 hover:border-slate-400">
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
