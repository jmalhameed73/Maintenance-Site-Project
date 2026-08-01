import { motion } from 'framer-motion';
import { Clock, BadgeCheck, ShieldCheck, HardHat } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'سرعة الاستجابة',
    desc: 'فريق طوارئ جاهز للتدخل خلال 60 دقيقة من بلاغك، على مدار الساعة طوال أيام الأسبوع.',
  },
  {
    icon: BadgeCheck,
    title: 'قطع غيار أصلية',
    desc: 'نستخدم قطع غيار أصلية معتمدة من الشركات المصنعة لضمان أداء موثوق وعمر أطول للمعدات.',
  },
  {
    icon: ShieldCheck,
    title: 'ضمان على الصيانة',
    desc: 'جميع أعمال الصيانة مغطاة بضمان موثق يصل إلى 12 شهراً على قطع الغيار واليد العاملة.',
  },
  {
    icon: HardHat,
    title: 'ضباط سلامة معتمدين',
    desc: 'فريق سلامة معتمد يشرف على كل موقع عمل لضمان الالتزام الكامل بإجراءات السلامة الصناعية.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden border-y border-slate-800 bg-slate-900/40">
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-50" />
      <div className="container-px relative mx-auto max-w-7xl py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">لماذا نحن</span>
            <h2 className="section-title mt-4">موثوقية صناعية لا تُساوم عليها</h2>
            <p className="mt-4 max-w-xl text-slate-400">
              نُدرك أن كل دقيقة توقف تكلّفك. لذلك صُممت عملياتنا حول السرعة، الجودة، والسلامة — من أول بلاغ
              حتى تسليم المعدة عاملة بضمان موثق.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 rounded-xl border border-slate-800 bg-slate-900/50 p-4 backdrop-blur transition-colors hover:border-amber-500/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-800">
              <img
                src="https://images.pexels.com/photos/17842843/pexels-photo-17842843.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="مهندس يفحص لوحة كهربائية"
                className="h-[420px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 right-6 left-6 rounded-xl border border-slate-700 bg-slate-950/80 p-5 backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">شهادة أيزو 45001 للسلامة</p>
                    <p className="text-xs text-slate-400">معتمدون في إدارة السلامة المهنية</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
