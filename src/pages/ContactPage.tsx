// src/pages/ContactPage.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { createRequest } from '@/lib/db';  // <- هذا مهم
import { useToast } from '@/components/Toast';

const equipmentTypes = [
  'محول كهربائي',
  'مولد كهربائي',
  'لوحة توزيع',
  'ماكينة صناعية',
  'محرك كهربائي',
  'نظام إنارة',
  'أخرى',
];

export function ContactPage() {
  const { notify } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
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
    try {
      await createRequest({
        type: 'contact',
        name: form.name,
        company: form.company || null,
        phone: form.phone,
        equipment_type: form.equipment_type || null,
        issue_description: form.issue_description || null,
        status: 'new',
      });
      notify('تم إرسال رسالتك بنجاح، سنتواصل معك قريباً', 'success');
      setForm({ name: '', company: '', phone: '', equipment_type: '', issue_description: '' });
    } catch (error) {
      notify('حدث خطأ، حاول مرة أخرى', 'error');
    }
    setSubmitting(false);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid bg-grid-fade" />
        <div className="container-px relative mx-auto max-w-7xl py-20 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            اتصل بنا
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl"
          >
            نحن هنا <span className="text-amber-400">حين تحتاجنا</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-lg text-slate-300"
          >
            تواصل معنا لطلب الصيانة أو الاستفسار — فريقنا جاهز للرد على مدار الساعة.
          </motion.p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-surface p-8"
          >
            <h2 className="mb-6 text-2xl font-bold text-white">أرسل طلبك</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-300">الاسم *</label>
                  <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="الاسم الكامل" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-300">اسم الشركة</label>
                  <input className="input-field" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="اسم المنشأة" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-300">رقم الهاتف *</label>
                <input className="input-field" dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="05xxxxxxxx" inputMode="tel" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-300">نوع المعدة</label>
                <select className="input-field" value={form.equipment_type} onChange={(e) => setForm({ ...form, equipment_type: e.target.value })}>
                  <option value="">اختر نوع المعدة</option>
                  {equipmentTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-300">وصف المشكلة</label>
                <textarea className="input-field min-h-[120px] resize-none" value={form.issue_description} onChange={(e) => setForm({ ...form, issue_description: e.target.value })} placeholder="اشرح العطل أو الطلب..." />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {submitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
              </button>
            </form>
          </motion.div>

          {/* Info + map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="card-surface p-6">
              <h2 className="mb-5 text-xl font-bold text-white">معلومات التواصل</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">العنوان</p>
                    <p className="text-slate-400">المنطقة الصناعية الثانية، الرياض، المملكة العربية السعودية</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">خط الطوارئ</p>
                    <p className="text-slate-400" dir="ltr">+966 50 000 0000</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">البريد الإلكتروني</p>
                    <p className="text-slate-400" dir="ltr">info@adv-elec.sa</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">ساعات العمل</p>
                    <p className="text-slate-400">خدمة الطوارئ 24 ساعة / 7 أيام أسبوعياً</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">واتساب</p>
                    <p className="text-slate-400" dir="ltr">+966 50 000 0000</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map placeholder */}
            <div className="card-surface relative h-64 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-10 w-10 text-amber-400" />
                  <p className="font-bold text-white">موقع المؤسسة</p>
                  <p className="text-sm text-slate-400">المنطقة الصناعية الثانية، الرياض</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-grid opacity-40" />
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}