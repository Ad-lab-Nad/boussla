# Builds landing/ar.html from landing/index.html: Arabic (Tunisian derja for
# marketing copy, the app's own Arabic labels for the screen mockups), RTL.
import re, sys, urllib.parse
SRC, DST = sys.argv[1], sys.argv[2]
s = open(SRC, encoding="utf-8").read()

def rep(old, new, min_count=1):
    global s
    n = s.count(old)
    if n < min_count:
        sys.exit(f"MANQUANT ({n}x): {old[:90]}")
    s = s.replace(old, new)

def wa(text):
    return "https://wa.me/21623958603?text=" + urllib.parse.quote(text, safe="")

# ---------- <head> ----------
rep('<html lang="fr">', '<html lang="ar" dir="rtl">')
rep("content=\"fluX calcule le chiffre d'affaires réel de votre commerce en 2 minutes par jour. Pensé pour les commerçants et commerçantes de Tunisie. Essai gratuit : 15 jours offerts, inscription en une minute.\"",
    'content="fluX يحسبلك رقم المعاملات والربح الحقيقي متاع تجارتك في دقيقتين في النهار. مصنوع للتجّار والتاجرات في تونس. تجربة مجانية: 15 يوم بلاش."')
rep('content="fluX — Trouvez votre X."', 'content="fluX — لقى الـX متاعك."')
rep('content="Sachez enfin combien votre commerce vous rapporte. Essai gratuit : 15 jours offerts, inscription en une minute."',
    'content="اعرف أخيرًا قدّاش تربّحك تجارتك. تجربة مجانية: 15 يوم بلاش."')
# Arabic fonts first in each family; Latin fonts stay for numbers/brand.
rep("family=Fraunces:", "family=Noto+Naskh+Arabic:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Fraunces:")
rep("--serif:'Fraunces',", "--serif:'Noto Naskh Arabic','Fraunces',")
rep("--sans:'Work Sans',", "--sans:'IBM Plex Sans Arabic','Work Sans',")
rep("--mono:'IBM Plex Mono',", "--mono:'IBM Plex Sans Arabic','IBM Plex Mono',")

RTL_CSS = """
  /* ---------- RTL (version arabe) ---------- */
  html[dir="rtl"] body{ letter-spacing:0; }
  html[dir="rtl"] .eyebrow, html[dir="rtl"] .mock-tag, html[dir="rtl"] .plan-badge{ letter-spacing:0; text-transform:none; }
  html[dir="rtl"] em{ font-style:normal; }
  html[dir="rtl"] h1, html[dir="rtl"] h2, html[dir="rtl"] h3{ line-height:1.45; }
  html[dir="rtl"] .cta-micro span::before{ margin-right:0; margin-left:6px; }
  html[dir="rtl"] .nav-tag{ margin-left:0; padding-left:0; border-left:none; margin-right:12px; padding-right:12px; border-right:1px solid var(--border); }
  html[dir="rtl"] .hero::before{ right:auto; left:-160px; }
  html[dir="rtl"] .strip-item + .strip-item{ border-left:none; border-right:1px solid var(--border); }
  @media (max-width:760px){ html[dir="rtl"] .strip-item + .strip-item{ border-right:none; } }
  html[dir="rtl"] .plan-badge{ right:auto; left:22px; }
  html[dir="rtl"] .plan li{ padding-left:0; padding-right:24px; }
  html[dir="rtl"] .plan li::before{ left:auto; right:0; }
  html[dir="rtl"] summary{ padding-right:20px; padding-left:52px; }
  html[dir="rtl"] summary::after{ right:auto; left:20px; }
  html[dir="rtl"] .btn svg{ transform:scaleX(-1); }
  html[dir="rtl"] .num, html[dir="rtl"] input[type="tel"]{ direction:ltr; unicode-bidi:isolate; }
  .lang-switch{ font-size:13px; font-weight:600; color:var(--muted); text-decoration:none; padding:8px 6px; }
  .lang-switch:hover{ color:var(--ink); }
"""
rep("</style>", RTL_CSS + "</style>", 1)

