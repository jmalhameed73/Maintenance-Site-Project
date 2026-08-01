/*
# Create schema for electrical maintenance company website

1. New Tables
- `maintenance_requests`: incoming maintenance/contact/quote requests submitted from site forms.
  - id (uuid, pk)
  - type (text): "emergency" | "contact" | "quote"
  - name (text)
  - company (text)
  - phone (text)
  - email (text)
  - equipment_type (text)
  - issue_description (text)
  - status (text): "new" | "in_progress" | "resolved"
  - created_at (timestamptz)
- `blog_posts`: educational articles managed from admin dashboard.
  - id (uuid, pk)
  - title (text)
  - excerpt (text)
  - content (text)
  - category (text): "safety" | "preventive" | "machinery" | "general"
  - author (text)
  - image_url (text)
  - published (boolean, default true)
  - created_at (timestamptz)
- `services`: maintenance service listings managed from admin dashboard.
  - id (uuid, pk)
  - title (text)
  - description (text)
  - category (text): "emergency" | "preventive" | "contracts"
  - icon (text): lucide icon name
  - features (text[]): array of feature bullet points
  - sort_order (int, default 0)
  - created_at (timestamptz)

2. Security
- Enable RLS on all tables.
- Single-tenant (no auth): allow anon + authenticated full CRUD on all tables,
  because the admin dashboard preview and public forms both operate via the anon key.
*/

CREATE TABLE IF NOT EXISTS maintenance_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL DEFAULT 'contact',
  name text NOT NULL,
  company text,
  phone text NOT NULL,
  email text,
  equipment_type text,
  issue_description text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_maintenance_requests" ON maintenance_requests;
CREATE POLICY "anon_select_maintenance_requests" ON maintenance_requests FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_maintenance_requests" ON maintenance_requests;
CREATE POLICY "anon_insert_maintenance_requests" ON maintenance_requests FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_maintenance_requests" ON maintenance_requests;
CREATE POLICY "anon_update_maintenance_requests" ON maintenance_requests FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_maintenance_requests" ON maintenance_requests;
CREATE POLICY "anon_delete_maintenance_requests" ON maintenance_requests FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'general',
  author text NOT NULL DEFAULT 'فريق التحرير',
  image_url text,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_blog_posts" ON blog_posts;
CREATE POLICY "anon_select_blog_posts" ON blog_posts FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_blog_posts" ON blog_posts;
CREATE POLICY "anon_insert_blog_posts" ON blog_posts FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_blog_posts" ON blog_posts;
CREATE POLICY "anon_update_blog_posts" ON blog_posts FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_blog_posts" ON blog_posts;
CREATE POLICY "anon_delete_blog_posts" ON blog_posts FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL DEFAULT 'preventive',
  icon text NOT NULL DEFAULT 'Wrench',
  features text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_services" ON services;
CREATE POLICY "anon_select_services" ON services FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_services" ON services;
CREATE POLICY "anon_insert_services" ON services FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_services" ON services;
CREATE POLICY "anon_update_services" ON services FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_services" ON services;
CREATE POLICY "anon_delete_services" ON services FOR DELETE
  TO anon, authenticated USING (true);

-- Seed initial services
INSERT INTO services (title, description, category, icon, features, sort_order)
VALUES
  ('صيانة المحولات الكهربائية', 'فحص واختبار وصيانة شاملة للمحولات الكهربائية بجميع قدراتها لضمان تشغيل مستقر وآمن.', 'preventive', 'Zap', ARRAY['اختبار نسبة الزيت', 'قياس المقاومة العزل', 'فحص نقاط الحرارة', 'صيانة المبردات'], 1),
  ('صيانة المولدات واللوحات', 'صيانة دورية وطارية للمولدات الكهربائية ولوحات التوزيع الرئيسية والفرعية.', 'emergency', 'Power', ARRAY['فحص نظام التحكم', 'اختبار الحمل الكامل', 'ضبط المفاتيح الحرارية', 'تنظيف اللوحات'], 2),
  ('الصيانة الوقائية', 'برامج صيانة وقائية مجدولة تمنح الأعطال قبل وقوعها وتطيل عمر المعدات.', 'preventive', 'ShieldCheck', ARRAY['جداول فحص دورية', 'تقارير حالة المعدات', 'تنبيهات استباقية', 'أرشفة كاملة'], 3),
  ('صيانة الماكينات الصناعية', 'صيانة متخصصة للماكينات الصناعية وخطوط الإنتاج بمختلف أنواعها.', 'preventive', 'Cog', ARRAY['معايرة المحركات', 'صيانة الأنظمة الهيدروليكية', 'ضبط السرعات', 'فحص الاهتزازات'], 4),
  ('عقود الصيانة السنوية', 'عقود صيانة شاملة تضمن استمرارية التشغيل وتقليل التوقف غير المخطط.', 'contracts', 'FileText', ARRAY['زيارات مجدولة', 'استجابة طارئة 24/7', 'خصومات قطع الغيار', 'تقارير ربع سنوية'], 5),
  ('الاستجابة للطوارئ', 'فريق طوارئ متاح على مدار الساعة للتدخل الفوري عند توقف المعدات.', 'emergency', 'Siren', ARRAY['استجابة خلال ساعة', 'فريق متنقل مجهز', 'تشخيص سريع', 'إصلاح ميداني'], 6)
ON CONFLICT DO NOTHING;

