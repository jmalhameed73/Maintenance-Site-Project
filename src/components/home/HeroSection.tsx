import { Link } from '@/lib/router';
import { motion } from 'framer-motion';
import {
  Zap, ArrowLeft, ShieldCheck, Clock, BadgeCheck, PhoneCall, Star,
} from 'lucide-react';

const heroImg =
  'https://images.pexels.com/photos/236089/pexels-photo-236089.jpeg?auto=compress&cs=tinysrgb&w=1600';

const trustBadges = [
  { icon: ShieldCheck, label: 'معتمدون من الهيئة السعودية' },
  { icon: Clock, label: 'استجابة خلال 60 دقيقة' },
  { icon: BadgeCheck, label: 'ضمان على جميع الأعمال' },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/90 to-slate-950" />
        <div className="absolute inset-0 bg-grid bg-grid-fade" />
      </div>

      <div className="container-px relative mx-auto max-w-7xl py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            <Zap className="h-3.5 w-3.5" />
            صيانة كهربائية صناعية موثوقة منذ 2014
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            صيانة طارئة وموثوقة
            <br />
            <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
              للمعدات الكهربائية الصناعية
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
          >
            نُعيد المعدات الكهربائية للعمل بسرعة وأمان. فريق مهندسين متخصص في صيانة المحولات، المولدات، اللوحات
            والماكينات الصناعية — مع قطع غيار أصلية وضمان موثق.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a href="tel:+966500000000" className="btn-primary">
              <PhoneCall className="h-4 w-4" />
              اطلب خدمة الآن
            </a>
            <Link to="/services" className="btn-secondary">
              استكشف خدماتنا
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
          >
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-sm text-slate-300">
                <b.icon className="h-5 w-5 text-amber-400" />
                {b.label}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/50 p-4 backdrop-blur"
          >
            <div className="flex -space-x-3 space-x-reverse">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-900 bg-gradient-to-br from-slate-700 to-slate-800 text-xs font-bold text-amber-400"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                موثوق من أكثر من <span className="font-bold text-white">120 منشأة صناعية</span> في المملكة
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
}