# ---------- announce + nav ----------
rep('<b>Essai gratuit&nbsp;: 15 jours offerts</b> · <a href="/signup" data-cta="announce">Commencer maintenant →</a>',
    '<b>تجربة مجانية: 15 يوم بلاش</b> · <a href="/signup" data-cta="announce">ابدا توّا ←</a>')
rep('aria-label="Navigation principale"', 'aria-label="القائمة الرئيسية"')
rep('<span class="nav-tag">Trouvez votre X.</span>', '<span class="nav-tag">لقى الـX متاعك.</span>')
rep('<a class="nav-login" href="/login" data-cta="login">Se connecter</a>',
    '<a class="lang-switch" href="/" data-cta="lang-fr" lang="fr">FR</a>\n      <a class="nav-login" href="/login" data-cta="login">تسجيل الدخول</a>')

# ---------- CTA labels ----------
rep("Commencer l'essai gratuit</a>", "ابدا التجربة المجانية</a>")
rep("<span>Commencer l'essai gratuit</span>", "<span>ابدا التجربة المجانية</span>")
rep(">Je commence mon essai gratuit<", ">نبدا التجربة المجانية متاعي<")
rep(">Demander une démo</a>", ">اطلب ديمو</a>")

# ---------- hero ----------
rep(">Pour les commerçants et commerçantes de Tunisie<", ">للتجّار والتاجرات في تونس<")
rep('<span>15 jours gratuits</span>', '<span>15 يوم بلاش</span>')
rep('<span>Accompagnement 1 à 1</span>', '<span>مرافقة شخصية</span>')

# ---------- app mockups (the app's own Arabic labels) ----------
for fr, ar in [
    ("Tableau de bord : bénéfice net, trésorerie, impayés, commandes", "لوحة التحكم: الربح الصافي، السيولة، المبالغ غير المدفوعة، الطلبات"),
    ("Tableau de bord : chiffre d'affaires, coût réel, dépenses", "لوحة التحكم: رقم الأعمال، التكلفة الحقيقية، المصاريف"),
    ("Tableau de bord : évolution du chiffre d'affaires sur 6 mois", "لوحة التحكم: تطور رقم الأعمال على 6 أشهر"),
    ("Tableau de bord : produits vendus et alertes de stock", "لوحة التحكم: المنتجات المباعة وتنبيهات المخزون"),
    ("Version arabe du tableau de bord", "لوحة التحكم بالعربية"),
    ("Exemples d'écrans de l'application", "أمثلة من شاشات التطبيق"),
    ('aria-label="En bref"', 'aria-label="باختصار"'),
]:
    rep(fr, ar)
for fr, ar in [
    ("Tableau de bord", "لوحة التحكم"), ("Bénéfice net réel", "الربح الصافي الحقيقي"),
    ("Trésorerie du mois (cash)", "السيولة النقدية للشهر"), ("Montant impayé", "المبلغ غير المدفوع"),
    ("Commandes en cours", "طلبات قيد التنفيذ"), ("Commandes retournées", "طلبات مُرجعة"),
    ("CA (livré)", "رقم الأعمال (المسلَّم)"), ("Coût réel", "التكلفة الحقيقية"),
    ("Dépenses (pub, etc.)", "المصاريف (إشهار، إلخ.)"), ("Évolution du CA", "تطور رقم الأعمال"),
    ("CA (livré) et bénéfice net réel, 6 derniers mois.", "رقم الأعمال (المسلَّم) والربح الصافي الحقيقي، آخر 6 أشهر."),
    ("Bénéfice net", "الربح الصافي"), ("Produits les plus vendus", "المنتجات الأكثر مبيعًا"),
    ("Classés par quantité livrée ce mois-ci.", "مرتبة حسب الكمية المسلَّمة هذا الشهر."),
    ("Détail des produits vendus ce mois", "تفاصيل المنتجات المباعة هذا الشهر"),
    ("PRODUIT", "المنتج"), ("QUANTITÉ LIVRÉE", "الكمية المسلَّمة"), ("CA GÉNÉRÉ", "رقم الأعمال المحقَّق"),
    ("Total", "المجموع"), ("Alertes stock", "تنبيهات المخزون"),
    ("Savon artisanal (lot de 3)", "صابون تقليدي (3 حبّات)"), ("Savon artisanal", "صابون تقليدي"),
    ("Huile d'argan 50 ml", "زيت أرغان 50 مل"), ("Crème hydratante", "كريم مرطّب"),
    ("Sérum vitamine C", "سيروم فيتامين C"), ("Masque à l'argile", "قناع بالطين"), ("Gommage corps", "مقشّر للجسم"),
    ("Total", "المجموع"),
]:
    s = s.replace(">" + fr + "<", ">" + ar + "<")
