import type { LegalDoc } from "./types";

/* Cookie Policy. Lists every cookie and browser-storage item the site sets
 * today. The cookies are all strictly necessary. Cookieless page counts and
 * browser error reports load only after "Allow" in the consent banner
 * (components/legal/CookieNotice). Anything else optional needs its own yes
 * there first, and an update here. */

export const cookiesEn: LegalDoc = {
  eyebrow: "Cookies",
  title: "Cookie Policy",
  lead: "The cookies and browser storage Gamers Exile uses, and why none of them track you.",
  metaDescription:
    "The cookies and local storage Gamers Exile uses: only what is strictly necessary for sign-in, language, security and your display choices, plus page counts only if you allow them. No tracking.",
  updatedLabel: "Last updated",
  contentsLabel: "Contents",
  sections: [
    {
      id: "what",
      heading: "What cookies are",
      blocks: [
        {
          p: "Cookies are small files a website stores in your browser. Local storage works the same way but stays in your browser and isn't sent to the site. Both can be \"strictly necessary\" (the site can't work without them) or optional (for example analytics or advertising).",
        },
      ],
    },
    {
      id: "cookies",
      heading: "Cookies we use",
      blocks: [
        { p: "Gamers Exile uses only strictly necessary cookies:" },
        {
          table: {
            head: ["Cookie", "Set by", "Purpose", "Lasts"],
            rows: [
              ["ge_lang", "Gamers Exile", "Remembers the language you chose", "1 year"],
              ["__session, __client_uat, __clerk_*", "Clerk", "Keeps you signed in securely", "Session to 1 year"],
              ["__cf_bm, cf_clearance", "Cloudflare", "Protection against bots and attacks", "Up to 1 year"],
            ],
          },
        },
      ],
    },
    {
      id: "storage",
      heading: "Browser storage",
      blocks: [
        {
          table: {
            head: ["Item", "Purpose", "Lasts"],
            rows: [
              ["ge_analytics", "Remembers whether you allowed page counts and error reports", "Until you clear your browser data"],
              ["ge_theme", "Remembers whether you chose the light or dark theme", "Until you clear your browser data"],
            ],
          },
        },
        { p: "These stay in your browser and are never sent to us." },
      ],
    },
    {
      id: "third-party",
      heading: "Content from other services",
      blocks: [
        {
          p: "Some pages load images or scripts from other services: profile pictures from Clerk, leaderboard avatars from Discord, and Cloudflare's bot check on sign-in pages. Your browser sends these services your IP address to fetch the content. They don't set tracking cookies through Gamers Exile.",
        },
      ],
    },
    {
      id: "no-tracking",
      heading: "No tracking",
      blocks: [
        {
          p: "We use no advertising, social media or other tracking cookies, pixels or scripts. With your permission only, we count the pages opened and how fast they loaded (through PostHog) and receive a report when a page breaks (through Sentry). Both go through gamersexile.net, set no cookies and build no profile of you. Nothing loads before you choose, Allow and No thanks are equal, and you can change your mind at any time with \"Analytics choice\" at the bottom of every page. If your browser sends Do Not Track or Global Privacy Control, we don't count your visit even if you allowed it.",
        },
      ],
    },
    {
      id: "control",
      heading: "Controlling cookies",
      blocks: [
        {
          p: "You can block or delete cookies in your browser settings. If you block the necessary ones, signing in and some security checks will stop working.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes and contact",
      blocks: [
        { p: "We will post any update here and change the date at the top. Questions: hello@gamersexile.net" },
      ],
    },
  ],
};

export const cookiesAr: LegalDoc = {
  eyebrow: "ملفات تعريف الارتباط",
  title: "سياسة ملفات تعريف الارتباط",
  lead: "ملفات تعريف الارتباط وتخزين المتصفح التي يستخدمها Gamers Exile، ولماذا لا يتتبعك أي منها.",
  metaDescription:
    "ملفات تعريف الارتباط والتخزين المحلي التي يستخدمها Gamers Exile: فقط ما هو ضروري لتسجيل الدخول واللغة والأمان وخيارات العرض، مع إحصاء للصفحات فقط إذا سمحت به. لا تتبع.",
  updatedLabel: "آخر تحديث",
  contentsLabel: "المحتويات",
  sections: [
    {
      id: "what",
      heading: "ما هي ملفات تعريف الارتباط",
      blocks: [
        {
          p: "ملفات تعريف الارتباط ملفات صغيرة يخزّنها الموقع في متصفحك. ويعمل التخزين المحلي بالطريقة نفسها لكنه يبقى في متصفحك ولا يُرسَل إلى الموقع. وقد يكون كلاهما \"ضروريًا\" (لا يعمل الموقع بدونه) أو اختياريًا (مثل التحليلات أو الإعلانات).",
        },
      ],
    },
    {
      id: "cookies",
      heading: "ملفات تعريف الارتباط التي نستخدمها",
      blocks: [
        { p: "لا يستخدم Gamers Exile إلا ملفات تعريف الارتباط الضرورية:" },
        {
          table: {
            head: ["الملف", "مصدره", "الغرض", "المدة"],
            rows: [
              ["ge_lang", "Gamers Exile", "يتذكّر اللغة التي اخترتها", "سنة واحدة"],
              ["__session و__client_uat و__clerk_*", "Clerk", "يبقيك مسجّل الدخول بأمان", "من مدة الجلسة حتى سنة"],
              ["__cf_bm وcf_clearance", "Cloudflare", "الحماية من الروبوتات والهجمات", "حتى سنة"],
            ],
          },
        },
      ],
    },
    {
      id: "storage",
      heading: "تخزين المتصفح",
      blocks: [
        {
          table: {
            head: ["العنصر", "الغرض", "المدة"],
            rows: [
              ["ge_analytics", "يتذكّر ما إذا سمحت بإحصاء الصفحات وتقارير الأخطاء", "حتى تمسح بيانات متصفحك"],
              ["ge_theme", "يتذكّر اختيارك للمظهر الفاتح أو الداكن", "حتى تمسح بيانات متصفحك"],
            ],
          },
        },
        { p: "تبقى هذه العناصر في متصفحك ولا تُرسَل إلينا أبدًا." },
      ],
    },
    {
      id: "third-party",
      heading: "محتوى من خدمات أخرى",
      blocks: [
        {
          p: "تحمّل بعض الصفحات صورًا أو برامج نصية من خدمات أخرى: صور الملفات الشخصية من Clerk، والصور الرمزية في لوحة الصدارة من Discord، وفحص الروبوتات من Cloudflare في صفحات تسجيل الدخول. يرسل متصفحك عنوان IP الخاص بك إلى هذه الخدمات لجلب المحتوى، ولا تضع هذه الخدمات ملفات تتبع عبر Gamers Exile.",
        },
      ],
    },
    {
      id: "no-tracking",
      heading: "لا تتبع",
      blocks: [
        {
          p: "لا نستخدم ملفات تعريف ارتباط أو وحدات بكسل أو برامج نصية للإعلانات أو مواقع التواصل أو أي تتبع آخر. وبإذنك فقط، نُحصي الصفحات المفتوحة وسرعة تحميلها (عبر PostHog) ونتلقى تقريرًا عند تعطّل صفحة (عبر Sentry). يمرّ كلاهما عبر gamersexile.net، ولا يضعان ملفات تعريف ارتباط ولا يبنيان ملفًا عنك. لا يُحمَّل شيء قبل أن تختار، وخيارا السماح والرفض متساويان، ويمكنك تغيير رأيك في أي وقت من \"خيار التحليلات\" أسفل كل صفحة. وإذا أرسل متصفحك إشارة Do Not Track أو Global Privacy Control فلن نُحصي زيارتك حتى إن سمحت.",
        },
      ],
    },
    {
      id: "control",
      heading: "التحكم في ملفات تعريف الارتباط",
      blocks: [
        {
          p: "يمكنك حظر ملفات تعريف الارتباط أو حذفها من إعدادات متصفحك. وإذا حظرت الملفات الضرورية، سيتوقف تسجيل الدخول وبعض فحوص الأمان عن العمل.",
        },
      ],
    },
    {
      id: "changes",
      heading: "التعديلات والتواصل",
      blocks: [{ p: "ننشر أي تحديث هنا ونغيّر التاريخ في أعلى الصفحة. للأسئلة: hello@gamersexile.net" }],
    },
  ],
};
