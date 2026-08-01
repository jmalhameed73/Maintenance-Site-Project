import { motion } from 'framer-motion';
import { Award, Boxes, Users, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Award, value: '+10', label: 'أعوام خبرة', suffix: 'أعوام' },
  { icon: Boxes, value: '+5000', label: 'معدة تم صيانتها', suffix: 'معدة' },
  { icon: Users, value: '+45', label: 'مهندس وفني متخصص', suffix: 'فريق' },
  { icon: TrendingUp, value: '99.2%', label: 'نسبة رضا العملاء', suffix: '' },
];

export function StatsSection() {
  return (
    <section className="relative border-y border-slate-800 bg-slate-900/40">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-950">
                <s.icon className="h-7 w-7" />
              </div>
              <div className="text-4xl font-extrabold text-white">{s.value}</div>
              <div className="mt-1 text-sm font-medium text-slate-400">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
