import type { LegalDoc } from "./types";

/* Privacy Policy. Describes the site as it runs today: accounts (Clerk),
 * teams, clips, reactions and reports (Cloudflare D1/R2), consent records,
 * request logs. Cookies are in cookies.ts. Update it BEFORE adding any new
 * data type, vendor, payment, analytics, email or AI feature. Retention
 * periods must match lib/retention.ts. */

export const privacyEn: LegalDoc = {
  eyebrow: "Privacy",
  title: "Privacy Policy",
  lead: "What Gamers Exile collects, why, who it is shared with, how long we keep it, and the choices you have.",
  metaDescription:
    "How Gamers Exile handles your personal data: what we collect, why, who we share it with, how long we keep it and how to download or delete it.",
  updatedLabel: "Last updated",
  contentsLabel: "Contents",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      blocks: [
        {
          p: "Gamers Exile (gamersexile.net and gamersexile.org) is a gaming community site run by the Gamers Exile team. We decide how your personal data is used, which makes us its \"controller\". The company that operates the site is being registered; its name and address will be added here as soon as it is, together with our representative in the EU if the law requires one.",
        },
        { p: "For anything about your data, email hello@gamersexile.net." },
      ],
    },
    {
      id: "age",
      heading: "Who can use Gamers Exile",
      blocks: [
        {
          p: "Gamers Exile is for people aged 18 or over. You confirm your age when you join, and we record that you did. We don't knowingly collect data from anyone younger. If we learn that an account belongs to someone under 18, we close it and delete its data. If you believe a child has signed up, tell us at hello@gamersexile.net.",
        },
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect and why",
      blocks: [
        { p: "We collect only what we need to run the features you use:" },
        {
          table: {
            head: ["Data", "Why we use it", "Legal basis", "How long we keep it"],
            rows: [
              [
                "Account: email address, how you sign in (Discord, Google, Twitch or email), and the username, name and profile picture that sign-in provides",
                "To create your account and keep it secure",
                "Contract",
                "While your account is open; deleted when you delete your account",
              ],
              [
                "Profile: display name, avatar, and the Discord username you add",
                "To show who posted a clip or joined a team. Your Discord username is shown only to members of your teams",
                "Contract",
                "While your account is open, or until you remove it",
              ],
              [
                "Agreement records: which version of the Terms and this policy you accepted and when, your age confirmation, and your choice about news emails",
                "To show what you agreed to and respect your choices",
                "Legal obligation; consent (news emails)",
                "While your account is open",
              ],
              [
                "Teams: teams you create or join, your role, invite links",
                "To run teams",
                "Contract",
                "Until the team is disbanded or you leave it; invite links expire after 1 to 30 days and are deleted 30 days later",
              ],
              [
                "Clips: the videos and poster images you upload, their title, description, game, size and length",
                "To publish your highlights. Trimming and compression happen in your browser; only the finished clip is uploaded",
                "Contract",
                "Until you or a moderator delete them; unfinished uploads are deleted after 1 day",
              ],
              ["Reactions you give", "To show reactions on clips", "Contract", "While the clip exists, or until you remove the reaction"],
              [
                "Reports you make",
                "To keep the community safe and handle appeals",
                "Legitimate interests (safety)",
                "12 months, then deleted automatically",
              ],
              [
                "Technical data: IP address, browser and request details, error and security logs",
                "Security, preventing abuse (for example rate limits) and fixing faults",
                "Legitimate interests",
                "Up to 30 days",
              ],
              [
                "Page counts and browser error reports, only if you allow them: the page opened, how fast it loaded, the site you came from, your browser, system, screen size, language and time zone, and what went wrong when a page breaks. No cookies, account or name",
                "To see which pages are useful and fix what breaks",
                "Consent",
                "Page counts up to 1 year, error reports up to 90 days; no individual profile is built",
              ],
            ],
          },
        },
        {
          p: "We do not sell your personal data, show advertising, or follow you to other sites. We count visits only if you allow it. We do not make decisions about you based solely on automated processing. The only automated step is that a clip reported by several established members is hidden until a moderator reviews it.",
        },
        {
          p: "The leaderboard shows the public ranking of our Discord server as published by MEE6 (usernames, avatars, levels and XP). MEE6 controls that data; to change what it publishes, use your MEE6 or Discord settings or contact MEE6.",
        },
      ],
    },
    {
      id: "emails",
      heading: "Emails",
      blocks: [
        {
          p: "We send account emails (such as sign-in codes) through Clerk because the service needs them, and one welcome email through Resend when you join. We send news and event emails only if you tick the separate, optional box for them; it is never pre-ticked and isn't needed to use the site. You can change your mind at any time on your Account page, and every news email will include an unsubscribe link. We don't send any news emails today.",
        },
      ],
    },
    {
      id: "ai",
      heading: "Artificial intelligence",
      blocks: [
        {
          p: "We don't use your clips, profile or any other personal data to train artificial intelligence models, and we don't sell or license them to anyone who does. Our site tells known AI-training crawlers not to collect its pages. Gamers Exile has no AI features; if we ever add one, we will update this policy first and label anything AI-generated.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "Who we share data with",
      blocks: [
        {
          table: {
            head: ["Who", "What for", "Where"],
            rows: [
              ["Clerk", "Sign-in, account management, account emails and hosting profile pictures", "United States"],
              ["Cloudflare", "Hosting, database, file storage, security and bot protection", "Global network"],
              ["Resend", "Sending the welcome email, using your email address", "United States"],
              ["Sentry", "Error reports, with email addresses and private links removed first. Reports from your browser are sent only if you allow them", "European Union"],
              ["PostHog", "Page counts, only if you allow them. It turns your IP address and browser into a code that changes daily, then drops the address", "European Union"],
              [
                "Discord, Google, Twitch",
                "Only if you sign in with them: they confirm who you are and share your basic profile with us",
                "Their own locations",
              ],
              [
                "Discord (images)",
                "Leaderboard avatars load from Discord's image servers, which receive your IP address when your browser fetches them",
                "United States",
              ],
              ["Authorities", "Only when the law requires it", "The country concerned"],
            ],
          },
        },
        {
          p: "Clerk, Cloudflare, Resend, Sentry and PostHog process data on our behalf, under terms that require them to protect it and use it only to provide their service to us.",
        },
      ],
    },
    {
      id: "transfers",
      heading: "International transfers",
      blocks: [
        {
          p: "Your data may be processed outside your country, including in the United States. For people in the EU, the EEA and the UK, we rely on the EU-US Data Privacy Framework where the provider is certified, and otherwise on the European Commission's Standard Contractual Clauses. For people in Saudi Arabia, Egypt and other countries with their own transfer rules, we rely on the safeguards those laws allow.",
        },
      ],
    },
    {
      id: "rights",
      heading: "Your rights",
      blocks: [
        {
          list: [
            "See the personal data we hold about you and get a copy",
            "Correct data that is wrong",
            "Delete your account and the data linked to it",
            "Receive your data in a portable format",
            "Object to or restrict how we use it",
            "Withdraw consent at any time, where we rely on consent",
            "Complain to a data protection authority",
          ],
        },
        {
          p: "You can do the most common things yourself on your Account page: download all your data as a file, remove your Discord username, change your email choice, and delete your account. Deleting your account removes your profile, clips, reactions, reports, team memberships and sign-in account straight away. Teams you captain pass to their longest-standing member, or are disbanded if you are the only member.",
        },
        {
          p: "For anything else, email hello@gamersexile.net from the address on your account. We reply within one month.",
        },
        {
          p: "You can complain to your local data protection authority in the EU, the UAE Data Office, the Saudi Data and AI Authority (SDAIA), Egypt's Personal Data Protection Centre, or the authority in your country.",
        },
      ],
    },
    {
      id: "security",
      heading: "Security",
      blocks: [
        {
          p: "Connections to the site are encrypted, access to data is limited to the people who run the site, requests are rate-limited, and uploaded files are checked and stored privately. If a breach is likely to put you at risk, we will tell you and the relevant authorities within the time the law requires.",
        },
      ],
    },
    {
      id: "cookies",
      heading: "Cookies",
      blocks: [
        {
          p: "We use only cookies that are strictly necessary for the site to work, and no tracking cookies. Our Cookie Policy lists each one, and explains the page counts you can allow.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [
        {
          p: "We will post any update here and change the date at the top. For significant changes, we will ask you to review and accept the new version the next time you use the site.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [{ p: "Questions or requests: hello@gamersexile.net" }],
    },
  ],
};

export const privacyAr: LegalDoc = {
  eyebrow: "الخصوصية",
  title: "سياسة الخصوصية",
  lead: "ما الذي يجمعه Gamers Exile، ولماذا، ومع من نشاركه، ومدة الاحتفاظ به، وما الخيارات المتاحة لك.",
  metaDescription:
    "كيف يتعامل Gamers Exile مع بياناتك الشخصية: ما نجمعه، ولماذا، ومع من نشاركه، ومدة الاحتفاظ به، وكيف تنزّله أو تحذفه.",
  updatedLabel: "آخر تحديث",
  contentsLabel: "المحتويات",
  sections: [
    {
      id: "who-we-are",
      heading: "من نحن",
      blocks: [
        {
          p: "Gamers Exile (gamersexile.net وgamersexile.org) موقع لمجتمع الألعاب يديره فريق Gamers Exile. نحن من يحدد كيفية استخدام بياناتك الشخصية، أي أننا \"المتحكم\" فيها. الشركة المشغّلة للموقع قيد التسجيل، وسنضيف اسمها وعنوانها هنا فور اكتمال ذلك، ومعهما ممثلنا في الاتحاد الأوروبي إن كان القانون يشترط تعيينه.",
        },
        { p: "لأي أمر يخص بياناتك، راسلنا على hello@gamersexile.net" },
      ],
    },
    {
      id: "age",
      heading: "من يحق له استخدام الموقع",
      blocks: [
        {
          p: "Gamers Exile مخصص لمن بلغوا 18 عامًا فأكثر. تؤكد عمرك عند الانضمام، ونسجّل أنك أكدته. لا نجمع عن علم بيانات أي شخص أصغر سنًا. إذا تبيّن لنا أن حسابًا يعود لشخص دون 18 عامًا، نغلقه ونحذف بياناته. وإذا كنت تعتقد أن طفلًا قد سجّل، فأبلغنا على hello@gamersexile.net",
        },
      ],
    },
    {
      id: "what-we-collect",
      heading: "البيانات التي نجمعها ولماذا",
      blocks: [
        { p: "لا نجمع إلا ما نحتاجه لتشغيل الميزات التي تستخدمها:" },
        {
          table: {
            head: ["البيانات", "سبب استخدامها", "الأساس القانوني", "مدة الاحتفاظ"],
            rows: [
              [
                "الحساب: البريد الإلكتروني، وطريقة تسجيل الدخول (Discord أو Google أو Twitch أو البريد الإلكتروني)، واسم المستخدم والاسم والصورة التي توفرها تلك الخدمة",
                "إنشاء حسابك وحمايته",
                "العقد",
                "طوال مدة الحساب، وتُحذف عند حذفك للحساب",
              ],
              [
                "الملف الشخصي: الاسم الظاهر والصورة الرمزية واسم المستخدم في Discord الذي تضيفه",
                "إظهار صاحب المقطع أو عضو الفريق. لا يرى اسمك في Discord إلا أعضاء فرقك",
                "العقد",
                "طوال مدة الحساب أو حتى تحذفه",
              ],
              [
                "سجلات الموافقة: نسخة الشروط وهذه السياسة التي وافقت عليها وتاريخ ذلك، وتأكيد عمرك، واختيارك بشأن الرسائل الإخبارية",
                "إثبات ما وافقت عليه واحترام اختياراتك",
                "الالتزام القانوني؛ الموافقة (الرسائل الإخبارية)",
                "طوال مدة الحساب",
              ],
              [
                "الفرق: الفرق التي تنشئها أو تنضم إليها، ودورك فيها، وروابط الدعوة",
                "إدارة الفرق",
                "العقد",
                "حتى حلّ الفريق أو مغادرتك له، وتنتهي روابط الدعوة بعد يوم إلى 30 يومًا وتُحذف بعد 30 يومًا من ذلك",
              ],
              [
                "المقاطع: الفيديوهات وصور الغلاف التي ترفعها، وعناوينها، ووصفها، واللعبة، والحجم والمدة",
                "نشر لقطاتك. يتم القص والضغط داخل متصفحك، ولا يُرفع إلا المقطع النهائي",
                "العقد",
                "حتى تحذفها أنت أو المشرف، وتُحذف عمليات الرفع غير المكتملة بعد يوم واحد",
              ],
              ["التفاعلات التي تقدمها", "إظهار التفاعلات على المقاطع", "العقد", "ما دام المقطع موجودًا أو حتى تزيل التفاعل"],
              [
                "البلاغات التي تقدمها",
                "حماية المجتمع ومعالجة الاعتراضات",
                "المصلحة المشروعة (السلامة)",
                "12 شهرًا، ثم تُحذف تلقائيًا",
              ],
              [
                "البيانات التقنية: عنوان IP، وتفاصيل المتصفح والطلبات، وسجلات الأخطاء والأمان",
                "الأمان ومنع الإساءة (مثل تحديد عدد الطلبات) وإصلاح الأعطال",
                "المصلحة المشروعة",
                "حتى 30 يومًا",
              ],
              [
                "إحصاء الصفحات وتقارير أخطاء المتصفح، فقط إذا سمحت بها: الصفحة التي فُتحت، وسرعة تحميلها، والموقع الذي جئت منه، ومتصفحك ونظامك وحجم شاشتك ولغتك ومنطقتك الزمنية، وما حدث عند تعطّل صفحة. دون ملفات تعريف ارتباط أو حساب أو اسم",
                "معرفة الصفحات المفيدة وإصلاح الأعطال",
                "الموافقة",
                "إحصاء الصفحات حتى سنة، وتقارير الأخطاء حتى 90 يومًا؛ ولا يُبنى أي ملف فردي",
              ],
            ],
          },
        },
        {
          p: "لا نبيع بياناتك الشخصية، ولا نعرض إعلانات، ولا نتتبعك إلى مواقع أخرى. ولا نُحصي الزيارات إلا إذا سمحت بذلك. ولا نتخذ قرارات بشأنك تعتمد على المعالجة الآلية وحدها. الخطوة الآلية الوحيدة هي إخفاء المقطع الذي يبلّغ عنه عدد من الأعضاء الموثوقين حتى يراجعه المشرف.",
        },
        {
          p: "تعرض لوحة الصدارة الترتيب العام لخادم Discord الخاص بنا كما ينشره MEE6 (أسماء المستخدمين والصور الرمزية والمستويات ونقاط الخبرة). يتحكم MEE6 في هذه البيانات، ولتغيير ما ينشره استخدم إعدادات MEE6 أو Discord أو تواصل مع MEE6.",
        },
      ],
    },
    {
      id: "emails",
      heading: "الرسائل البريدية",
      blocks: [
        {
          p: "نرسل رسائل الحساب (مثل رموز تسجيل الدخول) عبر Clerk لأن الخدمة تحتاجها، ورسالة ترحيب واحدة عبر Resend عند انضمامك. ولا نرسل الرسائل الإخبارية ورسائل الفعاليات إلا إذا حدّدت المربع الاختياري المنفصل الخاص بها؛ وهو غير محدَّد مسبقًا أبدًا، ولا يلزم لاستخدام الموقع. يمكنك تغيير رأيك في أي وقت من صفحة حسابك، وستتضمن كل رسالة إخبارية رابطًا لإلغاء الاشتراك. لا نرسل أي رسائل إخبارية حاليًا.",
        },
      ],
    },
    {
      id: "ai",
      heading: "الذكاء الاصطناعي",
      blocks: [
        {
          p: "لا نستخدم مقاطعك أو ملفك الشخصي أو أي بيانات شخصية أخرى لتدريب نماذج الذكاء الاصطناعي، ولا نبيعها أو نرخّصها لمن يفعل ذلك. ويطلب موقعنا من برامج الزحف المعروفة الخاصة بتدريب الذكاء الاصطناعي عدم جمع صفحاته. لا يتضمن Gamers Exile أي ميزات ذكاء اصطناعي، وإذا أضفنا واحدة يومًا ما، سنحدّث هذه السياسة أولًا ونضع علامة على أي محتوى مولَّد بالذكاء الاصطناعي.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "مع من نشارك البيانات",
      blocks: [
        {
          table: {
            head: ["الجهة", "الغرض", "المكان"],
            rows: [
              ["Clerk", "تسجيل الدخول وإدارة الحسابات ورسائل الحساب واستضافة صور الملفات الشخصية", "الولايات المتحدة"],
              ["Cloudflare", "الاستضافة وقاعدة البيانات وتخزين الملفات والأمان والحماية من الروبوتات", "شبكة عالمية"],
              ["Resend", "إرسال رسالة الترحيب إلى بريدك الإلكتروني", "الولايات المتحدة"],
              ["Sentry", "تقارير الأخطاء، بعد إزالة عناوين البريد والروابط الخاصة. ولا تُرسل التقارير من متصفحك إلا إذا سمحت بها", "الاتحاد الأوروبي"],
              ["PostHog", "إحصاء الصفحات، فقط إذا سمحت به. يحوّل عنوان IP ومتصفحك إلى رمز يتغيّر يوميًا ثم يتخلّص من العنوان", "الاتحاد الأوروبي"],
              [
                "Discord وGoogle وTwitch",
                "فقط إذا سجّلت الدخول عبرها: تؤكد هويتك وتشاركنا ملفك الأساسي",
                "مواقعها الخاصة",
              ],
              [
                "Discord (الصور)",
                "تُحمَّل الصور الرمزية في لوحة الصدارة من خوادم صور Discord، التي تتلقى عنوان IP الخاص بك عندما يجلبها متصفحك",
                "الولايات المتحدة",
              ],
              ["الجهات الرسمية", "فقط عندما يفرض القانون ذلك", "الدولة المعنية"],
            ],
          },
        },
        {
          p: "تعالج Clerk وCloudflare وResend وSentry وPostHog البيانات نيابة عنا، بموجب شروط تُلزمها بحمايتها وعدم استخدامها إلا لتقديم خدماتها لنا.",
        },
      ],
    },
    {
      id: "transfers",
      heading: "نقل البيانات خارج بلدك",
      blocks: [
        {
          p: "قد تُعالَج بياناتك خارج بلدك، بما في ذلك في الولايات المتحدة. لمستخدمي الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية والمملكة المتحدة، نعتمد إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة إن كان المزوّد معتمدًا فيه، وإلا فالبنود التعاقدية القياسية الصادرة عن المفوضية الأوروبية. ولمستخدمي المملكة العربية السعودية ومصر وغيرهما من الدول التي لديها قواعد خاصة بالنقل، نعتمد الضمانات التي تسمح بها تلك القوانين.",
        },
      ],
    },
    {
      id: "rights",
      heading: "حقوقك",
      blocks: [
        {
          list: [
            "الاطلاع على بياناتك الشخصية لدينا والحصول على نسخة منها",
            "تصحيح البيانات غير الدقيقة",
            "حذف حسابك والبيانات المرتبطة به",
            "الحصول على بياناتك بصيغة قابلة للنقل",
            "الاعتراض على استخدامها أو تقييده",
            "سحب موافقتك في أي وقت عندما نعتمد على الموافقة",
            "تقديم شكوى إلى جهة حماية البيانات",
          ],
        },
        {
          p: "يمكنك القيام بالأمور الأكثر شيوعًا بنفسك من صفحة حسابك: تنزيل جميع بياناتك في ملف، وإزالة اسم المستخدم في Discord، وتغيير اختيارك بشأن الرسائل البريدية، وحذف حسابك. يؤدي حذف الحساب فورًا إلى حذف ملفك الشخصي ومقاطعك وتفاعلاتك وبلاغاتك وعضويتك في الفرق وحساب تسجيل الدخول. وتنتقل قيادة الفرق التي تقودها إلى أقدم عضو فيها، أو تُحلّ إذا كنت العضو الوحيد.",
        },
        {
          p: "لأي طلب آخر، راسلنا على hello@gamersexile.net من البريد المسجّل في حسابك، وسنرد خلال شهر.",
        },
        {
          p: "يمكنك تقديم شكوى إلى جهة حماية البيانات المحلية في الاتحاد الأوروبي، أو مكتب الإمارات للبيانات، أو الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)، أو مركز حماية البيانات الشخصية في مصر، أو الجهة المختصة في بلدك.",
        },
      ],
    },
    {
      id: "security",
      heading: "الأمان",
      blocks: [
        {
          p: "الاتصال بالموقع مشفّر، والوصول إلى البيانات مقصور على القائمين على الموقع، وعدد الطلبات محدود، والملفات المرفوعة تُفحص وتُخزَّن بشكل خاص. إذا وقع اختراق يُرجَّح أن يعرّضك للخطر، نبلغك ونبلغ الجهات المختصة خلال المهلة التي يحددها القانون.",
        },
      ],
    },
    {
      id: "cookies",
      heading: "ملفات تعريف الارتباط",
      blocks: [
        {
          p: "لا نستخدم إلا ملفات تعريف الارتباط الضرورية لعمل الموقع، ولا نستخدم أي تتبع. تسرد سياسة ملفات تعريف الارتباط كل ملف منها.",
        },
      ],
    },
    {
      id: "changes",
      heading: "التعديلات على هذه السياسة",
      blocks: [
        {
          p: "ننشر أي تحديث هنا ونغيّر التاريخ في أعلى الصفحة. وفي حال التعديلات الجوهرية، نطلب منك مراجعة النسخة الجديدة والموافقة عليها عند استخدامك التالي للموقع.",
        },
      ],
    },
    {
      id: "contact",
      heading: "التواصل",
      blocks: [{ p: "للأسئلة أو الطلبات: hello@gamersexile.net" }],
    },
  ],
};