s = re.sub(r">▲\s\+(\d+)\s%\svs\smois\sdernier<", lambda m: f">▲ +{m.group(1)}% مقارنة بالشهر الماضي<", s)
s = re.sub(r">(\d+)\slivrés<", lambda m: f">{m.group(1)} مسلَّمة<", s)
s = re.sub(r">(\d+)\srestants<", lambda m: f">{m.group(1)} متبقية<", s)
s = re.sub(r">Commandes\sen\scours<", ">طلبات قيد التنفيذ<", s)
s = re.sub(r">Commandes\sretournées<", ">طلبات مُرجعة<", s)
# Every mock app reads right-to-left like the real Arabic app.
s = s.replace('<div class="app">', '<div class="app" dir="rtl">')
for fr, ar in [
    (">Chiffre d'affaires, coûts, dépenses<", ">رقم الأعمال، التكاليف، المصاريف<"),
    (">Bénéfice net, trésorerie, impayés<", ">الربح الصافي، السيولة، الكريدي<"),
    (">L'évolution sur 6 mois<", ">التطوّر على 6 أشهر<"),
    (">Produits vendus et alertes stock<", ">السلعة المباعة وتنبيهات المخزون<"),
    (">Aussi disponible en arabe<", ">متوفّر بالعربي، بالفرنسي وبالأنقليزي<"),
    (">Écrans réels de l'application, avec des données d'exemple (fictives).<", ">شاشات حقيقية من التطبيق، بأرقام مثال (وهمية).<"),
]:
    rep(fr, ar)

# ---------- strip ----------
for fr, ar in [
    ('<span class="t">TND</span>', '<span class="t">د.ت</span>'),
    ('<span class="t">FR · AR · EN</span>', '<span class="t">عربي · FR · EN</span>'),
    (">Pensé pour la Tunisie, en dinars, pas adapté d'un outil étranger.<", ">مصنوع لتونس، بالدينار، موش أداة أجنبية مبدّلة.<"),
    (">L'application existe en français, en arabe et en anglais.<", ">التطبيق متوفّر بالعربي، بالفرنسي وبالأنقليزي.<"),
    ('<span class="t">1 à 1</span>', '<span class="t">وجهًا لوجه</span>'),
    (">Une vraie personne vous accompagne au démarrage, pas un robot.<", ">عبد حقيقي يعاونك في البداية، موش روبو.<"),
]:
    rep(fr, ar)

# ---------- problem ----------
for fr, ar in [
    (">Vous vous reconnaissez&nbsp;?<", ">تعرف روحك؟<"),
]:
    rep(fr, ar)

# ---------- benefits ----------
for fr, ar in [
    (">Ce que vous gagnez<", ">شنوّة تربح<"),
    (">Votre commerce, piloté depuis votre téléphone<", ">تجارتك، تتحكّم فيها من تليفونك<"),
    (">Votre vrai bénéfice net<", ">الربح الصافي الحقيقي متاعك<"),
    (">Les produits qui rapportent<", ">السلعة اللي تربّح<"),
    (">Vos produits les plus vendus en quantité, et le chiffre d'affaires généré par chacun, ce mois-ci.<",
     ">أكثر المنتجات مبيعًا كل شهر، يخلّيك تفهم حريفك أكثر.<"),
    (">Stock et alertes<", ">المخزون والتنبيهات<"),
    (">Stock des matières et des produits finis, avec une alerte quand un produit passe sous son seuil.<",
     ">مخزون المواد الأولية والسلعة الجاهزة، مع تنبيه كي تنقص سلعة تحت الحدّ متاعها.<"),
]:
    rep(fr, ar)