-- Seed initial blog posts
INSERT INTO blog_posts (title, excerpt, content, category, author, image_url)
VALUES
  ('دليل صيانة المحولات الكهربائية: 7 خطوات أساسية', 'تعرف على الخطوات الجوهرية للحفاظ على محولاتك الكهربائية في أفضل حالة وتجنب الأعطال المكلفة.', 'تحتاج المحولات الكهربائية إلى برنامج صيانة منتظم لضمان كفاءتها وطول عمرها. يبدأ ذلك بفحص بصري دوري للكشف عن أي تسريبات أو صدوع، يليه اختبار خصائص الزيت العازل لضمان خلوّه من الرطوبة والشوائب. كما يجب قياس مقاومة العزل بين الملفات والأرض، وفحص نسبة التحويل للتأكد من عدم وجود قصر بين لفات الملفات. لا تنسَ مراقبة درجة الحرارة عبر مؤشرات الحرارة المثبتة، وتنظيف المبردات من الأتربة لضمان التبريد الفعّال. أخيراً، احرص على توثيق كل قراءة في سجل صيانة لمراقبة التغيرات عبر الزمن.', 'preventive', 'م. خالد العتيبي', 'https://images.pexels.com/photos/236089/pexels-photo-236089.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  ('سلامة العاملين في مواقع الصيانة الكهربائية', 'إجراءات الحماية الأساسية التي يجب اتباعها لضمان سلامة الفنيين أثناء أعمال الصيانة.', 'تُعد السلامة حجر الأساس في أي عمل كهربائي. يبدأ كل تدخل بعزل المصدر الكهربائي وتأكيده بقفل السلامة ولوحة التحذير. يجب على الفنيين ارتداء معدات الحماية الشخصية المناسبة من قفازات عازلة ونظارات وأحذية مقاومة. استخدم أجهزة كشف الجهد للتحقق من انعدام التيار قبل اللمس. عند العمل على اللوحات، ضع حواجز عازلة على الأجزاء النشطة المجاورة. نظّم دورات تدريبية دورية للفريق على إسعافات الصعق الكهربائي والإطفاء. تذكر دائماً: لا اختصار في السلامة، فالحياة لا تُعوّض.', 'safety', 'م. سارة المطيري', 'https://images.pexels.com/photos/8986038/pexels-photo-8986038.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  ('قائمة فحص الصيانة الوقائية الشهرية', 'جدول عملي يمكنك اتباعه شهرياً للحفاظ على معداتك الكهربائية في حالة مثالية.', 'الصيانة الوقائية الشهرية هي خط الدفاع الأول ضد الأعطال. ابدأ بفحص بصري شامل للوحات والمحطات بحثاً عن علامات الاحتراق أو التوصيلات الرخوة. افحص درجة حرارة المفاتيح والقواطع باستخدام كاميرا حرارية. اختبر عمل أنظمة الحماية والإنذار. تأكد من سلامة التأريض ومقاومته. نظّف المرشحات والمراوح في غرف التوزيع. سجّل كل القراءات وقارنها بالأشهر السابقة لاكتشاف أي انحراف مبكر. خصص يوماً ثابتاً في الشهر لهذه الجولة ولا تؤجلها.', 'preventive', 'فريق التحرير', 'https://images.pexels.com/photos/28265032/pexels-photo-28265032.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  ('كيف تختار المولد الاحتياطي المناسب لمنشأتك', 'معايير فنية عملية لاختيار مولد كهربائي يلبي احتياجاتك ويوفر طاقة موثوقة عند الطوارئ.', 'اختيار المولد المناسب يبدأ بحساب الحمل الكلي المتوقع خلال انقطاع التيار، مع إضافة هامش أمان 20%. حدد نوع الحمل: هل هو مقاوم أم حثي؟ فالمحركات الكبيرة تتطلب قدرة بدء تشغيل أعلى. اختر بين المولدات الديزل أو البنزين حسب الاستخدام؛ الديزل أفضل للتشغيل المستمر والطويل. انتبه لمستوى الصوت إذا كان المولد قريباً من مناطق العمل. تأكد من توفر نظام ATS للتحويل التلقائي. راجع شبكة الصيانة المعتمدة محلياً قبل الشراء، فالمولد الذي لا يجد من يصونه يصبح عبئاً.', 'machinery', 'م. فهد القحطاني', 'https://images.pexels.com/photos/9800025/pexels-photo-9800025.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'),
  ('5 علامات تحذيرية تدل على حاجة لوحتك للصيانة', 'إشارات شائعة لا يجب تجاهلها على لوحات التوزيع الكهربائية وما يعنيه كل منها.', 'لوحة التوزيع هي قلب الشبكة الكهربائية، وأي إشارة من إشاراتها تستحق الانتباه. الرائحة المحترقة تعني وجود توصيلات تسخن فوق الحد. الاهتزازات أو الطنين المستمر قد يدل على ملفات مرتخية أو قصر جزئي. ارتفاع درجة حرارة القواطع يكشف عن أحمال زائدة. الصدأ أو التآكل على القواطع يهدد العزل. وأخيراً، تكرار انقطاع القواطع دون سبب واضح إشارة واضحة على وجود عطل داخلي. عند ملاحظة أي من هذه العلامات، اتصل بفريق صيانة متخصص فوراً ولا تنتظر تطور المشكلة.', 'general', 'م. خالد العتيبي', 'https://images.pexels.com/photos/3964849/pexels-photo-3964849.jpeg?auto=compress&cs=tinysrgb&h=650&w=940')
ON CONFLICT DO NOTHING;
