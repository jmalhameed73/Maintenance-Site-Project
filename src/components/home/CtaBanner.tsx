import { Link } from '@/lib/router';
import { motion } from 'framer-motion';
import { PhoneCall, ArrowLeft } from 'lucide-react';

export function CtaBanner() {
  return (
    <section className="container-px mx-auto max-w-7xl py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-l from-amber-500/10 via-slate-900 to-slate-900 p-10 sm:p-14"
      >
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div className="max-w-2xl text-center lg:text-right">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              معداتك توقفت؟ <span className="text-amber-400">نحن نُشغّلها.</span>
            </h2>
            <p className="mt-4 text-slate-300">
              اتصل الآن واحصل على استجابة فورية من فريق الطوارئ. لا تترك توقفاً غير مخطط يكلفك أكثر.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+966500000000" className="btn-primary">
              <PhoneCall className="h-4 w-4" />
              اتصل بالطوارئ
            </a>
            <Link to="/contact" className="btn-secondary">
              تواصل معنا
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