# ---------- steps ----------
for fr, ar in [
    (">Comment démarrer<", ">كيفاش تبدا<"),
    ('<span>Ou <a href="#demo" style="color:var(--primary-dark);font-weight:600;">demandez d\'abord une démo</a></span>',
     '<span>ولا <a href="#demo" style="color:var(--primary-dark);font-weight:600;">اطلب ديمو قبل</a></span>'),
]:
    rep(fr, ar)

# ---------- testimonials (hidden) ----------
rep(">Ils utilisent fluX<", ">يستعملوا fluX<")
rep(">Ce que disent les premiers utilisateurs<", ">شنوّة يقولوا أوّل المستعملين<")
rep(">« CITATION RÉELLE ICI. »<", ">« شهادة حقيقية هنا. »<")
rep(">Prénom, type de commerce, ville<", ">الاسم، نوع التجارة، المدينة<")

# ---------- pricing ----------
for fr, ar in [
    (">Tarifs<", ">الأسعار<"),
    (">Simple à comprendre, comme le reste<", ">ساهلة تتفهم، كيف الباقي<"),
    (">Une seule offre, tout compris. Les 15 premiers jours sont offerts, sans carte bancaire.<",
     ">عرض واحد، كلّ شي فيه. الـ15 يوم الأولين بلاش، بلا كارطة بنكية.<"),
    (">Tout compris<", ">كلّ شي فيه<"),
    ('<span>TND / mois</span>', '<span>د.ت / الشهر</span>'),
    ('<span class="plan-first">15 jours offerts</span>', '<span class="plan-first">الـ15 يوم الأولين بلاش</span>'),
    (">Arrêtez de deviner. Sachez exactement ce que votre activité vous rapporte.<",
     ">بطّل التخمين. اعرف بالضبط قدّاش يربّحك نشاطك.<"),
    (">Un tableau de bord complet&nbsp;: tous vos chiffres clés réunis sur un seul écran<",
     ">لوحة تحكّم كاملة: كلّ الأرقام المهمّة متاعك مجمّعة في شاشة وحدة<"),
    (">Votre vrai bénéfice chaque mois&nbsp;: ce qu'il vous reste vraiment, une fois tout payé<",
     ">ربحك الحقيقي كل شهر: اللي يبقالك بالحق بعد ما تخلّص كلّ شي<"),
    (">Une vente notée en quelques secondes, depuis votre téléphone, même en plein rush<",
     ">بيعة تتسجّل في ثواني من التليفون، حتى وقت الزحمة<"),
    (">Zéro impayé oublié&nbsp;: voyez qui vous doit de l'argent et depuis combien de jours<",
     ">ما يتنسّى حتى كريدي: شوف شكون يتسالك ومن قدّاش من يوم<"),
    (">Votre stock vous prévient avant la rupture, pour ne plus perdre une seule vente<",
     ">السلعة متاعك تنبّهك قبل ما تخلّص، باش ما تضيّع حتى بيعة<"),
    (">La marge de chacun de vos produits&nbsp;: sachez lesquels vous enrichissent vraiment<",
     ">الهامش متاع كل منتوج: اعرف أنهي واحد يربّحك بالحق<"),
    (">Pro et perso bien séparés&nbsp;: votre argent ne se mélange plus<",
     ">مصاريف الخدمة ومصاريف الدار مفرّقين: فلوسك ما عادش تتخلّط<"),
    (">Votre objectif du mois et votre année en un coup d'œil&nbsp;: voyez si vous avancez<",
     ">هدف الشهر والعام كامل في نظرة وحدة: شوف إذا قاعد تتقدّم<"),
    (">Essayer gratuitement pendant 15 jours<", ">جرّب بلاش 15 يوم<"),
    (">Ou payez à l'année<", ">ولا ادفع في العام<"),
    ("<s>468 TND</s> <b>390 TND</b> <span>/ an</span>", "<s>468 د.ت</s> <b>390 د.ت</b> <span>/ عام</span>"),
    (">2 mois offerts<", ">شهرين بلاش<"),
    ("<b>Services</b> Vous vendez des services (agence, coach, artisan, salon…)&nbsp;? Choisissez «&nbsp;Services&nbsp;» à l'inscription&nbsp;: fluX parle de prestations et de clients à encaisser, sans stock.",
     "<b>خدمات</b> تبيع خدمات (وكالة، كوتش، حرفي، صالون…)؟ اختار «خدمات» وقت التسجيل: fluX يحكي بالخدمات وبالحرفاء اللي لازم تقبض منهم، بلا سلعة."),
]:
    rep(fr, ar)

