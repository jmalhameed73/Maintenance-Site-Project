import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Award, Users, Factory, CheckCircle2 } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'رسالتنا',
    desc: 'تقديم حلول صيانة كهربائية صناعية موثوقة تضمن استمرارية تشغيل منشآت عملائنا، عبر فريق هندسي متخصص وأحدث التقنيات وأعلى معايير السلامة.',
  },
  {
    icon: Eye,
    title: 'رؤيتنا',
    desc: 'أن نكون الشريك الأول للصيانة الكهربائية الصناعية في المملكة، عبر التوسع في خدماتنا الرقمية والتنبؤية لتقليل الأعطال قبل وقوعها.',
  },
];

const capabilities = [
  'فريق مهندسين معتمدين في الصيانة الكهربائية الصناعية',
  'مختبر فحص واختبار مزود بأحدث الأجهزة',
  'أسطول متنقل مجهز للتدخل الطارئ 24/7',
  'نظام إدارة صيانة محوسب (CMMS) لكل عميل',
  'أرشيف رقمي كامل لتقارير الصيانة والفحص',
  'شراكات مع كبرى مصنعي المعدات الأصلية',
];

const standards = [
  { icon: ShieldCheck, label: 'أيزو 45001', sub: 'السلامة المهنية' },
  { icon: Award, label: 'أيزو 9001', sub: 'إدارة الجودة' },
  { icon: Factory, label: 'ساسو', sub: 'السلامة الصناعية' },
  { icon: Users, label: 'هيئة المهندسين', sub: 'اعتماد الكوادر' },
];

export function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/30762645/pexels-photo-30762645.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 to-slate-950" />
        </div>
        <div className="container-px relative mx-auto max-w-7xl py-20 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            عن المؤسسة
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl"
          >
            خبرة هندسية تُترجم إلى <span className="text-amber-400">موثوقية تشغيلية</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-lg text-slate-300"
          >
            منذ 2014 ونحن نخدم القطاع الصناعي بحلول صيانة كهربائية تجمع بين السرعة والدقة والسلامة.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-surface p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
                <v.icon className="h-7 w-7" />
              </div>
              <h2 className="mb-3 text-2xl font-bold text-white">{v.title}</h2>
              <p className="leading-relaxed text-slate-400">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="container-px mx-auto max-w-7xl py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="eyebrow">قدراتنا الهندسية</span>
              <h2 className="section-title mt-4">بنية تحتية تدعم موثوقيتك</h2>
              <p className="mt-4 text-slate-400">
                نمتلك البنية التحتية والكوادر المؤهلة لتقديم صيانة شاملة لأكثر المعدات الكهربائية الصناعية تعقيداً.
              </p>
              <ul className="mt-6 space-y-3">
                {capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-2xl border border-slate-800"
            >
              <img
                src="https://images.pexels.com/photos/28265032/pexels-photo-28265032.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="لوحات تحكم كهربائية صناعية"
                className="h-[400px] w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="mb-12 text-center">
          <span className="eyebrow">معايير الجودة والسلامة</span>
          <h2 className="section-title mt-4">التزام موثّق بكل معيار</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-surface group p-6 text-center transition-colors hover:border-amber-500/40"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-950">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-white">{s.label}</h3>
              <p className="mt-1 text-sm text-slate-400">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
