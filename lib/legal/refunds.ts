import type { LegalDoc } from "./types";

/* Refund Policy. Nothing is sold today. The "if we start selling" rules are
 * commitments: any paid feature must meet them (price shown, EU/UK 14-day
 * withdrawal, auto-renewal disclosure, online cancellation) and get this
 * page reviewed before the first sale. */

export const refundsEn: LegalDoc = {
  eyebrow: "Refunds",
  title: "Refund Policy",
  lead: "How refunds, cancellations and renewals work on Gamers Exile.",
  metaDescription:
    "The Gamers Exile refund policy: nothing is sold today, and the refund, cancellation and auto-renewal rules that will apply if that changes.",
  updatedLabel: "Last updated",
  contentsLabel: "Contents",
  sections: [
    {
      id: "today",
      heading: "Nothing is sold today",
      blocks: [
        {
          p: "Gamers Exile is free. We don't sell anything, run subscriptions or charge to enter tournaments or events, so there is nothing to refund or cancel.",
        },
      ],
    },
    {
      id: "future",
      heading: "If we start selling",
      blocks: [
        { p: "Before the first sale of any paid feature, we will update this page, and these rules will always apply:" },
        {
          list: [
            "The full price, including taxes, is shown before you pay.",
            "In the EU and the UK, you can cancel an online purchase within 14 days for a full refund. For digital content you want straight away, we will ask you to agree to that and confirm you understand you lose the right to cancel once it starts; we won't start without it.",
            "Subscriptions: before you pay we tell you the price, how often you are charged and that it renews automatically until you cancel. Where the law requires it, we remind you before a renewal. You can cancel online from your account in a few clicks, at any time, and keep access until the end of the period you paid for.",
            "In the UAE, Saudi Arabia and other countries, the rights your consumer protection laws give you always apply.",
            "Refunds go back to the original payment method, normally within 14 days.",
          ],
        },
      ],
    },
    {
      id: "scams",
      heading: "Payment scams",
      blocks: [
        {
          p: "We never ask for payment or passwords by Discord message, and we never charge to enter tournaments. If anyone asks you to pay in our name, report it to hello@gamersexile.net.",
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [{ p: "Questions about refunds: hello@gamersexile.net" }],
    },
  ],
};

export const refundsAr: LegalDoc = {
  eyebrow: "الاسترداد",
  title: "سياسة الاسترداد",
  lead: "كيف يتم الاسترداد والإلغاء والتجديد على Gamers Exile.",
  metaDescription:
    "سياسة الاسترداد في Gamers Exile: لا نبيع شيئًا حاليًا، وقواعد الاسترداد والإلغاء والتجديد التلقائي التي ستسري إذا تغيّر ذلك.",
  updatedLabel: "آخر تحديث",
  contentsLabel: "المحتويات",
  sections: [
    {
      id: "today",
      heading: "لا نبيع شيئًا حاليًا",
      blocks: [
        {
          p: "Gamers Exile مجاني. لا نبيع أي شيء، ولا نقدّم اشتراكات، ولا نفرض رسومًا للمشاركة في البطولات أو الفعاليات، لذا لا يوجد ما يُسترد أو يُلغى.",
        },
      ],
    },
    {
      id: "future",
      heading: "إذا بدأنا البيع",
      blocks: [
        { p: "قبل أول عملية بيع لأي ميزة مدفوعة، سنحدّث هذه الصفحة، وستسري دائمًا القواعد التالية:" },
        {
          list: [
            "يُعرض السعر الكامل، شاملًا الضرائب، قبل أن تدفع.",
            "في الاتحاد الأوروبي والمملكة المتحدة، يمكنك إلغاء الشراء عبر الإنترنت خلال 14 يومًا واسترداد المبلغ كاملًا. وبالنسبة للمحتوى الرقمي الذي تريده فورًا، سنطلب موافقتك على ذلك وتأكيدك أنك تفقد حق الإلغاء بمجرد بدئه، ولن نبدأ دون ذلك.",
            "الاشتراكات: قبل أن تدفع نوضح لك السعر وعدد مرات الخصم وأن الاشتراك يتجدد تلقائيًا حتى تلغيه. ونذكّرك قبل التجديد حيث يشترط القانون ذلك. ويمكنك الإلغاء عبر الإنترنت من حسابك بنقرات قليلة في أي وقت، مع بقاء الوصول حتى نهاية المدة التي دفعت مقابلها.",
            "في الإمارات والمملكة العربية السعودية وغيرهما، تسري دائمًا الحقوق التي تمنحك إياها قوانين حماية المستهلك.",
            "تُعاد المبالغ المستردة إلى وسيلة الدفع الأصلية، عادةً خلال 14 يومًا.",
          ],
        },
      ],
    },
    {
      id: "scams",
      heading: "الاحتيال في الدفع",
      blocks: [
        {
          p: "لا نطلب أبدًا مدفوعات أو كلمات مرور عبر رسائل Discord، ولا نفرض أبدًا رسومًا للمشاركة في البطولات. إذا طلب منك أحد الدفع باسمنا، فأبلغ عنه على hello@gamersexile.net",
        },
      ],
    },
    {
      id: "contact",
      heading: "التواصل",
      blocks: [{ p: "للأسئلة حول الاسترداد: hello@gamersexile.net" }],
    },
  ],
};