# ---------- demo ----------
for fr, ar in [
    (">Voir avant de se lancer<", ">شوف قبل ما تبدا<"),
    (">Demandez une démo avant de vous lancer<", ">اطلب ديمو قبل ما تبدا<"),
    (">Laissez votre prénom et votre numéro. Votre message est prêt dans WhatsApp, il ne reste qu'à l'envoyer. Et si vous préférez essayer tout de suite, l'essai gratuit vous attend.<",
     ">خلّيلنا اسمك ونومروك. الميساج يكون حاضر في واتساب، ما عليك كان تبعثو. وإذا تحب تجرّب توّا، التجربة المجانية تستنّى فيك.<"),
    ('>Votre prénom<', '>الاسم<'),
    ('placeholder="Prénom"', 'placeholder="الاسم"'),
    (">Merci d'indiquer votre prénom.<", ">من فضلك اكتب اسمك.<"),
    (">Votre numéro de téléphone<", ">نومرو التليفون<"),
    (">Merci d'indiquer un numéro de téléphone.<", ">من فضلك اكتب نومرو تليفون.<"),
    ('>Votre commerce <span style="font-weight:400;color:var(--muted);">(facultatif)</span><',
     '>التجارة متاعك <span style="font-weight:400;color:var(--muted);">(اختياري)</span><'),
    ('placeholder="Ex. : boutique de vêtements, pâtisserie…"', 'placeholder="مثلًا: حانوت حوايج، حلويات…"'),
    (">Demander ma démo sur WhatsApp<", ">نطلب الديمو على واتساب<"),
    (">Un message pré-rempli s'ouvre dans WhatsApp avec vos informations.<", ">يتحلّ ميساج حاضر في واتساب بالمعلومات متاعك.<"),
]:
    rep(fr, ar)
rep('href="https://wa.me/21623958603?text=Bonjour%2C%20je%20veux%20essayer%20fluX%20avec%20les%2015%20jours%20offerts."',
    'href="' + wa("عسلامة، نحب نجرّب fluX بالـ15 يوم بلاش.") + '"')

