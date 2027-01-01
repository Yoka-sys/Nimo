export interface BilingualHintMatch {
  termEn: string;
  termAm: string;
  meaningAm: string;
}

const BILINGUAL_GLOSSARY: BilingualHintMatch[] = [
  {termEn: 'physics', termAm: 'ፊዚክስ', meaningAm: 'ቁስ አካልን፣ ጉልበትን እና እንቅስቃሴን የሚያጠና ሳይንስ'},
  {termEn: 'mechanics', termAm: 'ሜካኒክስ', meaningAm: 'የኃይል፣ የእንቅስቃሴ እና የጉልበት ጥናት'},
  {termEn: 'optics', termAm: 'ኦፕቲክስ', meaningAm: 'የብርሃን፣ መስታወት እና ሌንስ ጥናት'},
  {termEn: 'thermodynamics', termAm: 'ቴርሞዳይናሚክስ', meaningAm: 'የሙቀት እና የጉልበት ዝውውር ጥናት'},
  {termEn: 'electromagnetism', termAm: 'ኤሌክትሮማግኔቲዝም', meaningAm: 'የኤሌክትሪክ እና መግነጢሳዊ መስኮች ጥናት'},
  {termEn: 'hypothesis', termAm: 'መላምት', meaningAm: 'በሙከራ ሊፈተሽ የሚችል ሳይንሳዊ ግምት'},
  {termEn: 'velocity', termAm: 'ፍጥነት ከአቅጣጫ ጋር', meaningAm: 'በተወሰነ አቅጣጫ የሚደረግ የርቀት ለውጥ (m/s)'},
  {termEn: 'acceleration', termAm: 'ፍጥነት መጨመር / ማነስ', meaningAm: 'የቬሎሲቲ ለውጥ በሰከንድ (m/s²)'},
  {termEn: 'vector', termAm: 'ቬክተር', meaningAm: 'መጠን እና አቅጣጫ ያለው መጠን'},
  {termEn: 'scalar', termAm: 'ስካላር', meaningAm: 'መጠን ብቻ (አቅጣጫ የሌለው) መጠን'},
  {termEn: 'force', termAm: 'ኃይል', meaningAm: 'መግፋት ወይም መሳብ፣ በኒውተን (N) ይለካል'},
  {termEn: 'momentum', termAm: 'ሞመንተም', meaningAm: 'የክብደት እና የፍጥነት ብዜት (p = mv)'},
  {termEn: 'kinetic energy', termAm: 'የእንቅስቃሴ ጉልበት', meaningAm: 'በእንቅስቃሴ ምክንያት የሚኖር ጉልበት (½mv²)'},
  {termEn: 'work', termAm: 'ሥራ', meaningAm: 'ኃይል በርቀት ሲተገበር (W = F·d፣ በጁል J)'},
  {termEn: 'torque', termAm: 'ቶርክ', meaningAm: 'የኃይል የማዞር ውጤት'},
  {termEn: 'photon', termAm: 'ፎቶን', meaningAm: 'የብርሃን ትንሽ የጉልበት ጥቅል (E = hf)'},
  {termEn: 'frequency', termAm: 'ድግግሞሽ', meaningAm: 'በአንድ ሰከንድ የሚከሰቱ ሞገዶች ብዛት (Hz)'},
  {termEn: 'slope', termAm: 'ዝንባሌ (ስሎፕ)', meaningAm: 'የመስመር ቁልቁለት ወይም መውጣት (Δy / Δx)'},
  {termEn: 'derivative', termAm: 'ዴሪቫቲቭ', meaningAm: 'የአንድ ፋንክሽን ቅጽበታዊ የለውጥ መጠን'},
  {termEn: 'limit', termAm: 'ሊሚት', meaningAm: 'x ወደ አንድ ቁጥር ሲቀርብ f(x) የሚጠጋበት ዋጋ'},
  {termEn: 'integral', termAm: 'ኢንቴግራል', meaningAm: 'ከግራፍ በታች ያለ ስፋት / የዴሪቫቲቭ ተቃራኒ'},
  {termEn: 'function', termAm: 'ፋንክሽን', meaningAm: 'ለእያንዳንዱ ግቤት አንድ ብቻ ውጤት የሚሰጥ ግንኙነት'},
  {termEn: 'equation', termAm: 'እኩልታ', meaningAm: 'ሁለት ጎኖችን በ (=) የሚያገናኝ ሂሳባዊ አገላለጽ'},
  {termEn: 'quadratic', termAm: 'ካሬያዊ (ኳድራቲክ)', meaningAm: 'ከፍተኛው ፓወር x² የሆነ እኩልታ'},
  {termEn: 'logarithm', termAm: 'ሎጋሪዝም', meaningAm: 'የኤክስፖነንት ተቃራኒ ስሌት'},
  {termEn: 'acid', termAm: 'አሲድ', meaningAm: 'pH ከ 7 በታች የሆነ እና H⁺ የሚሰጥ ንጥረ ነገር'},
  {termEn: 'base', termAm: 'ቤዝ', meaningAm: 'pH ከ 7 በላይ የሆነ እና OH⁻ የሚሰጥ ንጥረ ነገር'},
  {termEn: 'ph', termAm: 'ፒኤች (pH)', meaningAm: 'የአሲዳማነት ወይም ቤዛዊነት መለኪያ (0–14)'},
  {termEn: 'mole', termAm: 'ሞል', meaningAm: '6.02 × 10²³ ቅንጣቶችን የያዘ መጠን'},
  {termEn: 'covalent', termAm: 'ኮቫለንት ትስስር', meaningAm: 'ኤሌክትሮኖችን በጋራ በመካፈል የሚፈጠር ትስስር'},
  {termEn: 'ionic', termAm: 'አዮኒክ ትስስር', meaningAm: 'ኤሌክትሮን በመስጠትና በመቀበል የሚፈጠር ትስስር'},
  {termEn: 'equilibrium', termAm: 'ሚዛን (ኢኩሊብሪየም)', meaningAm: 'የፊት እና የኋላ ምላሽ ፍጥነት እኩል የሚሆንበት'},
  {termEn: 'cell', termAm: 'ሴል (ሕዋስ)', meaningAm: 'የሕይወት መሰረታዊ እና ትንሹ አካል'},
  {termEn: 'mitochondri', termAm: 'ማይቶኮንድሪያ', meaningAm: 'ለሴል ጉልበት (ATP) የሚያመርት ክፍል'},
  {termEn: 'photosynthesis', termAm: 'ፎቶሲንተሲስ', meaningAm: 'ተክሎች በብርሃን ጉልበት ምግብ የሚያዘጋጁበት ሂደት'},
  {termEn: 'enzyme', termAm: 'ኢንዛይም', meaningAm: 'ኬሚካላዊ ምላሽን የሚያፋጥን ፕሮቲን'},
  {termEn: 'mitosis', termAm: 'ማይቶሲስ', meaningAm: '2 ተመሳሳይ ሴሎችን የሚፈጥር ክፍፍል'},
  {termEn: 'meiosis', termAm: 'ሚዮሲስ', meaningAm: 'የመራቢያ ሴሎችን (ጋሜት) የሚፈጥር ክፍፍል'},
  {termEn: 'dna', termAm: 'ዲኤንኤ (DNA)', meaningAm: 'የዘር መረጃን የሚይዝ ሞለኪውል (A–T, C–G)'},
  {termEn: 'demand', termAm: 'ፍላጎት (ዲማንድ)', meaningAm: 'በተወሰነ ዋጋ የመግዛት ፍላጎት እና አቅም'},
  {termEn: 'supply', termAm: 'አቅርቦት (ሰፕላይ)', meaningAm: 'ሻጮች በተወሰነ ዋጋ ለመሸጥ ዝግጁ ያደረጉት መጠን'},
  {termEn: 'surplus', termAm: 'ትርፍ አቅርቦት', meaningAm: 'አቅርቦት ከፍላጎት ሲበልጥ (Qs > Qd)'},
  {termEn: 'shortage', termAm: 'እጥረት', meaningAm: 'ፍላጎት ከአቅርቦት ሲበልጥ (Qd > Qs)'},
  {termEn: 'gdp', termAm: 'ጠቅላላ የሀገር ውስጥ ምርት (GDP)', meaningAm: 'በአንድ ዓመት ውስጥ በሀገር ውስጥ የተመረቱ የመጨረሻ ዕቃዎችና አገልግሎቶች ዋጋ'},
];

/**
 * Matches up to 3 relevant English–Amharic exam terminology hints
 * inside a lesson card's text so students can quickly decode key concepts.
 */
export function getBilingualHintsForText(rawText: string): BilingualHintMatch[] {
  const lower = rawText.toLowerCase();
  const hits: BilingualHintMatch[] = [];
  for (const entry of BILINGUAL_GLOSSARY) {
    if (lower.includes(entry.termEn)) {
      hits.push(entry);
      if (hits.length >= 3) break;
    }
  }
  return hits;
}
