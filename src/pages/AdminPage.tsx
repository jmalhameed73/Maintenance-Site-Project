import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Inbox, FileText, Wrench, Plus, Pencil, Trash2,
  Loader2, X, Send, Eye, Phone, Building2, Calendar, AlertCircle,
  CheckCircle2, Clock, Filter,
} from 'lucide-react';
import { supabase, type MaintenanceRequest, type BlogPost, type Service } from '@/lib/supabase';
import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';

type Tab = 'requests' | 'blog' | 'services';

const statusMeta: Record<string, { label: string; cls: string; icon: typeof AlertCircle }> = {
  new: { label: 'جديد', cls: 'bg-amber-500/15 text-amber-400 border-amber-500/30', icon: AlertCircle },
  in_progress: { label: 'قيد التنفيذ', cls: 'bg-blue-500/15 text-blue-400 border-blue-500/30', icon: Clock },
  resolved: { label: 'تم الحل', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', icon: CheckCircle2 },
};

const typeMeta: Record<string, string> = {
  emergency: 'طارئ',
  contact: 'تواصل',
  quote: 'عرض سعر',
};

const blogCategories = [
  { key: 'safety', label: 'السلامة' },
  { key: 'preventive', label: 'الصيانة الوقائية' },
  { key: 'machinery', label: 'الماكينات' },
  { key: 'general', label: 'مقالات عامة' },
];

const serviceCategories = [
  { key: 'emergency', label: 'صيانة طارئة' },
  { key: 'preventive', label: 'صيانة وقائية' },
  { key: 'contracts', label: 'عقود سنوية' },
];

const serviceIcons = ['Zap', 'Power', 'ShieldCheck', 'Cog', 'FileText', 'Siren', 'Wrench', 'Gauge', 'Activity', 'Factory'];

export function AdminPage() {
  const { notify } = useToast();
  const [tab, setTab] = useState<Tab>('requests');
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    const [req, bl, sv] = await Promise.all([
      supabase.from('maintenance_requests').select('*').order('created_at', { ascending: false }),
      supabase.from('blog_posts').select('*').order('created_at', { ascending: false }),
      supabase.from('services').select('*').order('sort_order'),
    ]);
    setRequests((req.data as MaintenanceRequest[]) ?? []);
    setPosts((bl.data as BlogPost[]) ?? []);
    setServices((sv.data as Service[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { loadAll(); }, []);

  // ---- Requests ----
  const updateRequestStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('maintenance_requests').update({ status }).eq('id', id);
    if (error) { notify('فشل تحديث الحالة', 'error'); return; }
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: status as MaintenanceRequest['status'] } : r)));
    notify('تم تحديث حالة الطلب', 'success');
  };
  const deleteRequest = async (id: string) => {
    if (!confirm('حذف هذا الطلب؟')) return;
    const { error } = await supabase.from('maintenance_requests').delete().eq('id', id);
    if (error) { notify('فشل الحذف', 'error'); return; }
    setRequests((prev) => prev.filter((r) => r.id !== id));
    notify('تم حذف الطلب', 'success');
  };

  // ---- Blog ----
  const [blogModal, setBlogModal] = useState<BlogPost | null>(null);
  const [blogOpen, setBlogOpen] = useState(false);

  const openBlogNew = () => { setBlogModal(null); setBlogOpen(true); };
  const openBlogEdit = (p: BlogPost) => { setBlogModal(p); setBlogOpen(true); };

  const saveBlog = async (data: Partial<BlogPost>) => {
    if (blogModal) {
      const { error } = await supabase.from('blog_posts').update(data).eq('id', blogModal.id);
      if (error) { notify('فشل التحديث', 'error'); return; }
      setPosts((prev) => prev.map((p) => (p.id === blogModal.id ? { ...p, ...data } as BlogPost : p)));
      notify('تم تحديث المقال', 'success');
    } else {
      const { data: created, error } = await supabase.from('blog_posts').insert(data).select().single();
      if (error) { notify('فشل الإضافة', 'error'); return; }
      setPosts((prev) => [created as BlogPost, ...prev]);
      notify('تمت إضافة المقال', 'success');
    }
    setBlogOpen(false);
  };

  const deleteBlog = async (id: string) => {
    if (!confirm('حذف هذا المقال؟')) return;
    const { error } = await supabase.from('blog_posts').delete().eq('id', id);
    if (error) { notify('فشل الحذف', 'error'); return; }
    setPosts((prev) => prev.filter((p) => p.id !== id));
    notify('تم حذف المقال', 'success');
  };

  // ---- Services ----
  const [svcModal, setSvcModal] = useState<Service | null>(null);
  const [svcOpen, setSvcOpen] = useState(false);

  const openSvcNew = () => { setSvcModal(null); setSvcOpen(true); };
  const openSvcEdit = (s: Service) => { setSvcModal(s); setSvcOpen(true); };

  const saveService = async (data: Partial<Service>) => {
    if (svcModal) {
      const { error } = await supabase.from('services').update(data).eq('id', svcModal.id);
      if (error) { notify('فشل التحديث', 'error'); return; }
      setServices((prev) => prev.map((s) => (s.id === svcModal.id ? { ...s, ...data } as Service : s)));
      notify('تم تحديث الخدمة', 'success');
    } else {
      const { data: created, error } = await supabase.from('services').insert(data).select().single();
      if (error) { notify('فشل الإضافة', 'error'); return; }
      setServices((prev) => [...prev, created as Service]);
      notify('تمت إضافة الخدمة', 'success');
    }
    setSvcOpen(false);
  };

  const deleteService = async (id: string) => {
    if (!confirm('حذف هذه الخدمة؟')) return;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) { notify('فشل الحذف', 'error'); return; }
    setServices((prev) => prev.filter((s) => s.id !== id));
    notify('تم حذف الخدمة', 'success');
  };

  const tabs = [
    { key: 'requests' as Tab, label: 'طلبات الصيانة', icon: Inbox, count: requests.length },
    { key: 'blog' as Tab, label: 'إدارة المقالات', icon: FileText, count: posts.length },
    { key: 'services' as Tab, label: 'إدارة الخدمات', icon: Wrench, count: services.length },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Admin header */}
      <div className="border-b border-slate-800 bg-slate-900/50">
        <div className="container-px mx-auto flex max-w-7xl items-center justify-between py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">لوحة التحكم</h1>
              <p className="text-xs text-slate-400">إدارة مؤسسة الحلول الكهربائية المتقدمة</p>
            </div>
          </div>
          <span className="hidden rounded-full bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-400 sm:inline-block">
            وضع المعاينة
          </span>
        </div>
      </div>

      <div className="container-px mx-auto max-w-7xl py-8">
        {/* Stats row */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'طلبات جديدة', value: requests.filter((r) => r.status === 'new').length, icon: AlertCircle, color: 'text-amber-400' },
            { label: 'قيد التنفيذ', value: requests.filter((r) => r.status === 'in_progress').length, icon: Clock, color: 'text-blue-400' },
            { label: 'مقالات منشورة', value: posts.filter((p) => p.published).length, icon: FileText, color: 'text-emerald-400' },
            { label: 'إجمالي الخدمات', value: services.length, icon: Wrench, color: 'text-slate-300' },
          ].map((s) => (
            <div key={s.label} className="card-surface flex items-center gap-4 p-5">
              <s.icon className={`h-8 w-8 ${s.color}`} />
              <div>
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-800 pb-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
                tab === t.key ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
              <span className={`rounded-full px-2 py-0.5 text-xs ${tab === t.key ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-amber-400" /></div>
        ) : (
          <AnimatePresence mode="wait">
            {tab === 'requests' && (
              <motion.div key="req" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                {requests.length === 0 ? (
                  <EmptyState icon={Inbox} text="لا توجد طلبات بعد" />
                ) : (
                  requests.map((r) => {
                    const sm = statusMeta[r.status];
                    return (
                      <div key={r.id} className="card-surface p-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex-1">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <span className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${sm.cls}`}>
                                <sm.icon className="h-3.5 w-3.5" />
                                {sm.label}
                              </span>
                              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300">
                                {typeMeta[r.type]}
                              </span>
                              <span className="flex items-center gap-1 text-xs text-slate-500">
                                <Calendar className="h-3.5 w-3.5" />
                                {new Date(r.created_at).toLocaleString('ar-SA')}
                              </span>
                            </div>
                            <h3 className="text-lg font-bold text-white">{r.name}</h3>
                            <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-400">
                              {r.company && <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" />{r.company}</span>}
                              <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /><span dir="ltr">{r.phone}</span></span>
                              {r.equipment_type && <span>نوع المعدة: {r.equipment_type}</span>}
                            </div>
                            {r.issue_description && (
                              <p className="mt-2 rounded-lg bg-slate-900/60 p-3 text-sm text-slate-300">{r.issue_description}</p>
                            )}
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <select
                              value={r.status}
                              onChange={(e) => updateRequestStatus(r.id, e.target.value)}
                              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200"
                            >
                              <option value="new">جديد</option>
                              <option value="in_progress">قيد التنفيذ</option>
                              <option value="resolved">تم الحل</option>
                            </select>
                            <button onClick={() => deleteRequest(r.id)} className="rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </motion.div>
            )}

            {tab === 'blog' && (
              <motion.div key="blog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="mb-4 flex justify-end">
                  <button onClick={openBlogNew} className="btn-primary">
                    <Plus className="h-4 w-4" />
                    مقال جديد
                  </button>
                </div>
                {posts.length === 0 ? (
                  <EmptyState icon={FileText} text="لا توجد مقالات بعد" />
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((p) => (
                      <div key={p.id} className="card-surface flex flex-col overflow-hidden">
                        <div className="relative h-36 overflow-hidden">
                          <img src={p.image_url ?? ''} alt={p.title} className="h-full w-full object-cover" />
                          <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold ${p.published ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                            {p.published ? 'منشور' : 'مسودة'}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col p-4">
                          <h3 className="mb-1 font-bold text-white">{p.title}</h3>
                          <p className="mb-3 flex-1 text-xs text-slate-400 line-clamp-2">{p.excerpt}</p>
                          <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                            <span className="text-xs text-slate-500">{p.author}</span>
                            <div className="flex gap-2">
                              <button onClick={() => openBlogEdit(p)} className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-amber-400 hover:bg-slate-700">
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button onClick={() => deleteBlog(p.id)} className="rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20">
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {tab === 'services' && (
              <motion.div key="svc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="mb-4 flex justify-end">
                  <button onClick={openSvcNew} className="btn-primary">
                    <Plus className="h-4 w-4" />
                    خدمة جديدة
                  </button>
                </div>
                {services.length === 0 ? (
                  <EmptyState icon={Wrench} text="لا توجد خدمات بعد" />
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((s) => (
                      <div key={s.id} className="card-surface p-5">
                        <div className="mb-3 flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-amber-400">
                            <Icon name={s.icon} className="h-5 w-5" />
                          </div>
                          <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-300">
                            {serviceCategories.find((c) => c.key === s.category)?.label}
                          </span>
                        </div>
                        <h3 className="mb-1 font-bold text-white">{s.title}</h3>
                        <p className="mb-3 text-xs text-slate-400 line-clamp-2">{s.description}</p>
                        <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                          <span className="text-xs text-slate-500">ترتيب: {s.sort_order}</span>
                          <div className="flex gap-2">
                            <button onClick={() => openSvcEdit(s)} className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-amber-400 hover:bg-slate-700">
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button onClick={() => deleteService(s.id)} className="rounded-lg border border-red-500/30 bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Blog modal */}
      <BlogModal
        open={blogOpen}
        post={blogModal}
        onClose={() => setBlogOpen(false)}
        onSave={saveBlog}
      />

      {/* Service modal */}
      <ServiceModal
        open={svcOpen}
        service={svcModal}
        onClose={() => setSvcOpen(false)}
        onSave={saveService}
      />
    </div>
  );
}

function EmptyState({ icon: I, text }: { icon: typeof Inbox; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-500">
      <I className="mb-3 h-12 w-12 opacity-40" />
      <p className="text-sm">{text}</p>
    </div>
  );
}

// ---- Blog modal ----
function BlogModal({ open, post, onClose, onSave }: {
  open: boolean; post: BlogPost | null; onClose: () => void; onSave: (d: Partial<BlogPost>) => void;
}) {
  const [form, setForm] = useState<{
    title: string; excerpt: string; content: string; category: BlogPost['category'];
    author: string; image_url: string; published: boolean;
  }>({
    title: '', excerpt: '', content: '', category: 'general', author: 'فريق التحرير', image_url: '', published: true,
  });

  useEffect(() => {
    if (post) {
      setForm({ title: post.title, excerpt: post.excerpt, content: post.content, category: post.category, author: post.author, image_url: post.image_url ?? '', published: post.published });
    } else {
      setForm({ title: '', excerpt: '', content: '', category: 'general', author: 'فريق التحرير', image_url: '', published: true });
    }
  }, [post, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">
              <h3 className="text-lg font-bold text-white">{post ? 'تعديل المقال' : 'مقال جديد'}</h3>
              <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4 p-6">
              <Field label="العنوان"><input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
              <Field label="المقتطف"><textarea className="input-field min-h-[70px] resize-none" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></Field>
              <Field label="المحتوى"><textarea className="input-field min-h-[140px] resize-none" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="التصنيف">
                  <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as BlogPost['category'] })}>
                    {blogCategories.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                  </select>
                </Field>
                <Field label="الكاتب"><input className="input-field" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></Field>
              </div>
              <Field label="رابط الصورة"><input className="input-field" dir="ltr" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} /></Field>
              <label className="flex items-center gap-3 text-sm font-semibold text-slate-300">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="h-4 w-4 accent-amber-500" />
                نشر المقال
              </label>
              <button onClick={() => onSave(form)} className="btn-primary w-full"><Send className="h-4 w-4" />حفظ</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---- Service modal ----
function ServiceModal({ open, service, onClose, onSave }: {
  open: boolean; service: Service | null; onClose: () => void; onSave: (d: Partial<Service>) => void;
}) {
  const [form, setForm] = useState<{
    title: string; description: string; category: Service['category'];
    icon: string; features: string; sort_order: number;
  }>({
    title: '', description: '', category: 'preventive', icon: 'Wrench', features: '', sort_order: 0,
  });

  useEffect(() => {
    if (service) {
      setForm({ title: service.title, description: service.description, category: service.category, icon: service.icon, features: service.features.join('، '), sort_order: service.sort_order });
    } else {
      setForm({ title: '', description: '', category: 'preventive', icon: 'Wrench', features: '', sort_order: 0 });
    }
  }, [service, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">
              <h3 className="text-lg font-bold text-white">{service ? 'تعديل الخدمة' : 'خدمة جديدة'}</h3>
              <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4 p-6">
              <Field label="العنوان"><input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
              <Field label="الوصف"><textarea className="input-field min-h-[80px] resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="التصنيف">
                  <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Service['category'] })}>
                    {serviceCategories.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                  </select>
                </Field>
                <Field label="الأيقونة">
                  <select className="input-field" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                    {serviceIcons.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="المميزات (افصل بينها بفاصلة)"><input className="input-field" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="ميزة 1، ميزة 2" /></Field>
              <Field label="ترتيب العرض"><input type="number" className="input-field" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} /></Field>
              <button
                onClick={() => onSave({ ...form, features: form.features.split(/[،,]/).map((f) => f.trim()).filter(Boolean) })}
                className="btn-primary w-full"
              >
                <Send className="h-4 w-4" />حفظ
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-300">{label}</label>
      {children}
    </div>
  );
}
