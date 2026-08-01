import { Link } from '@/lib/router';
import { Zap, Phone, Mail, MapPin, Clock, Facebook, Linkedin, Twitter, ArrowLeft } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600">
                <Zap className="h-6 w-6 text-slate-950" />
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-extrabold text-white">الحلول الكهربائية المتقدمة</span>
                <span className="block text-[11px] font-medium text-amber-400">للصيانة الصناعية</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              مؤسسة متخصصة في صيانة المعدات الكهربائية الصناعية، نقدم حلولاً موثوقة لضمان استمرارية تشغيل منشآتكم على مدار الساعة.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Linkedin, Twitter].map((Soc, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition-colors hover:border-amber-500 hover:text-amber-400"
                  aria-label="social"
                >
                  <Soc className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">روابط سريعة</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {[
                { to: '/', label: 'الرئيسية' },
                { to: '/about', label: 'من نحن' },
                { to: '/services', label: 'خدماتنا' },
                { to: '/blog', label: 'المدونة' },
                { to: '/contact', label: 'اتصل بنا' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="flex items-center gap-2 transition-colors hover:text-amber-400">
                    <ArrowLeft className="h-3.5 w-3.5 text-amber-500/60" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">خدماتنا</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['صيانة المحولات', 'صيانة المولدات', 'الصيانة الوقائية', 'عقود الصيانة', 'الاستجابة للطوارئ'].map((s) => (
                <li key={s}>
                  <Link to="/services" className="flex items-center gap-2 transition-colors hover:text-amber-400">
                    <ArrowLeft className="h-3.5 w-3.5 text-amber-500/60" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">تواصل معنا</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>المنطقة الصناعية الثانية، الرياض، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span dir="ltr">info@adv-elec.sa</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                <span>خدمة الطوارئ 24 ساعة / 7 أيام</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 مؤسسة الحلول الكهربائية المتقدمة للصيانة. جميع الحقوق محفوظة.</p>
          <div className="flex gap-5">
            <Link to="/admin" className="transition-colors hover:text-amber-400">لوحة التحكم</Link>
            <a href="#" className="transition-colors hover:text-amber-400">سياسة الخصوصية</a>
            <a href="#" className="transition-colors hover:text-amber-400">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
