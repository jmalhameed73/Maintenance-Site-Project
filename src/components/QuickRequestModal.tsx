import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Send, Loader2, AlertTriangle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/components/Toast';

type Props = { open: boolean; onClose: () => void };

const equipmentTypes = [
  'محول كهربائي',
  'مولد كهربائي',
  'لوحة توزيع',
  'ماكينة صناعية',
  'محرك كهربائي',
  'نظام إنارة',
  'أخرى',
];

export function QuickRequestModal({ open, onClose }: Props) {
  const { notify } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    equipment_type: '',
    issue_description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      notify('يرجى إدخال الاسم ورقم الهاتف', 'error');
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from('maintenance_requests').insert({
      type: 'emergency',
      name: form.name,
      phone: form.phone,
      equipment_type: form.equipment_type || null,
      issue_description: form.issue_description || null,
      status: 'new',
    });
    setSubmitting(false);
    if (error) {
      notify('حدث خطأ أثناء الإرسال، حاول مرة أخرى', 'error');
      return;
    }
    notify('تم استلام طلبك العاجل، سنتواصل معك خلال دقائق', 'success');
    setForm({ name: '', phone: '', equipment_type: '', issue_description: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 bg-amber-500/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">طلب صيانة عاجلة</h3>
                  <p className="text-xs text-slate-400">فريق الطوارئ متاح 24/7</p>
                </div>
              </div>
              <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-300">الاسم الكامل *</label>
                <input
                  className="input-field"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="أدخل اسمك"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-300">رقم الهاتف *</label>
                <input
                  className="input-field"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="05xxxxxxxx"
                  dir="ltr"
                  inputMode="tel"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-300">نوع المعدة</label>
                <select
                  className="input-field"
                  value={form.equipment_type}
                  onChange={(e) => setForm({ ...form, equipment_type: e.target.value })}
                >
                  <option value="">اختر نوع المعدة</option>
                  {equipmentTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-300">وصف المشكلة</label>
                <textarea
                  className="input-field min-h-[100px] resize-none"
                  value={form.issue_description}
                  onChange={(e) => setForm({ ...form, issue_description: e.target.value })}
                  placeholder="صف العطل بإيجاز..."
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? 'جاري الإرسال...' : 'إرسال الطلب العاجل'}
              </button>
              <p className="text-center text-xs text-slate-500">سيتم التواصل معك خلال 15 دقيقة كحد أقصى</p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