# ---------- FAQ ----------
for fr, ar in [
    (">Questions fréquentes<", ">أسئلة متكرّرة<"),
    (">Vous hésitez encore&nbsp;? C'est normal.<", ">مازلت متردّد؟ عادي.<"),
    (">Comment je paie, et quand&nbsp;?<", ">كيفاش نخلّص، ووقتاش؟<"),
    (">Vos 15 premiers jours sont offerts, donc rien à payer pour démarrer. Ensuite, pour l'instant, le paiement se fait en dinars, directement avec nous sur WhatsApp. Le paiement en ligne viendra plus tard.<",
     ">الـ15 يوم الأولين بلاش، يعني ما تخلّص حتى شي باش تبدا. من بعد، توّا، الخلاص يكون بالدينار، مباشرة معانا على واتساب. الخلاص أونلاين جاي بعد.<"),
    (">Que se passe-t-il à la fin des 15 jours offerts&nbsp;?<", ">شنوّة يصير في آخر الـ15 يوم المجانية؟<"),
    (">Nous vous demandons si vous souhaitez continuer. Rien n'est prélevé automatiquement.<",
     ">نسألوك إذا تحب تكمّل. حتى شي ما يتنحّى وحدو.<"),
    (">Puis-je voir une démo avant de commencer&nbsp;?<", ">نجّم نشوف ديمو قبل ما نبدا؟<"),
    (">Oui. Remplissez le petit formulaire «&nbsp;Demander une démo&nbsp;» plus haut&nbsp;: votre message est prêt dans WhatsApp, il ne reste qu'à l'envoyer.<",
     ">إيه. عمّر الفورميلار الصغير «اطلب ديمو» الفوق: الميساج يكون حاضر في واتساب، ما عليك كان تبعثو.<"),
    (">Je ne suis pas à l'aise avec la technologie. Est-ce pour moi&nbsp;?<", ">ما نيش متعوّد على التكنولوجيا. هذا ينجم يكون ليّا؟<"),
    (">Oui, c'est justement pour vous. L'application est pensée pour le téléphone, en français, en arabe ou en anglais, et nous vous accompagnons personnellement au démarrage.<",
     ">إيه، هو بالضبط ليك. التطبيق مصنوع للتليفون، بالعربي، بالفرنسي ولا بالأنقليزي، ونرافقوك شخصيًا في البداية.<"),
    (">Qu'est-ce qui est inclus dans l'offre&nbsp;?<", ">شنوّة اللي فيه العرض؟<"),
    (">Tout. Une seule offre, à 39&nbsp;TND par mois (ou 390&nbsp;TND par an, soit 2 mois offerts)&nbsp;: votre bénéfice du mois, les ventes, les dépenses, les impayés, le stock, les marges et l'historique de l'année.<",
     ">كلّ شي. عرض واحد، بـ39 د.ت في الشهر (ولا 390 د.ت في العام، يعني شهرين بلاش): ربح الشهر، البيعات، المصاريف، الكريدي، السلعة، الهوامش وتاريخ العام.<"),
    (">Je n'ai pas de stock, ou pas de clients à crédit. Est-ce utile&nbsp;?<", ">ما عنديش سلعة، ولا ما عنديش كليان بالكريدي. ينفعني؟<"),
    (">Oui. Vous utilisez ce dont vous avez besoin, le reste reste simplement vide. L'essentiel&nbsp;: savoir ce que vous gagnez vraiment.<",
     ">إيه. تستعمل اللي تحتاجو، والباقي يبقى فارغ ساكت. الأهمّ: تعرف قدّاش تربح بالحق.<"),
    (">L'application existe en quelles langues&nbsp;?<", ">التطبيق بأنهي لغات؟<"),
    (">En français, en arabe et en anglais.<", ">بالعربي، بالفرنسي وبالأنقليزي.<"),
    (">Qui me répond sur WhatsApp&nbsp;?<", ">شكون يجاوبني على واتساب؟<"),
    (">Une personne de l'équipe fluX, pas un robot. Cette personne vous explique comment démarrer et répond à vos questions.<",
     ">واحد من فريق fluX، موش روبو. يفسّرلك كيفاش تبدا ويجاوب على أسئلتك.<"),
    (">Poser ma question sur WhatsApp</a>", ">نسأل على واتساب</a>"),
]:
    rep(fr, ar)

# ---------- final ----------
for fr, ar in [
    ('<span class="eyebrow">Trouvez votre X.</span>', '<span class="eyebrow">لقى الـX متاعك.</span>'),
    (">Lancez votre essai maintenant, ou demandez une démo si vous préférez d'abord voir l'application.<",
     ">ابدا التجربة توّا، ولا اطلب ديمو إذا تحب تشوف التطبيق قبل.<"),
    ('<span>En dinars</span>', '<span>بالدينار</span>'),
    ("Vous préférez appeler ou écrire par SMS&nbsp;?", "تحب تكلّمنا ولا تبعثلنا SMS؟"),
    ('type="button">Copier</button>', 'type="button">انسخ</button>'),
]:
    rep(fr, ar)

