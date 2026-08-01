import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'م. عبدالله الرشيد',
    role: 'مدير العمليات - مصنع الجزيرة للبلاستيك',
    text: 'استجابة سريعة واحترافية عالية. أصلحوا مولداً تعطل في منتصف الليل خلال ساعتين وأنقذوا خط الإنتاج من توقف مكلف.',
    rating: 5,
  },
  {
    name: 'م. نورة الحربي',
    role: 'مهندسة كهرباء - شركة الإسمنت الوطنية',
    text: 'عقد الصيانة السنوي معهم وفّر علينا الكثير. التقارير الدورية احترافية والفريق ملتزم بالمواعيد.',
    rating: 5,
  },
  {
    name: 'م. فهد الدوسري',
    role: 'مدير الصيانة - مجمع المدينة الصناعي',
    text: 'صيانة المحولات كانت دقيقة وموثقة. استخدموا قطع غيار أصلية وقدموا ضماناً حقيقياً. أنصح بهم بشدة.',
    rating: 5,
  },
];

const clients = [
  'مصنع الجزيرة',
  'الإسمنت الوطنية',
  'مجمع المدينة',
  'البتروكيماويات المتقدمة',
  'صناعات الخليج',
  'المعادن الوطنية',
];

export function Testimonials() {
  return (
    <section className="container-px mx-auto max-w-7xl py-20">
      <div className="mb-12 text-center">
        <span className="eyebrow">آراء عملائنا</span>
        <h2 className="section-title mt-4">يثقون بنا في أصعب اللحظات</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          أكثر من 120 منشأة صناعية تعتمد على خدماتنا للحفاظ على استمرارية تشغيلها.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-surface relative p-6"
          >
            <Quote className="absolute left-6 top-6 h-10 w-10 text-amber-500/20" />
            <div className="relative">
              <div className="mb-4 flex gap-1 text-amber-400">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-slate-300">"{t.text}"</p>
              <div className="flex items-center gap-3 border-t border-slate-800 pt-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-amber-600 text-sm font-bold text-slate-950">
                  {t.name.charAt(2)}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-14">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-widest text-slate-500">
          شركاء النجاح
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((c) => (
            <div
              key={c}
              className="flex h-16 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 text-sm font-bold text-slate-400 transition-colors hover:border-amber-500/40 hover:text-amber-400"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
