import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Loader2, Calendar, User, ArrowLeft, Tag } from 'lucide-react';
import { supabase, type BlogPost } from '@/lib/supabase';

const categories = [
  { key: 'all', label: 'الكل' },
  { key: 'safety', label: 'السلامة' },
  { key: 'preventive', label: 'الصيانة الوقائية' },
  { key: 'machinery', label: 'الماكينات' },
  { key: 'general', label: 'مقالات عامة' },
];

export function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    supabase
      .from('blog_posts')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setPosts((data as BlogPost[]) ?? []);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchQuery = !query || p.title.includes(query) || p.excerpt.includes(query);
      return matchCat && matchQuery;
    });
  }, [posts, category, query]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid bg-grid-fade" />
        <div className="container-px relative mx-auto max-w-7xl py-20 text-center">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
            المدونة
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl"
          >
            معرفة هندسية <span className="text-amber-400">لصيانة أفضل</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-lg text-slate-300"
          >
            مقالات تعليمية حول صيانة المعدات الكهربائية الثقيلة، نصائح السلامة، وقوائم الفحص الوقائية.
          </motion.p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-12">
        {/* Search + filters */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              className="input-field pr-11"
              placeholder="ابحث في المقالات..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                  category === c.key
                    ? 'bg-amber-500 text-slate-950'
                    : 'border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-amber-500/40'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-amber-400" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-400">لا توجد مقالات مطابقة لبحثك.</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="card-surface group flex flex-col overflow-hidden transition-colors hover:border-amber-500/40"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.image_url ?? 'https://images.pexels.com/photos/236089/pexels-photo-236089.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-4 top-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950">
                    {categories.find((c) => c.key === p.category)?.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-2 text-lg font-bold leading-snug text-white transition-colors group-hover:text-amber-400">
                    {p.title}
                  </h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">{p.excerpt}</p>
                  <div className="flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5" />
                      {p.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(p.created_at).toLocaleDateString('ar-SA', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