# ---------- footer + sticky ----------
for fr, ar in [
    (">Trouvez votre X. Fait pour les commerçants et commerçantes de Tunisie.<", ">لقى الـX متاعك. مصنوع للتجّار والتاجرات في تونس.<"),
    (">Déjà un compte ? Se connecter<", ">عندك حساب؟ ادخل<"),
    ('aria-label="fluX sur Instagram"', 'aria-label="fluX على إنستغرام"'),
    ('aria-label="fluX sur Facebook"', 'aria-label="fluX على فايسبوك"'),
    ('<small>15 jours gratuits · <a href="#demo" tabindex="-1" style="font-weight:600;">اطلب ديمو</a></small>',
     '<small>15 يوم بلاش · <a href="#demo" tabindex="-1" style="font-weight:600;">اطلب ديمو</a></small>'),
]:
    rep(fr, ar)

# ---------- script strings (WhatsApp demo message, copy button) ----------
for fr, ar in [
    ('"Bonjour, je voudrais une démo de fluX."', '"عسلامة، نحب ديمو متاع fluX."'),
    ('"Prénom : "', '"الاسم: "'),
    ('"Téléphone : "', '"التليفون: "'),
    ('"Commerce : "', '"التجارة: "'),
    ("btn.textContent = 'Copié'", "btn.textContent = 'تنسخ'"),
    ("btn.textContent = 'Copier'", "btn.textContent = 'انسخ'"),
]:
    rep(fr, ar)

