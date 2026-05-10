const DICT = [
  ["Hallo", "مرحبًا"],
  ["Tschüss", "وداعًا"],
  ["Ja", "نعم"],
  ["Nein", "لا"],
  ["Danke", "شكرًا"],
  ["Bitte", "من فضلك"],
  ["Wasser", "ماء"],
  ["Brot", "خبز"],
  ["Milch", "لبن"],
  ["Apfel", "تفاح"],
  ["Essen", "طعام"],
  ["Trinken", "شرب"],
  ["Kaffee", "قهوة"],
  ["Tee", "شاي"],
  ["Zucker", "سكر"],
  ["Salz", "ملح"],
  ["Ei", "بيضة"],
  ["Käse", "جبنة"],
  ["Fleisch", "لحم"],
  ["Reis", "أرز"],
  ["Kartoffel", "بطاطس"],
  ["Orange", "برتقال"],
  ["Banane", "موز"],
  ["Frühstück", "إفطار"],
  ["Mittagessen", "غداء"],
  ["Abendessen", "عشاء"],
  ["Haus", "بيت"],
  ["Zimmer", "غرفة"],
  ["Küche", "مطبخ"],
  ["Bad", "حمام"],
  ["Garten", "حديقة"],
  ["Tisch", "طاولة"],
  ["Stuhl", "كرسي"],
  ["Fenster", "نافذة"],
  ["Tür", "باب"],
  ["Schule", "مدرسة"],
  ["Lehrer", "مدرس"],
  ["Student", "طالب"],
  ["Buch", "كتاب"],
  ["Universität", "جامعة"],
  ["Prüfung", "امتحان"],
  ["Sprache", "لغة"],
  ["Deutsch", "ألماني"],
  ["Rot", "أحمر"],
  ["Blau", "أزرق"],
  ["Grün", "أخضر"],
  ["Gelb", "أصفر"],
  ["Schwarz", "أسود"],
  ["Weiß", "أبيض"],
  ["Eins", "واحد"],
  ["Zwei", "اثنان"],
  ["Drei", "ثلاثة"],
  ["Vier", "أربعة"],
  ["Fünf", "خمسة"],
  ["Sechs", "ستة"],
  ["Sieben", "سبعة"],
  ["Acht", "ثمانية"],
  ["Neun", "تسعة"],
  ["Zehn", "عشرة"],
  ["Montag", "الاثنين"],
  ["Dienstag", "الثلاثاء"],
  ["Mittwoch", "الأربعاء"],
  ["Donnerstag", "الخميس"],
  ["Freitag", "الجمعة"],
  ["Samstag", "السبت"],
  ["Sonntag", "الأحد"],
  ["Baum", "شجرة"],
  ["Blume", "زهرة"],
  ["Hund", "كلب"],
  ["Katze", "قطة"],
  ["Vogel", "طائر"],
  ["Fisch", "سمكة"],
  ["Sonne", "شمس"],
  ["Mond", "قمر"],
  ["Regen", "مطر"],
  ["Schnee", "ثلج"],
  ["Wind", "رياح"],
  ["Sommer", "صيف"],
  ["Winter", "شتاء"],
  ["Frühling", "ربيع"],
  ["Herbst", "خريف"],
  ["Schlafen", "نوم"],
  ["Arbeiten", "يعمل"],
  ["Lernen", "يتعلم"],
  ["Schreiben", "يكتب"],
  ["Lesen", "يقرأ"],
  ["Sprechen", "يتحدث"],
  ["Hören", "يسمع"],
  ["Sehen", "يرى"],
  ["Kaufen", "يشتري"],
  ["Verkaufen", "يبيع"],
  ["Spielen", "يلعب"],
  ["Laufen", "يجري"],
  ["Gehen", "يذهب"],
  ["Kommen", "يأتي"],
  ["Groß", "كبير"],
  ["Klein", "صغير"],
  ["Schnell", "سريع"],
  ["Langsam", "بطيء"],
  ["Gut", "جيد"],
  ["Schlecht", "سيئ"],
  ["Schön", "جميل"],
  ["Neu", "جديد"],
  ["Alt", "قديم"],
  ["Warm", "دافئ"],
  ["Kalt", "بارد"],
  ["Stark", "قوي"],
  ["Schwach", "ضعيف"],
  ["Tag", "يوم"],
  ["Nacht", "ليلة"],
  ["Morgen", "صباح"],
  ["Abend", "مساء"],
  ["Woche", "أسبوع"],
  ["Monat", "شهر"],
  ["Jahr", "سنة"],
  ["Uhr", "ساعة"],
  ["Zeit", "وقت"],
  ["Straße", "شارع"],
  ["Stadt", "مدينة"],
  ["Arzt", "طبيب"],
  ["Krankenhaus", "مستشفى"],
  ["Polizei", "شرطة"],
  ["Markt", "سوق"],
  ["Bahnhof", "محطة قطار"],
  ["Flughafen", "مطار"],
  ["Auto", "سيارة"],
  ["Geld", "مال"],
  ["Arbeit", "عمل"],
  ["Urlaub", "إجازة"],
  ["Reise", "رحلة"],
  ["Ticket", "تذكرة"],
  ["Kleidung", "ملابس"],
  ["Schuhe", "أحذية"],
  ["Hemd", "قميص"],
  ["Hose", "بنطلون"],
  ["Kleid", "فستان"],
  ["Freund", "صديق"],
  ["Familie", "عائلة"],
  ["Mutter", "أم"],
  ["Vater", "أب"],
  ["Bruder", "أخ"],
  ["Schwester", "أخت"],
  ["Kind", "طفل"],
  ["Handy", "هاتف"],
  ["Computer", "كمبيوتر"],
  ["Internet", "إنترنت"],
  ["Foto", "صورة"],
  ["Musik", "موسيقى"],
  ["Film", "فيلم"],
];

