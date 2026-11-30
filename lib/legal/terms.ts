import type { LegalDoc } from "./types";

/* Terms of Service. Written for the site as it runs today: everything is
 * free, no purchases, subscriptions, paid entry, virtual currency or prize
 * draws. Refunds are in refunds.ts. Rewrite the "free", "tournaments" and
 * refund sections (and get them reviewed) BEFORE adding anything paid. */

export const termsEn: LegalDoc = {
  eyebrow: "Terms",
  title: "Terms of Service",
  lead: "The rules for using Gamers Exile.",
  metaDescription:
    "The Gamers Exile terms of service: who can join, teams, clips, community rules, copyright complaints, moderation and appeals, and tournaments.",
  updatedLabel: "Last updated",
  contentsLabel: "Contents",
  sections: [
    {
      id: "agreement",
      heading: "Agreement",
      blocks: [
        {
          p: "These terms apply when you use gamersexile.net or gamersexile.org (\"Gamers Exile\", \"we\"). When you join, we ask you to tick a box to accept them and our Privacy Policy, and another to confirm you are 18 or older. We record which version you accepted and when. If we change these terms significantly, we will ask you to accept the new version before you continue. The Gamers Exile Discord server is also governed by Discord's own terms.",
        },
      ],
    },
    {
      id: "eligibility",
      heading: "Who can join",
      blocks: [
        {
          list: [
            "You must be 18 or older.",
            "One account per person. Don't sell, share or transfer accounts.",
            "Keep your sign-in secure; you are responsible for what happens on your account.",
            "Use a name and details that aren't misleading or offensive.",
          ],
        },
      ],
    },
    {
      id: "free",
      heading: "Gamers Exile is free",
      blocks: [
        {
          p: "Everything on Gamers Exile is currently free: membership, teams, clips, reactions and tournaments. We don't sell anything on the site. There are no subscriptions or automatic renewals, no paid entries, paid random rewards, loot boxes, betting, wagering or virtual currency, and you can't buy, sell or trade anything through the site.",
        },
        {
          p: "If we ever offer a subscription, we will show the price, how often you are charged and that it renews automatically before you pay, remind you before a renewal where the law requires it, and let you cancel online from your account in a few clicks. Our Refund Policy explains your rights.",
        },
      ],
    },
    {
      id: "teams",
      heading: "Teams",
      blocks: [
        {
          list: [
            "You can be on one team per game.",
            "The captain can edit the team, remove members, hand over captaincy, create and revoke invite links, and disband the team.",
            "Invite links can expire and have a use limit. Anyone with a valid link can join, so share them carefully.",
            "You need to add your Discord username to join a team. Only members of your teams can see it.",
            "Team names, tags and descriptions must follow the conduct rules below.",
          ],
        },
      ],
    },
    {
      id: "content",
      heading: "Your clips and content",
      blocks: [
        {
          list: [
            "You keep ownership of the clips, names and other content you post.",
            "You give us a non-exclusive, worldwide, royalty-free licence to host, show, copy and share your content on Gamers Exile and our official channels (such as our Discord and social accounts) while it is on the site, plus a reasonable time to remove copies after you delete it.",
            "This licence doesn't let us, or anyone we work with, use your content to train artificial intelligence models.",
            "Only post what you have the right to post. Game footage must follow the publisher's content policy, and don't include music, streams or videos you don't have rights to.",
            "If you post content made or substantially changed with AI tools, say so in its title or description.",
            "You can edit the title, game and description of your clips, or delete them, at any time.",
            "Clips can be up to 45 MB (MP4, WebM or MOV), and each person can upload 10 clips a day.",
          ],
        },
      ],
    },
    {
      id: "copyright",
      heading: "Copyright complaints",
      blocks: [
        {
          p: "If you believe a clip or other content on Gamers Exile infringes your copyright, email hello@gamersexile.net with:",
        },
        {
          list: [
            "the work you say is infringed",
            "the link to the content on Gamers Exile",
            "your name, address, email address and phone number",
            "a statement that you believe in good faith that the use isn't authorised by you, your agent or the law",
            "a statement that the information in your notice is accurate and that you are the owner, or are authorised to act for the owner",
            "your physical or electronic signature",
          ],
        },
        {
          p: "We act quickly, remove or disable the content where appropriate, and tell the uploader. If you uploaded the content and believe it was removed by mistake, you can send a counter-notice to the same address explaining why. We close the accounts of people who repeatedly infringe.",
        },
      ],
    },
    {
      id: "conduct",
      heading: "Conduct",
      blocks: [
        { p: "Respect each other and play fair. On Gamers Exile you must not:" },
        {
          list: [
            "post anything illegal, including child sexual abuse material, terrorist content, or the sale of illegal goods",
            "harass, threaten, dox or attack anyone, including for their religion, ethnicity, nationality, gender or disability",
            "post sexual, nude or graphic violent content",
            "post content that insults religion or offends public morals, or that local law forbids",
            "promote gambling, betting or skin gambling, run scams or phishing, or sell accounts",
            "cheat, exploit, boost, share accounts in competitions, or use fake identities",
            "impersonate staff, creators, brands or other players",
            "spam, use fake accounts, mass-report, or farm reactions",
            "try to break, overload or get around the site's security, rate limits or moderation",
          ],
        },
      ],
    },
    {
      id: "moderation",
      heading: "Reports, moderation and appeals",
      blocks: [
        {
          list: [
            "Use the Report button on any clip. Reports are anonymous to the person reported. False or bad-faith reports break these terms too.",
            "A clip reported by several established members may be hidden automatically until a moderator reviews it.",
            "We may remove content, or restrict, suspend or close accounts, that break these terms or the law.",
            "Where we can, we tell you what we did, why, and which rule applied.",
            "You can appeal any decision within 6 months by emailing hello@gamersexile.net. Someone who wasn't involved in the first decision reviews it.",
          ],
        },
      ],
    },
    {
      id: "tournaments",
      heading: "Tournaments and events",
      blocks: [
        {
          p: "Tournaments and community events are free to enter. Each event's rules, including format, schedule, who can take part and any prizes, are announced on our Discord before it starts. Prizes, if offered, are provided by Gamers Exile or its sponsors, are never funded by players' payments, and can't be exchanged for cash unless the event rules say so. Cheating or breaking the event rules means disqualification.",
        },
      ],
    },
    {
      id: "third-parties",
      heading: "Other services",
      blocks: [
        {
          p: "The site links to and works with services we don't control, such as Discord, MEE6, Clerk, and game publishers and stores. Their own terms and policies apply when you use them. Game names and logos belong to their owners and are used only to identify the games; Gamers Exile isn't affiliated with or endorsed by them.",
        },
      ],
    },
    {
      id: "liability",
      heading: "Availability and liability",
      blocks: [
        {
          p: "We run Gamers Exile with reasonable care, but it is free and provided as available, and we may change or pause features. We are not liable for indirect losses or for events outside our reasonable control. Nothing in these terms limits liability that the law doesn't allow to be limited, or your rights as a consumer.",
        },
      ],
    },
    {
      id: "ending",
      heading: "Closing your account",
      blocks: [
        {
          p: "You can delete your account at any time from your Account page, or ask us by emailing hello@gamersexile.net. We may close accounts that seriously or repeatedly break these terms.",
        },
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      blocks: [
        {
          p: "We will post any update here and change the date at the top. For significant changes, we will give at least 14 days' notice on the site or on our Discord before they take effect, and ask you to accept the new version.",
        },
      ],
    },
    {
      id: "law",
      heading: "Governing law and disputes",
      blocks: [
        {
          p: "These terms are governed by the laws of the country where the operator of Gamers Exile is established. If you live in the EU or another country whose consumer laws give you rights that can't be waived, you keep those rights and can bring a claim in your local courts. Please contact us first; most issues can be solved quickly.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [{ p: "Questions about these terms: hello@gamersexile.net" }],
    },
  ],
};

export const termsAr: LegalDoc = {
  eyebrow: "الشروط",
  title: "شروط الخدمة",
  lead: "قواعد استخدام Gamers Exile.",
  metaDescription:
    "شروط خدمة Gamers Exile: من يحق له الانضمام، والفرق، والمقاطع، وقواعد المجتمع، وشكاوى حقوق النشر، والإشراف والاعتراض، والبطولات.",
  updatedLabel: "آخر تحديث",
  contentsLabel: "المحتويات",
  sections: [
    {
      id: "agreement",
      heading: "الاتفاق",
      blocks: [
        {
          p: "تسري هذه الشروط عند استخدامك gamersexile.net أو gamersexile.org (\"Gamers Exile\" أو \"نحن\"). عند انضمامك، نطلب منك تحديد مربع للموافقة عليها وعلى سياسة الخصوصية، ومربع آخر لتأكيد أن عمرك 18 عامًا فأكثر، ونسجّل النسخة التي وافقت عليها وتاريخ موافقتك. وإذا عدّلنا هذه الشروط تعديلًا جوهريًا، سنطلب منك الموافقة على النسخة الجديدة قبل المتابعة. ويخضع خادم Gamers Exile على Discord أيضًا لشروط Discord الخاصة.",
        },
      ],
    },
    {
      id: "eligibility",
      heading: "من يحق له الانضمام",
      blocks: [
        {
          list: [
            "يجب أن يكون عمرك 18 عامًا فأكثر.",
            "حساب واحد لكل شخص. لا يجوز بيع الحسابات أو مشاركتها أو نقلها.",
            "حافظ على أمان تسجيل دخولك، فأنت مسؤول عما يحدث في حسابك.",
            "استخدم اسمًا وبيانات غير مضللة وغير مسيئة.",
          ],
        },
      ],
    },
    {
      id: "free",
      heading: "Gamers Exile مجاني",
      blocks: [
        {
          p: "كل ما في Gamers Exile مجاني حاليًا: العضوية والفرق والمقاطع والتفاعلات والبطولات. لا نبيع أي شيء على الموقع. لا توجد اشتراكات ولا تجديد تلقائي، ولا رسوم مشاركة، ولا مكافآت عشوائية مدفوعة، ولا صناديق غنائم، ولا مراهنات أو رهانات، ولا عملة افتراضية، ولا يمكنك شراء أو بيع أو مبادلة أي شيء عبر الموقع.",
        },
        {
          p: "إذا قدّمنا اشتراكًا يومًا ما، سنعرض السعر وعدد مرات الخصم وأنه يتجدد تلقائيًا قبل أن تدفع، ونذكّرك قبل التجديد حيث يشترط القانون ذلك، ونتيح لك الإلغاء عبر الإنترنت من حسابك بنقرات قليلة. وتوضح سياسة الاسترداد حقوقك.",
        },
      ],
    },
    {
      id: "teams",
      heading: "الفرق",
      blocks: [
        {
          list: [
            "يمكنك الانضمام إلى فريق واحد لكل لعبة.",
            "يستطيع القائد تعديل الفريق، وإزالة الأعضاء، وتسليم القيادة، وإنشاء روابط الدعوة وإلغاؤها، وحلّ الفريق.",
            "لروابط الدعوة مدة صلاحية وحد لعدد مرات الاستخدام. يستطيع أي شخص لديه رابط صالح الانضمام، فشاركها بحذر.",
            "يجب إضافة اسم المستخدم في Discord للانضمام إلى فريق، ولا يراه إلا أعضاء فرقك.",
            "يجب أن تلتزم أسماء الفرق ورموزها وأوصافها بقواعد السلوك أدناه.",
          ],
        },
      ],
    },
    {
      id: "content",
      heading: "مقاطعك ومحتواك",
      blocks: [
        {
          list: [
            "تبقى مالكًا للمقاطع والأسماء وأي محتوى آخر تنشره.",
            "تمنحنا ترخيصًا غير حصري وعالميًا ومجانيًا لاستضافة محتواك وعرضه ونسخه ومشاركته على Gamers Exile وقنواتنا الرسمية (مثل Discord وحساباتنا على مواقع التواصل) طوال وجوده على الموقع، ومدة معقولة لإزالة النسخ بعد حذفه.",
            "لا يسمح هذا الترخيص لنا، ولا لأي جهة نتعامل معها، باستخدام محتواك لتدريب نماذج الذكاء الاصطناعي.",
            "لا تنشر إلا ما يحق لك نشره. يجب أن تلتزم لقطات الألعاب بسياسة المحتوى لدى الناشر، ولا تُدرج موسيقى أو بثوثًا أو مقاطع لا تملك حقوقها.",
            "إذا نشرت محتوى أُنشئ أو عُدّل بشكل كبير بأدوات الذكاء الاصطناعي، فاذكر ذلك في عنوانه أو وصفه.",
            "يمكنك تعديل عنوان مقاطعك واللعبة والوصف، أو حذفها، في أي وقت.",
            "يصل حجم المقطع إلى 45 ميغابايت (MP4 أو WebM أو MOV)، ويمكن لكل شخص رفع 10 مقاطع يوميًا.",
          ],
        },
      ],
    },
    {
      id: "copyright",
      heading: "شكاوى حقوق النشر",
      blocks: [
        {
          p: "إذا كنت تعتقد أن مقطعًا أو محتوى آخر على Gamers Exile ينتهك حقوق النشر الخاصة بك، راسلنا على hello@gamersexile.net مع:",
        },
        {
          list: [
            "العمل الذي تقول إنه انتُهك",
            "رابط المحتوى على Gamers Exile",
            "اسمك وعنوانك وبريدك الإلكتروني ورقم هاتفك",
            "إقرارًا بأنك تعتقد بحسن نية أن الاستخدام غير مصرّح به منك أو من وكيلك أو بموجب القانون",
            "إقرارًا بأن المعلومات الواردة في إشعارك دقيقة وأنك المالك أو مفوّض بالتصرف نيابة عنه",
            "توقيعك الخطي أو الإلكتروني",
          ],
        },
        {
          p: "نتصرف بسرعة، ونزيل المحتوى أو نعطّله عند الاقتضاء، ونبلغ صاحب المقطع. وإذا كنت من رفع المحتوى وتعتقد أنه أُزيل خطأً، يمكنك إرسال إشعار مضاد إلى العنوان نفسه توضح فيه السبب. ونغلق حسابات من يكررون الانتهاك.",
        },
      ],
    },
    {
      id: "conduct",
      heading: "السلوك",
      blocks: [
        { p: "احترم الآخرين والعب بنزاهة. يُمنع على Gamers Exile:" },
        {
          list: [
            "نشر أي محتوى مخالف للقانون، بما في ذلك مواد استغلال الأطفال، والمحتوى الإرهابي، وبيع السلع المحظورة",
            "التحرّش بأي شخص أو تهديده أو نشر بياناته أو مهاجمته، بما في ذلك بسبب دينه أو أصله أو جنسيته أو جنسه أو إعاقته",
            "نشر محتوى جنسي أو عارٍ أو عنيف",
            "نشر محتوى يسيء إلى الأديان أو يخالف الآداب العامة أو يحظره القانون المحلي",
            "الترويج للمقامرة أو المراهنات أو المقامرة بالأغراض الافتراضية، أو الاحتيال أو التصيّد، أو بيع الحسابات",
            "الغش أو استغلال الثغرات أو رفع التصنيف بالنيابة أو مشاركة الحسابات في المنافسات أو استخدام هويات مزيفة",
            "انتحال شخصية الفريق أو صنّاع المحتوى أو العلامات التجارية أو لاعبين آخرين",
            "الرسائل المزعجة أو الحسابات الوهمية أو البلاغات الجماعية أو تضخيم التفاعلات",
            "محاولة اختراق الموقع أو إثقاله أو التحايل على أمانه أو حدود الطلبات أو الإشراف",
          ],
        },
      ],
    },
    {
      id: "moderation",
      heading: "البلاغات والإشراف والاعتراض",
      blocks: [
        {
          list: [
            "استخدم زر الإبلاغ على أي مقطع. لا يعرف المبلَّغ عنه هوية المبلِّغ، والبلاغات الكاذبة أو المغرضة تُعدّ مخالفة لهذه الشروط.",
            "قد يُخفى المقطع الذي يبلّغ عنه عدد من الأعضاء الموثوقين تلقائيًا حتى يراجعه المشرف.",
            "يحق لنا إزالة المحتوى أو تقييد الحسابات أو إيقافها أو إغلاقها عند مخالفة هذه الشروط أو القانون.",
            "نبلغك حيثما أمكن بما فعلناه وسببه والقاعدة المطبّقة.",
            "يمكنك الاعتراض على أي قرار خلال 6 أشهر بمراسلة hello@gamersexile.net، ويراجعه شخص لم يشارك في القرار الأول.",
          ],
        },
      ],
    },
    {
      id: "tournaments",
      heading: "البطولات والفعاليات",
      blocks: [
        {
          p: "المشاركة في البطولات وفعاليات المجتمع مجانية. تُعلن قواعد كل فعالية، بما فيها النظام والجدول ومن يحق له المشاركة وأي جوائز، على Discord قبل بدئها. الجوائز، إن وُجدت، يقدمها Gamers Exile أو رعاته، ولا تُموَّل أبدًا من مدفوعات اللاعبين، ولا تُستبدل بالنقد ما لم تنص قواعد الفعالية على ذلك. ويؤدي الغش أو مخالفة القواعد إلى الاستبعاد.",
        },
      ],
    },
    {
      id: "third-parties",
      heading: "الخدمات الأخرى",
      blocks: [
        {
          p: "يرتبط الموقع بخدمات لا نتحكم فيها ويعمل معها، مثل Discord وMEE6 وClerk وناشري الألعاب ومتاجرها. تسري شروطها وسياساتها الخاصة عند استخدامك لها. أسماء الألعاب وشعاراتها مملوكة لأصحابها وتُستخدم فقط للتعريف بالألعاب، ولا يرتبط Gamers Exile بهم ولا يحظى بتأييدهم.",
        },
      ],
    },
    {
      id: "liability",
      heading: "التوفر والمسؤولية",
      blocks: [
        {
          p: "ندير Gamers Exile بعناية معقولة، لكنه مجاني ويُقدَّم حسب التوفر، وقد نغيّر الميزات أو نوقفها مؤقتًا. لسنا مسؤولين عن الخسائر غير المباشرة أو عن الأحداث الخارجة عن سيطرتنا المعقولة. ولا يحدّ أي بند في هذه الشروط من مسؤولية لا يجيز القانون تحديدها، أو من حقوقك بصفتك مستهلكًا.",
        },
      ],
    },
    {
      id: "ending",
      heading: "إغلاق حسابك",
      blocks: [
        {
          p: "يمكنك حذف حسابك في أي وقت من صفحة حسابك، أو طلب ذلك بمراسلة hello@gamersexile.net. ويحق لنا إغلاق الحسابات التي تخالف هذه الشروط مخالفة جسيمة أو متكررة.",
        },
      ],
    },
    {
      id: "changes",
      heading: "التعديلات على هذه الشروط",
      blocks: [
        {
          p: "ننشر أي تحديث هنا ونغيّر التاريخ في أعلى الصفحة. وفي حال التعديلات الجوهرية، نعلن عنها على الموقع أو على Discord قبل 14 يومًا على الأقل من سريانها، ونطلب منك الموافقة على النسخة الجديدة.",
        },
      ],
    },
    {
      id: "law",
      heading: "القانون الواجب التطبيق والنزاعات",
      blocks: [
        {
          p: "تخضع هذه الشروط لقوانين الدولة التي يقيم فيها مشغّل Gamers Exile. إذا كنت تقيم في الاتحاد الأوروبي أو في دولة تمنحك قوانين حماية المستهلك فيها حقوقًا لا يجوز التنازل عنها، فإنك تحتفظ بتلك الحقوق ويحق لك رفع الدعوى أمام محاكم بلدك. يرجى التواصل معنا أولًا، فمعظم المشكلات تُحل بسرعة.",
        },
      ],
    },
    {
      id: "contact",
      heading: "التواصل",
      blocks: [{ p: "للأسئلة حول هذه الشروط: hello@gamersexile.net" }],
    },
  ],
};
