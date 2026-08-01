import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Send, FileText, CheckCircle2 } from 'lucide-react';
import { supabase, type Service } from '@/lib/supabase';
import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';

const tabs = [
  { key: 'all', label: 'الكل' },
  { key: 'emergency', label: 'صيانة طارئة' },
  { key: 'preventive', label: 'صيانة وقائية' },
  { key: 'contracts', label: 'عقود صيانة سنوية' },
];

export function ServicesPage() {
  const { notify } = useToast();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState('all');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', equipment_type: '', issue_description: '' });

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        setServices((data as Service[]) ?? []);
        setLoading(false);
      });
  }, []);

  const filtered = active === 'all' ? services : services.filter((s) => s.category === active);

  const handleQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      notify('يرجى إدخال الاسم ورقم الهاتف', 'error');
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('maintenance_requests').insert({
      type: 'quote',
      name: form.name,
      company: form.company || null,
      phone: form.phone,
      email: form.email || null,
      equipment_type: form.equipment_type || null,
      issue_description: form.issue_description || null,
      status: 'new',
    });
    setSubmitting(false);
    if (error) {
      notify('حدث خطأ، حاول مرة أخرى', 'error');
      return;
    }
    notify('تم إرسال طلب عرض السعر، سيتواصل معك فريقنا قريباً', 'success');
    setForm({ name: '', company: '', phone: '', email: '', equipment_type: '', issue_description: '' });
    setQuoteOpen(false);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid bg-grid-fade" />
        <div className="container-px relative mx-auto max-w-7xl py-20 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            خدمات الصيانة
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl"
          >
            خدمات صيانة كهربائية <span className="text-amber-400">شاملة وموثوقة</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-lg text-slate-300"
          >
            من الصيانة الطارئة إلى العقود السنوية — نغطي دورة حياة معداتك الكهربائية بالكامل.
          </motion.p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="container-px mx-auto max-w-7xl py-12">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`rounded-lg px-5 py-2.5 text-sm font-bold transition-colors ${
                active === t.key
                  ? 'bg-amber-500 text-slate-950'
                  : 'border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-amber-500/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-amber-400" />
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s, i) => (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="card-surface group p-6 transition-colors hover:border-amber-500/40"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-950">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </div>
                  <span className="mb-2 inline-block rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400">
                    {tabs.find((t) => t.key === s.category)?.label}
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-white">{s.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-400">{s.description}</p>
                  <ul className="space-y-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* Quote CTA */}
      <section className="container-px mx-auto max-w-7xl pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-l from-amber-500/10 via-slate-900 to-slate-900 p-10 text-center sm:p-14">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="relative">
            <FileText className="mx-auto mb-4 h-12 w-12 text-amber-400" />
            <h2 className="text-3xl font-extrabold text-white">طلب عرض سعر لعقود الصيانة</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              للمنشآت الصناعية الباحثة عن شراكة صيانة طويلة الأمد — احصل على عرض سعر مخصص خلال 24 ساعة.
            </p>
            <button onClick={() => setQuoteOpen(true)} className="btn-primary mt-6">
              <FileText className="h-4 w-4" />
              طلب عرض سعر
            </button>
          </div>
        </div>
      </section>

      {/* Quote modal */}
      <AnimatePresence>
        {quoteOpen && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setQuoteOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            >
              <div className="border-b border-slate-800 bg-amber-500/10 px-6 py-4">
                <h3 className="text-lg font-bold text-white">طلب عرض سعر عقود صيانة</h3>
                <p className="text-xs text-slate-400">للمنشآت الصناعية</p>
              </div>
              <form onSubmit={handleQuote} className="space-y-4 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="input-field" placeholder="الاسم *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input className="input-field" placeholder="اسم الشركة" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="input-field" placeholder="رقم الهاتف *" dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  <input className="input-field" placeholder="البريد الإلكتروني" dir="ltr" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <input className="input-field" placeholder="نوع المعدات" value={form.equipment_type} onChange={(e) => setForm({ ...form, equipment_type: e.target.value })} />
                <textarea className="input-field min-h-[100px] resize-none" placeholder="تفاصيل الطلب..." value={form.issue_description} onChange={(e) => setForm({ ...form, issue_description: e.target.value })} />
                <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
