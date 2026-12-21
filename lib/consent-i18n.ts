// Every user-facing string in the live consent demo (/consent-management/demo), in every language.
// One entry per string id; each entry has a value per language. To add a language, add its code to
// LANGS: TypeScript then flags every entry that is missing it. No i18n library.
//
// Not translated, by design: consent IDs, hashes, timestamps, the hospital and fiduciary names,
// people's names, email addresses, URLs and the Bandiz brand name. They are passed in as {variables}.
//
// Hindi: plain, everyday Hindi a patient at a hospital desk reads easily. Common English words stay
// in Devanagari (ईमेल, मोबाइल, एसएमएस, इंश्योरेंस). Respectful "आप" throughout. Needs a native review
// before launch.

import type { PurposeKey } from "./consent-demo";

export const LANGS = ["en", "hi"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";
export const isLang = (x: unknown): x is Lang => LANGS.includes(x as Lang);

type Entry = Record<Lang, string>;

const MESSAGES = {
  /* ---------- language switch ---------- */
  "lang.name": { en: "English", hi: "हिन्दी" },
  "lang.label": { en: "Language", hi: "भाषा" },
  "lang.changed": { en: "Language changed to English.", hi: "भाषा हिन्दी कर दी गई है।" },

  /* ---------- page ---------- */
  "page.back": { en: "Overview", hi: "मुख्य पेज" },
  "page.eyebrow": { en: "Live demo · works in your browser", hi: "लाइव डेमो · आपके ब्राउज़र में चलता है" },
  "page.title": { en: "{hospital} — Patient Registration & Treatment Consent", hi: "{hospital} — मरीज़ रजिस्ट्रेशन और इलाज की सहमति" },
  "page.footer.demoOnly": { en: "Demo only — no real data is stored or sent.", hi: "सिर्फ़ डेमो — कोई असली डेटा न सेव होता है, न कहीं भेजा जाता है।" },
  "page.footer.staysHere": { en: "What you type stays in this browser until you reset it.", hi: "आप जो भी भरते हैं, वह रीसेट करने तक इसी ब्राउज़र में रहता है।" },

  /* ---------- wizard frame ---------- */
  "wizard.manageLink": { en: "Manage my consent", hi: "अपनी सहमति बदलें" },
  "wizard.reset": { en: "Reset demo data", hi: "डेमो डेटा मिटाएँ" },
  "wizard.resetDone": { en: "Demo data cleared from this browser.", hi: "इस ब्राउज़र से डेमो डेटा मिटा दिया गया है।" },
  "wizard.fictional": { en: "{hospital} is fictional.", hi: "{hospital} एक काल्पनिक अस्पताल है।" },
  "wizard.saved.one": { en: "1 consent record saved in this browser.", hi: "इस ब्राउज़र में 1 सहमति रिकॉर्ड सेव है।" },
  "wizard.saved.other": { en: "{n} consent records saved in this browser.", hi: "इस ब्राउज़र में {n} सहमति रिकॉर्ड सेव हैं।" },

  /* ---------- errors from saving / lookup ---------- */
  "error.saveFailed": { en: "Couldn’t save your consent.", hi: "आपकी सहमति सेव नहीं हो पाई।" },
  "error.generic": { en: "Something went wrong.", hi: "कुछ गड़बड़ हो गई।" },
  "error.storageBlocked": { en: "Your browser blocked local storage, so this demo can’t save your consent.", hi: "आपके ब्राउज़र ने स्टोरेज बंद कर रखा है, इसलिए यह डेमो आपकी सहमति सेव नहीं कर सकता।" },
  "error.notFound": { en: "Consent record not found.", hi: "सहमति का रिकॉर्ड नहीं मिला।" },
  "error.notActive": { en: "Only an active consent can be withdrawn.", hi: "सिर्फ़ चालू सहमति ही वापस ली जा सकती है।" },
  "error.nothingSelected": { en: "Nothing selected to withdraw.", hi: "वापस लेने के लिए कुछ नहीं चुना गया।" },

  /* ---------- progress ---------- */
  "progress.label": { en: "Progress", hi: "प्रगति" },
  "progress.stepOf": { en: "Step {n} of {total}", hi: "{total} में से चरण {n}" },
  "progress.done": { en: "(done)", hi: "(पूरा)" },
  "step.notice": { en: "Notice", hi: "सूचना" },
  "step.details": { en: "Your details", hi: "आपकी जानकारी" },
  "step.consent": { en: "Consent", hi: "सहमति" },
  "step.receipt": { en: "Receipt", hi: "रसीद" },
  "step.manage": { en: "Manage", hi: "बदलें" },

  /* ---------- shared labels ---------- */
  "label.fiduciary": { en: "Data Fiduciary", hi: "आपका डेटा रखने वाली संस्था (डेटा फ़िड्यूशरी)" },
  "label.dpo": { en: "Data Protection Officer", hi: "डेटा प्रोटेक्शन ऑफ़िसर" },
  "label.consentId": { en: "Consent ID", hi: "सहमति आईडी" },
  "label.patient": { en: "Patient", hi: "मरीज़" },
  "label.signature": { en: "Signature · SHA-256, illustrative", hi: "डिजिटल हस्ताक्षर · SHA-256, सिर्फ़ उदाहरण के लिए" },
  "label.required": { en: "Required", hi: "ज़रूरी" },
  "label.optional": { en: "Optional", hi: "आपकी मर्ज़ी" },
  "label.back": { en: "Back", hi: "पीछे" },
  "label.continue": { en: "Continue", hi: "आगे बढ़ें" },
  "label.newRegistration": { en: "Start a new registration", hi: "नया रजिस्ट्रेशन शुरू करें" },
  "list.none": { en: "none", hi: "कोई नहीं" },
  "list.separator": { en: ", ", hi: ", " },

  /* ---------- status ---------- */
  "status.granted": { en: "Granted", hi: "दी गई" },
  "status.denied": { en: "Denied", hi: "नहीं दी गई" },
  "status.withdrawn": { en: "Withdrawn", hi: "वापस ली गई" },

  /* ---------- how long we keep data ---------- */
  "keep.3y": { en: "3 years", hi: "3 साल" },
  "keep.5y": { en: "5 years", hi: "5 साल" },
  "keep.7y": { en: "7 years", hi: "7 साल" },
  "keep.untilWithdrawn": { en: "Until withdrawn", hi: "सहमति वापस लेने तक" },

  /* ---------- step 1: notice ---------- */
  "notice.title": { en: "Privacy notice", hi: "प्राइवेसी सूचना" },
  "notice.sub": { en: "Read how we use your data. It takes under a minute.", hi: "पढ़ें कि हम आपका डेटा कैसे इस्तेमाल करते हैं। इसमें एक मिनट से भी कम लगेगा।" },
  "notice.fictional": { en: "Fictional hospital for this demo · Notice {version}", hi: "इस डेमो के लिए काल्पनिक अस्पताल · सूचना {version}" },
  "notice.caption": { en: "What we collect, why, and how long we keep it", hi: "हम क्या लेते हैं, क्यों, और कितने समय तक रखते हैं" },
  "notice.col.what": { en: "What we collect", hi: "हम क्या लेते हैं" },
  "notice.col.why": { en: "Why", hi: "क्यों" },
  "notice.col.keep": { en: "How long we keep it", hi: "कितने समय तक रखते हैं" },
  "notice.row.contact.what": { en: "Name & contact", hi: "नाम और संपर्क" },
  "notice.row.contact.why": { en: "Appointment booking", hi: "अपॉइंटमेंट बुक करना" },
  "notice.row.health.what": { en: "Health records", hi: "सेहत से जुड़े रिकॉर्ड" },
  "notice.row.health.why": { en: "Diagnosis & treatment", hi: "जाँच और इलाज" },
  "notice.row.insurance.what": { en: "Insurance info", hi: "इंश्योरेंस की जानकारी" },
  "notice.row.insurance.why": { en: "Claim processing", hi: "क्लेम पास कराना" },
  "notice.row.phoneEmail.what": { en: "Phone & email", hi: "फ़ोन और ईमेल" },
  "notice.row.phoneEmail.why": { en: "Reminders and reports", hi: "रिमाइंडर और रिपोर्ट भेजना" },
  "notice.withdraw": { en: "You can withdraw consent anytime — as easily as you give it.", hi: "आप जब चाहें सहमति वापस ले सकते हैं — उतनी ही आसानी से, जितनी आसानी से दी थी।" },
  "notice.grievance.title": { en: "Raise a grievance", hi: "शिकायत दर्ज करें" },
  "notice.grievance.body": { en: "Write to {email}. We reply within {days} days.", hi: "{email} पर लिखें। हम {days} दिन के अंदर जवाब देते हैं।" },
  "notice.grievance.board": { en: "Not satisfied? You can complain to the Data Protection Board of India.", hi: "जवाब से संतुष्ट नहीं हैं? आप भारतीय डेटा संरक्षण बोर्ड में शिकायत कर सकते हैं।" },
  "notice.continue": { en: "I’ve read this — continue", hi: "मैंने पढ़ लिया — आगे बढ़ें" },

  /* ---------- step 2: details ---------- */
  "details.title": { en: "Your details", hi: "आपकी जानकारी" },
  "details.sub": { en: "Fields marked * are required.", hi: "* वाले फ़ील्ड भरना ज़रूरी है।" },
  "details.optional": { en: "(optional)", hi: "(ज़रूरी नहीं)" },
  "details.fix.one": { en: "Please fix 1 field below.", hi: "कृपया नीचे 1 फ़ील्ड ठीक करें।" },
  "details.fix.other": { en: "Please fix {n} fields below.", hi: "कृपया नीचे {n} फ़ील्ड ठीक करें।" },
  "details.attention.one": { en: "1 field needs attention.", hi: "1 फ़ील्ड पर ध्यान दें।" },
  "details.attention.other": { en: "{n} fields need attention.", hi: "{n} फ़ील्ड पर ध्यान दें।" },
  "field.fullName": { en: "Full name", hi: "पूरा नाम" },
  "field.fullName.placeholder": { en: "As on your ID card", hi: "जैसा आपके पहचान पत्र पर लिखा है" },
  "field.mobile": { en: "Mobile number", hi: "मोबाइल नंबर" },
  "field.mobile.hint": { en: "10 digits. We send your receipt here.", hi: "10 अंकों का नंबर। रसीद इसी पर भेजी जाएगी।" },
  "field.mobile.placeholder": { en: "10-digit mobile number", hi: "10 अंकों का मोबाइल नंबर" },
  "field.email": { en: "Email", hi: "ईमेल" },
  "field.email.placeholder": { en: "you@example.com", hi: "you@example.com" },
  "field.age": { en: "Age", hi: "उम्र" },
  "field.age.placeholder": { en: "In years", hi: "साल में" },
  "field.city": { en: "City", hi: "शहर" },
  "field.guardian": { en: "Parent or guardian’s name", hi: "माता-पिता या अभिभावक का नाम" },
  "field.guardian.hint": { en: "Patients under 18 need consent from a parent or guardian.", hi: "18 साल से कम उम्र के मरीज़ के लिए माता-पिता या अभिभावक की सहमति ज़रूरी है।" },
  "field.address": { en: "Address", hi: "पता" },
  "field.address.placeholder": { en: "House, street, area", hi: "मकान, गली, इलाका" },
  "field.reason": { en: "Reason for visit", hi: "आने की वजह" },
  "field.reason.choose": { en: "Choose…", hi: "चुनें…" },
  "field.insurer": { en: "Insurance provider", hi: "इंश्योरेंस कंपनी" },
  "reason.consultation": { en: "General consultation", hi: "डॉक्टर से सलाह" },
  "reason.followUp": { en: "Follow-up visit", hi: "फ़ॉलो-अप (दोबारा दिखाना)" },
  "reason.labTests": { en: "Lab tests", hi: "लैब जाँच" },
  "reason.surgery": { en: "Surgery / procedure", hi: "ऑपरेशन / प्रोसीजर" },
  "reason.emergency": { en: "Emergency", hi: "इमरजेंसी" },
  "reason.other": { en: "Other", hi: "कुछ और" },

  /* ---------- validation ---------- */
  "err.fullName.required": { en: "Enter your full name.", hi: "अपना पूरा नाम लिखें।" },
  "err.fullName.invalid": { en: "Use letters only, at least 2 characters.", hi: "सिर्फ़ अक्षर लिखें, कम से कम 2।" },
  "err.mobile.required": { en: "Enter your mobile number.", hi: "अपना मोबाइल नंबर लिखें।" },
  "err.mobile.invalid": { en: "Enter a 10-digit Indian mobile number starting with 6–9.", hi: "6 से 9 से शुरू होने वाला 10 अंकों का भारतीय मोबाइल नंबर लिखें।" },
  "err.email.required": { en: "Enter your email address.", hi: "अपना ईमेल पता लिखें।" },
  "err.email.invalid": { en: "Enter an email like name@example.com.", hi: "ईमेल इस तरह लिखें: name@example.com।" },
  "err.age.required": { en: "Enter your age.", hi: "अपनी उम्र लिखें।" },
  "err.age.invalid": { en: "Enter an age between 0 and 120.", hi: "0 से 120 के बीच उम्र लिखें।" },
  "err.guardian.required": { en: "Under 18: enter the parent or guardian giving consent.", hi: "18 साल से कम: सहमति देने वाले माता-पिता या अभिभावक का नाम लिखें।" },
  "err.address.required": { en: "Enter your address.", hi: "अपना पता लिखें।" },
  "err.address.short": { en: "Add a little more detail (house, street, area).", hi: "थोड़ा और विस्तार से लिखें (मकान, गली, इलाका)।" },
  "err.city.required": { en: "Enter your city.", hi: "अपना शहर लिखें।" },
  "err.reason.required": { en: "Choose a reason for your visit.", hi: "आने की वजह चुनें।" },

  /* ---------- purposes ---------- */
  "purpose.treatment.label": { en: "Treatment & diagnosis", hi: "जाँच और इलाज" },
  "purpose.treatment.short": { en: "Treatment", hi: "इलाज" },
  "purpose.treatment.explain": { en: "Doctors use your details and health records to diagnose and treat you.", hi: "डॉक्टर आपकी जानकारी और सेहत के रिकॉर्ड देखकर आपकी जाँच और इलाज करते हैं।" },
  "purpose.records.label": { en: "Medical records retention", hi: "मेडिकल रिकॉर्ड रखना" },
  "purpose.records.short": { en: "Records", hi: "रिकॉर्ड" },
  "purpose.records.explain": { en: "We keep your medical records so your care history is there when you return.", hi: "हम आपके मेडिकल रिकॉर्ड संभालकर रखते हैं, ताकि अगली बार आने पर आपका पिछला इलाज सामने हो।" },
  "purpose.reminders.label": { en: "Appointment reminders", hi: "अपॉइंटमेंट रिमाइंडर" },
  "purpose.reminders.short": { en: "Reminders", hi: "रिमाइंडर" },
  "purpose.reminders.explain": { en: "SMS or WhatsApp reminders for appointments and ready reports.", hi: "अपॉइंटमेंट और रिपोर्ट तैयार होने पर एसएमएस या व्हाट्सऐप से याद दिलाना।" },
  "purpose.insurer.label": { en: "Sharing with your insurer", hi: "आपकी इंश्योरेंस कंपनी को जानकारी देना" },
  "purpose.insurer.short": { en: "Insurer", hi: "इंश्योरेंस" },
  "purpose.insurer.explain": { en: "We send bills and reports to your insurer for cashless claims.", hi: "कैशलेस क्लेम के लिए हम बिल और रिपोर्ट आपकी इंश्योरेंस कंपनी को भेजते हैं।" },
  "purpose.research.label": { en: "Anonymised research", hi: "पहचान छिपाकर रिसर्च" },
  "purpose.research.short": { en: "Research", hi: "रिसर्च" },
  "purpose.research.explain": { en: "Your data, with your identity removed, may help medical research.", hi: "आपकी पहचान हटाकर, आपका डेटा मेडिकल रिसर्च में काम आ सकता है।" },
  "purpose.marketing.label": { en: "Health offers", hi: "हेल्थ ऑफ़र" },
  "purpose.marketing.short": { en: "Offers", hi: "ऑफ़र" },
  "purpose.marketing.explain": { en: "Occasional offers on health check-ups and packages.", hi: "कभी-कभार हेल्थ चेकअप और पैकेज के ऑफ़र।" },

  /* ---------- step 3: consent ---------- */
  "consent.title": { en: "Your consent choices", hi: "आपकी सहमति" },
  "consent.sub": { en: "Choose purpose by purpose. Optional ones start switched off.", hi: "हर काम के लिए अलग से चुनें। जो ज़रूरी नहीं हैं, वे शुरू में बंद रहते हैं।" },
  "consent.guardian": { en: "Consent given by parent / guardian:", hi: "माता-पिता / अभिभावक द्वारा दी गई सहमति:" },
  "consent.requiredNote": { en: "Required for treatment, cannot be switched off.", hi: "इलाज के लिए ज़रूरी है, इसे बंद नहीं किया जा सकता।" },
  "consent.count": { en: "{n} of {total} purposes on", hi: "{total} में से {n} काम चालू" },
  "consent.agree": { en: "I have read the notice and give my free, informed consent.", hi: "मैंने सूचना पढ़ ली है। मेरी सहमति मेरी अपनी मर्ज़ी से और पूरी जानकारी के साथ है।" },
  "consent.agreeError": { en: "Tick this box to accept, or choose Reject All.", hi: "स्वीकार करने के लिए इस बॉक्स पर टिक करें, या “सबके लिए मना करें” चुनें।" },
  "consent.reject": { en: "Reject All", hi: "सबके लिए मना करें" },
  "consent.accept": { en: "Accept & Submit", hi: "स्वीकार करें और भेजें" },
  "consent.rejectNote": { en: "Reject All is recorded too — you get a receipt either way.", hi: "मना करना भी दर्ज होता है — दोनों हालात में आपको रसीद मिलेगी।" },

  /* ---------- step 4: receipt ---------- */
  "receipt.title.granted": { en: "Consent recorded", hi: "सहमति दर्ज हो गई" },
  "receipt.sub.granted": { en: "Your consent is recorded. Keep this receipt.", hi: "आपकी सहमति दर्ज हो गई है। यह रसीद संभालकर रखें।" },
  "receipt.title.denied": { en: "Refusal recorded", hi: "इनकार दर्ज हो गया" },
  "receipt.sub.denied": { en: "Your refusal is on record. You can change your mind anytime.", hi: "आपका इनकार दर्ज है। आप कभी भी अपना फ़ैसला बदल सकते हैं।" },
  "receipt.card.granted": { en: "Consent receipt", hi: "सहमति की रसीद" },
  "receipt.card.denied": { en: "Consent refusal receipt", hi: "सहमति से इनकार की रसीद" },
  "receipt.flagship": { en: "Flagship feature", hi: "ख़ास फ़ीचर" },
  "receipt.status": { en: "Status", hi: "स्थिति" },
  "receipt.timestamp": { en: "Timestamp", hi: "समय" },
  "receipt.givenBy": { en: "Given by", hi: "सहमति देने वाले" },
  "receipt.guardianName": { en: "{name} (parent / guardian)", hi: "{name} (माता-पिता / अभिभावक)" },
  "receipt.noticeVersion": { en: "Notice version", hi: "सूचना का वर्ज़न" },
  "receipt.purposes": { en: "Purposes", hi: "किन कामों के लिए" },
  "receipt.retention": { en: "Retention", hi: "कितने समय तक रखेंगे" },
  "receipt.withdrawAnytime": { en: "Withdraw anytime:", hi: "कभी भी वापस लें:" },
  "receipt.changeMind": { en: "Change your mind:", hi: "फ़ैसला बदलें:" },
  "receipt.download": { en: "Download receipt", hi: "रसीद डाउनलोड करें" },
  "receipt.email": { en: "Email receipt", hi: "ईमेल पर रसीद" },
  "receipt.sms": { en: "SMS receipt", hi: "एसएमएस पर रसीद" },
  "receipt.printHint": { en: "Download opens your browser’s print dialog — choose “Save as PDF”.", hi: "डाउनलोड दबाने पर ब्राउज़र की प्रिंट विंडो खुलेगी — वहाँ “पीडीएफ़ के रूप में सेव करें” चुनें।" },
  "receipt.changeChoice": { en: "Change my choice", hi: "अपना फ़ैसला बदलें" },
  "receipt.manageOrWithdraw": { en: "Manage or withdraw", hi: "सहमति बदलें या वापस लें" },
  "chips.granted": { en: "Granted ({n})", hi: "दी गई ({n})" },
  "chips.notGranted": { en: "Not granted ({n})", hi: "नहीं दी गई ({n})" },
  "chips.withdrawn": { en: "{label} — withdrawn", hi: "{label} — वापस ली गई" },

  /* ---------- simulated email and SMS ---------- */
  "preview.email": { en: "Email preview", hi: "ईमेल का नमूना" },
  "preview.sms": { en: "SMS preview", hi: "एसएमएस का नमूना" },
  "preview.demo": { en: "Demo — nothing is actually sent.", hi: "डेमो — असल में कुछ नहीं भेजा जाता।" },
  "preview.close": { en: "Close preview", hi: "नमूना बंद करें" },
  "preview.to": { en: "To", hi: "प्रति" },
  "preview.subject": { en: "Subject", hi: "विषय" },
  "preview.smsTo": { en: "To +91 {mobile}", hi: "प्रति: +91 {mobile}" },
  "preview.chars": { en: "{n} characters", hi: "{n} अक्षर" },
  "email.subject": { en: "Your consent receipt {id} — {hospital}", hi: "आपकी सहमति की रसीद {id} — {hospital}" },
  "email.greeting": { en: "Dear {name},", hi: "प्रिय {name}," },
  "email.recorded": { en: "Thank you. We have recorded your consent on {date}.", hi: "धन्यवाद। आपकी सहमति {date} को दर्ज कर ली गई है।" },
  "email.declined": { en: "We have recorded that you declined consent on {date}.", hi: "हमने दर्ज कर लिया है कि आपने {date} को सहमति देने से मना किया।" },
  "email.id": { en: "Consent ID: {id}", hi: "सहमति आईडी: {id}" },
  "email.version": { en: "Notice version: {version}", hi: "सूचना का वर्ज़न: {version}" },
  "email.agreed": { en: "You agreed to: {list}", hi: "आपने इनके लिए सहमति दी: {list}" },
  "email.notAgreed": { en: "You did not agree to: {list}", hi: "इनके लिए सहमति नहीं दी: {list}" },
  "email.manage": { en: "Change or withdraw your consent anytime: {url}", hi: "अपनी सहमति कभी भी बदलें या वापस लें: {url}" },
  "email.questions": { en: "Questions: {dpo}, Data Protection Officer — {email}", hi: "कोई सवाल हो तो: {dpo}, डेटा प्रोटेक्शन ऑफ़िसर — {email}" },
  "sms.granted": { en: "{hospital}: consent {id} recorded {date}. Granted: {list}. Withdraw anytime: {url}", hi: "{hospital}: सहमति {id} {date} को दर्ज हुई। सहमति: {list}। कभी भी वापस लें: {url}" },
  "sms.declined": { en: "{hospital}: consent {id} — you declined all purposes on {date}. Change anytime: {url}", hi: "{hospital}: सहमति {id} — आपने {date} को सभी कामों के लिए मना किया। कभी भी बदलें: {url}" },

  /* ---------- step 5: manage and withdraw ---------- */
  "manage.title": { en: "Manage my consent", hi: "अपनी सहमति बदलें" },
  "manage.sub": { en: "Look up your consent, switch off what you no longer want, or withdraw everything.", hi: "अपनी सहमति खोजें, जो अब नहीं चाहिए उसे बंद करें, या पूरी सहमति वापस लें।" },
  "manage.query": { en: "Consent ID or mobile number", hi: "सहमति आईडी या मोबाइल नंबर" },
  "manage.query.placeholder": { en: "BZ-CNS-… or 10-digit mobile", hi: "BZ-CNS-… या 10 अंकों का मोबाइल" },
  "manage.queryHint": { en: "Looks only in this browser’s demo records.", hi: "यह सिर्फ़ इसी ब्राउज़र के डेमो रिकॉर्ड में खोजता है।" },
  "manage.find": { en: "Find", hi: "खोजें" },
  "manage.queryRequired": { en: "Enter your consent ID or mobile number.", hi: "अपनी सहमति आईडी या मोबाइल नंबर लिखें।" },
  "manage.notFound": { en: "No consent found for that ID or mobile number in this browser.", hi: "इस ब्राउज़र में इस आईडी या मोबाइल नंबर की कोई सहमति नहीं मिली।" },
  "manage.pickOne": { en: "{n} consents for this number — pick one", hi: "इस नंबर पर {n} सहमतियाँ हैं — एक चुनें" },
  "manage.given": { en: "{name} · given {date}", hi: "{name} · दी गई {date}" },
  "manage.updated": { en: " · updated {date}", hi: " · बदली गई {date}" },
  "manage.deniedNote": { en: "You declined all purposes, so there is nothing to withdraw. To give consent, start a new registration.", hi: "आपने सभी कामों के लिए मना किया था, इसलिए वापस लेने को कुछ नहीं है। सहमति देने के लिए नया रजिस्ट्रेशन शुरू करें।" },
  "manage.withdrawnNote": { en: "Everything is withdrawn. We stop processing for these purposes; records the law requires us to keep are retained.", hi: "पूरी सहमति वापस ली जा चुकी है। इन कामों के लिए हम आपका डेटा इस्तेमाल करना बंद कर देते हैं; जो रिकॉर्ड क़ानूनन रखने ज़रूरी हैं, वे रखे जाते हैं।" },
  "manage.state.withdrawnAt": { en: "Withdrawn {date}", hi: "वापस ली गई {date}" },
  "manage.state.notGiven": { en: "Not given", hi: "नहीं दी गई" },
  "manage.state.required": { en: "Required — use Withdraw everything to stop it", hi: "ज़रूरी — इसे रोकने के लिए “पूरी सहमति वापस लें” चुनें" },
  "manage.state.willWithdraw": { en: "Will be withdrawn", hi: "वापस ली जाएगी" },
  "manage.state.given": { en: "Given", hi: "दी गई" },
  "manage.off": { en: "Off", hi: "बंद" },
  "manage.withdrawAll": { en: "Withdraw everything", hi: "पूरी सहमति वापस लें" },
  "manage.save": { en: "Save changes", hi: "बदलाव सेव करें" },
  "manage.saveCount": { en: "Save changes ({n})", hi: "बदलाव सेव करें ({n})" },
  "manage.confirmAll": { en: "Withdraw all consent?", hi: "पूरी सहमति वापस लेनी है?" },
  "manage.confirmSome.one": { en: "Withdraw 1 purpose?", hi: "1 काम के लिए सहमति वापस लेनी है?" },
  "manage.confirmSome.other": { en: "Withdraw {n} purposes?", hi: "{n} कामों के लिए सहमति वापस लेनी है?" },
  "manage.effectAll": { en: "Takes effect now. Without treatment consent the hospital can’t register you for care.", hi: "यह अभी से लागू होगा। इलाज की सहमति के बिना अस्पताल इलाज के लिए आपका रजिस्ट्रेशन नहीं कर सकता।" },
  "manage.effectSome": { en: "Takes effect now. Everything else stays as it is.", hi: "यह अभी से लागू होगा। बाक़ी सब वैसा ही रहेगा।" },
  "manage.cancel": { en: "Cancel", hi: "रद्द करें" },
  "manage.confirm": { en: "Confirm withdrawal", hi: "हाँ, वापस लें" },
  "withdrawal.title": { en: "Withdrawal receipt", hi: "सहमति वापसी की रसीद" },
  "withdrawal.at": { en: "Withdrawn at", hi: "वापस लेने का समय" },
  "withdrawal.statusNow": { en: "Status now", hi: "अब की स्थिति" },
  "withdrawal.all": { en: "Withdrawn (everything)", hi: "वापस ली गई (पूरी सहमति)" },
  "withdrawal.some": { en: "Withdrawn", hi: "वापस ली गई" },
  "withdrawal.now": { en: "Your consent now", hi: "अब आपकी सहमति" },
  "withdrawal.note": { en: "We stop processing for withdrawn purposes. Records the law requires us to keep are retained.", hi: "जिन कामों की सहमति वापस ली गई, उनके लिए हम डेटा इस्तेमाल करना बंद कर देते हैं। क़ानूनन ज़रूरी रिकॉर्ड रखे जाते हैं।" },
  "withdrawal.download": { en: "Download withdrawal receipt", hi: "वापसी की रसीद डाउनलोड करें" },
  "withdrawal.again": { en: "Make another change", hi: "एक और बदलाव करें" },
} as const satisfies Record<string, Entry>;

export type MsgId = keyof typeof MESSAGES;
export type Vars = Record<string, string | number>;

/** Look up a string and fill {placeholders}. Unknown placeholders are left as they are. */
export function translate(lang: Lang, id: MsgId, vars?: Vars): string {
  const s: string = MESSAGES[id][lang];
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}

/** Pick the ".one" or ".other" form and fill {n}. */
export function plural(lang: Lang, n: number, one: MsgId, other: MsgId, vars: Vars = {}): string {
  return translate(lang, n === 1 ? one : other, { n, ...vars });
}

/** Message ids for a purpose's name, short name and one-line explanation. */
export const purposeMsg = (key: PurposeKey, part: "label" | "short" | "explain") => `purpose.${key}.${part}` as const satisfies MsgId;

export type KeepId = Extract<MsgId, `keep.${string}`>;
export type ReasonKey = "consultation" | "followUp" | "labTests" | "surgery" | "emergency" | "other";
export type NoticeRowKey = "contact" | "health" | "insurance" | "phoneEmail";
export type ErrorCode = "storageBlocked" | "notFound" | "notActive" | "nothingSelected";