# ---------- landing v4 (oct. 2026) : textes propres à cette version ----------
for fr, ar in [
    ('<title>fluX — Combien vous reste-t-il vraiment ce mois-ci ?</title>', '<title>fluX — قدّاش يقعدلك بالحق هالشهر؟</title>'),
    ('<h1>Vous vendez tous les jours. Mais combien vous reste-t-il <em>vraiment</em>&nbsp;?</h1>',
     '<h1>تبيع كل نهار. أما قدّاش يقعدلك <em>بالحق</em>؟</h1>'),
    (">Ventes, dépenses, crédits clients et stock&nbsp;: fluX fait les calculs à votre place et vous montre votre vrai bénéfice, sur votre téléphone, en dinars.<",
     ">البيع، المصاريف، الكريدي والسلعة: fluX يعمل الحسابات في بلاصتك ويوريك الربح الحقيقي متاعك، من تليفونك، وبالدينار.<"),
    ('<span>15 jours offerts</span>', '<span>15 يوم بلاش</span>'),
    ('<span>Sans carte bancaire</span>', '<span>بلا كارطة بنكية</span>'),
    ('<span>Inscription en 1 minute</span>', '<span>التسجيل في دقيقة</span>'),
    ('>← Faites glisser pour voir les autres écrans →<', '>← اسحب باش تشوف الشاشات الأخرى →<'),
    (">L'argent rentre… et pourtant, à la fin du mois, il en manque.<", ">الفلوس تدخل… أما في آخر الشهر، ديما ناقصة.<"),
    (">« J'ai bien vendu ce mois-ci. Mais où est l'argent&nbsp;? »<", ">« بعت مليح هالشهر. أما وين الفلوس؟ »<"),
    (">L'argent du commerce et celui de la maison se mélangent dans la même caisse. Sans calcul, impossible de savoir si le mois a vraiment été bon.<",
     ">فلوس المشروع وفلوس الدار يتخلّطوا في نفس الكاسة. بلا حساب، ما تنجمش تعرف إذا الشهر كان مليح بالحق.<"),
    (">« Qui me doit encore de l'argent&nbsp;? »<", ">« شكون مازال يتسالني فلوس؟ »<"),
    (">Le crédit accordé aux clients s'oublie vite. Quelques dinars par-ci, quelques dinars par-là&nbsp;: c'est votre bénéfice qui s'en va.<",
     ">الكريدي اللي تعطيه لحرفائك يتنسى بالفيسع. شوية دنانير هوني، شوية دنانير غادي: هذاكا الربح متاعك اللي ماشي.<"),
    (">« Un client veut acheter… et le produit est épuisé&nbsp;! »<", ">« حريف جا يشري… والسلعة وفات! »<"),
    (">Chaque rupture que vous n'avez pas vue venir, c'est une vente qui part chez un concurrent. fluX vous prévient avant que le stock ne s'épuise.<",
     ">كل سلعة توفى بلا ما تحسّ، هي بيعة تمشي لغيرك. fluX ينبّهك قبل ما توفى.<"),
    ("Avec fluX, vous avez <em>la réponse</em> en un coup d'œil, chaque jour.", "مع fluX، عندك <em>الجواب</em> في لمحة، كل نهار."),
    (">Vos ventes, moins le coût de vos produits, moins vos dépenses. Le bénéfice et le cash du mois se calculent tout seuls.<",
     ">البيع متاعك، ناقص تكلفة السلعة، ناقص المصاريف. الربح والكاش متاع الشهر يتحسبوا وحدهم.<"),
    ("<h3>Les crédits clients, enfin visibles</h3><p>Qui vous doit combien, directement sur votre tableau de bord. Plus rien ne s'oublie.</p>",
     "<h3>الكريدي، أخيرًا قدّام عينيك</h3><p>شكون مازال ما خلّصكش، مباشرة في لوحة التحكم. حتى شي ما يتنسى.</p>"),
    (">Démarrer prend une minute<", ">تبدا في دقيقة<"),
    ("<h3>Créez votre compte</h3><p>Votre e-mail et un mot de passe, c'est tout. Gratuit, sans carte bancaire.</p>",
     "<h3>اعمل حسابك</h3><p>الإيميل متاعك وكلمة سرّ، وبرّا. بلاش، وبلا كارطة بنكية.</p>"),
    ("<h3>On vous aide à démarrer</h3><p>Une vraie personne vous accompagne sur WhatsApp pour ajouter vos produits et vos premières ventes.</p>",
     "<h3>نعاونوك باش تبدا</h3><p>عبد حقيقي يرافقك على واتساب باش تزيد السلعة متاعك وأوّل بيعاتك.</p>"),
    ("<h3>Vous voyez votre vrai bénéfice</h3><p>Dès vos premières ventes et dépenses, fluX calcule ce que vous gagnez. Les 15 premiers jours sont offerts.</p>",
     "<h3>تشوف الربح الحقيقي متاعك</h3><p>من أوّل بيعات ومصاريف، fluX يحسبلك قدّاش تربح. والـ15 يوم الأولين بلاش.</p>"),
    (">Qui est derrière fluX&nbsp;?<", ">شكون ورا fluX؟<"),
    (">Une personne, pas un robot<", ">عبد حقيقي، موش روبو<"),
    ('alt="Nada, fondatrice de fluX"', 'alt="ندى، مؤسِّسة fluX"'),
    ("« TEXTE À ÉCRIRE : qui vous êtes, pourquoi vous avez créé fluX, et que c'est vous qui répondez sur WhatsApp. »",
     "« نص باش يتكتب: شكونك، علاش عملت fluX، وإنّك إنتِ اللي تجاوب على واتساب. »"),
    ("<b>Nada, fondatrice de fluX</b>", "<b>ندى، مؤسِّسة fluX</b>"),
    (">Vos 15 premiers jours sont gratuits. Commencez en une minute.<", ">الـ15 يوم الأولين بلاش. ابدا في دقيقة.<"),
    ("</style>", "  html[dir=\"rtl\"] .founder{ text-align:right; }\n  @media (max-width:560px){ html[dir=\"rtl\"] .founder{ text-align:center; } }\n</style>"),
]:
    if fr not in s: sys.exit(f"MANQUANT: {fr[:90]}")
    s = s.replace(fr, ar, 1 if fr == "</style>" else -1)

open(DST, "w", encoding="utf-8").write(s)
print("OK", DST, len(s))