const deToAr = {};
const arToDe = {};
DICT.forEach(([de, ar]) => {
  deToAr[de.toLowerCase()] = ar;
  arToDe[ar] = de;
});

let direction = "ar-de"; 

const fromLabel  = document.getElementById("fromLabel");
const toLabel    = document.getElementById("toLabel");
const swapBtn    = document.getElementById("swapBtn");
const inputText  = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const clearBtn   = document.getElementById("clearBtn");
const copyBtn    = document.getElementById("copyBtn");

function updateLabels() {
  if (direction === "ar-de") {
    fromLabel.textContent = "Arabisch";
    toLabel.textContent   = "Deutsch";
    inputText.placeholder = "اكتب بالعربي...";
    inputText.style.fontFamily = "'Tajawal', sans-serif";
    inputText.style.direction  = "rtl";
    outputText.style.fontFamily = "'DM Sans', sans-serif";
    outputText.style.direction  = "ltr";
  } else {
    fromLabel.textContent = "Deutsch";
    toLabel.textContent   = "Arabisch";
    inputText.placeholder = "Hier tippen...";
    inputText.style.fontFamily = "'DM Sans', sans-serif";
    inputText.style.direction  = "ltr";
    outputText.style.fontFamily = "'Tajawal', sans-serif";
    outputText.style.direction  = "rtl";
  }
}

function translate(text) {
  if (!text.trim()) {
    outputText.textContent = direction === "ar-de" ? "Übersetzung..." : "الترجمة...";
    outputText.classList.add("placeholder");
    return;
  }

  const words = text.trim().split(/\s+/);
  const translated = words.map(word => {
    const clean = word.replace(/[.,!?؟،]/g, "");
    if (direction === "ar-de") {
      return arToDe[clean] || arToDe[word] || word;
    } else {
      return deToAr[clean.toLowerCase()] || deToAr[word.toLowerCase()] || word;
    }
  });

  outputText.textContent = translated.join(" ");
  outputText.classList.remove("placeholder");
}

inputText.addEventListener("input", () => translate(inputText.value));

swapBtn.addEventListener("click", () => {
  direction = direction === "ar-de" ? "de-ar" : "ar-de";
  updateLabels();
  inputText.value = "";
  outputText.textContent = direction === "ar-de" ? "Übersetzung..." : "الترجمة...";
  outputText.classList.add("placeholder");
  inputText.focus();
});

clearBtn.addEventListener("click", () => {
  inputText.value = "";
  outputText.textContent = direction === "ar-de" ? "Übersetzung..." : "الترجمة...";
  outputText.classList.add("placeholder");
  inputText.focus();
});

copyBtn.addEventListener("click", () => {
  const text = outputText.textContent;
  if (text && !outputText.classList.contains("placeholder")) {
    navigator.clipboard.writeText(text);
    copyBtn.textContent = "✓";
    setTimeout(() => copyBtn.textContent = "Kopieren", 1500);
  }
});

updateLabels();
outputText.classList.add("placeholder");