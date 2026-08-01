import { useEffect, useState } from 'react';
import { Link } from '@/lib/router';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { supabase, type Service } from '@/lib/supabase';
import { Icon } from '@/components/Icon';

export function ServicesSummary() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .order('sort_order')
      .limit(4)
      .then(({ data }) => {
        setServices((data as Service[]) ?? []);
        setLoading(false);
      });
  }, []);

  return (
    <section className="container-px mx-auto max-w-7xl py-20">
      <div className="mb-12 text-center">
        <span className="eyebrow">خدماتنا</span>
        <h2 className="section-title mt-4">مجالات الصيانة الأساسية</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          نغطي منظومة كاملة من خدمات الصيانة الكهربائية الصناعية بأعلى معايير الجودة والسلامة.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-amber-400" />
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group card-surface relative overflow-hidden p-6 transition-colors hover:border-amber-500/40"
            >
              <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-amber-500/5 blur-2xl transition-opacity group-hover:bg-amber-500/10" />
              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-950">
                  <Icon name={s.icon} className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{s.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-400">{s.description}</p>
                <ul className="space-y-1.5">
                  {s.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link to="/services" className="btn-secondary">
          عرض جميع الخدمات
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
