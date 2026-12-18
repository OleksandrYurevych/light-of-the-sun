// Titles and empty-state labels for the Jewelry Science section, using the 40 Education locale codes.
export const jewelryLocales = {
  "en": [
    "Jewelry Science",
    "Coming soon"
  ],
  "uk": [
    "Ювелірна наука",
    "Розділ готується"
  ],
  "ru": [
    "Ювелирная наука",
    "Раздел готовится"
  ],
  "pl": [
    "Nauka o jubilerstwie",
    "W przygotowaniu"
  ],
  "de": [
    "Schmuckkunde",
    "In Vorbereitung"
  ],
  "fr": [
    "Science de la joaillerie",
    "En préparation"
  ],
  "es": [
    "Ciencia de la joyería",
    "En preparación"
  ],
  "it": [
    "Scienza della gioielleria",
    "In preparazione"
  ],
  "pt": [
    "Ciência da joalharia",
    "Em preparação"
  ],
  "nl": [
    "Juwelenkunde",
    "In voorbereiding"
  ],
  "ro": [
    "Știința bijuteriilor",
    "În pregătire"
  ],
  "cs": [
    "Nauka o šperkařství",
    "Připravuje se"
  ],
  "sk": [
    "Náuka o šperkárstve",
    "Pripravuje sa"
  ],
  "hu": [
    "Ékszertudomány",
    "Előkészületben"
  ],
  "bg": [
    "Ювелирна наука",
    "В процес на подготовка"
  ],
  "sr": [
    "Наука о јувелирству",
    "У припреми"
  ],
  "hr": [
    "Znanost o draguljarstvu",
    "U pripremi"
  ],
  "sl": [
    "Znanost o draguljarstvu",
    "V pripravi"
  ],
  "el": [
    "Επιστήμη της κοσμηματοποιίας",
    "Υπό προετοιμασία"
  ],
  "tr": [
    "Kuyumculuk Bilimi",
    "Hazırlanıyor"
  ],
  "sv": [
    "Smyckeslära",
    "Under förberedelse"
  ],
  "no": [
    "Smykkelære",
    "Under forberedelse"
  ],
  "da": [
    "Smykkelære",
    "Under forberedelse"
  ],
  "fi": [
    "Koruoppi",
    "Valmisteilla"
  ],
  "et": [
    "Ehteõpetus",
    "Ettevalmistamisel"
  ],
  "lv": [
    "Juvelierzinātne",
    "Tiek gatavots"
  ],
  "lt": [
    "Juvelyrikos mokslas",
    "Rengiama"
  ],
  "ka": [
    "საიუველირო მეცნიერება",
    "მზადდება"
  ],
  "hy": [
    "Ոսկերչական գիտություն",
    "Պատրաստման փուլում"
  ],
  "az": [
    "Zərgərlik elmi",
    "Hazırlanır"
  ],
  "kk": [
    "Зергерлік ғылым",
    "Дайындалуда"
  ],
  "zh": [
    "珠宝学",
    "筹备中"
  ],
  "ja": [
    "宝飾学",
    "準備中"
  ],
  "ko": [
    "보석·장신구학",
    "준비 중"
  ],
  "ar": [
    "علم المجوهرات",
    "قيد الإعداد"
  ],
  "hi": [
    "आभूषण विज्ञान",
    "तैयारी जारी है"
  ],
  "id": [
    "Ilmu Perhiasan",
    "Sedang dipersiapkan"
  ],
  "vi": [
    "Khoa học trang sức",
    "Đang chuẩn bị"
  ],
  "th": [
    "ศาสตร์แห่งเครื่องประดับ",
    "กำลังจัดเตรียม"
  ],
  "ms": [
    "Sains Barang Kemas",
    "Dalam persediaan"
  ]
};
export function jewelryText(code) { return Object.hasOwn(jewelryLocales, code) ? jewelryLocales[code] : jewelryLocales.en; }
