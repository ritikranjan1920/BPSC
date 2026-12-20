/* Bihar Atlas: facts and map features.
   District figures: Census of India 2011 (population, area, literacy, sex ratio).
   Density is computed here as population / area.
   Point positions are approximate (good to a few km) and meant for study, not navigation.
   River courses are simplified sketches through known towns, not surveyed lines. */
window.BIHAR = {
  state: {
    area: 94163, population: 104099452, density: 1106, literacy: 61.80, sexRatio: 918,
    districts: 38, divisions: 9, capital: "Patna",
    lokSabha: 40, rajyaSabha: 16, assembly: 243, council: 75
  },

  divisions: [
    { id: "Patna",     hi: "पटना",     color: "#d9452b" },
    { id: "Magadh",    hi: "मगध",      color: "#e8a317" },
    { id: "Saran",     hi: "सारण",     color: "#7a4a9e" },
    { id: "Tirhut",    hi: "तिरहुत",   color: "#2f8a4c" },
    { id: "Darbhanga", hi: "दरभंगा",   color: "#1f6fa8" },
    { id: "Kosi",      hi: "कोसी",     color: "#16a0a0" },
    { id: "Purnia",    hi: "पूर्णिया", color: "#c2417e" },
    { id: "Bhagalpur", hi: "भागलपुर",  color: "#8a5a2b" },
    { id: "Munger",    hi: "मुंगेर",   color: "#5d6b2f" }
  ],

  /* name | Hindi | division | HQ | HQ Hindi | population | area km² | literacy % | sex ratio | language region */
  districtRows: `Patna|पटना|Patna|Patna|पटना|5838465|3202|70.68|897|Magahi
Nalanda|नालंदा|Patna|Bihar Sharif|बिहार शरीफ|2877653|2355|64.43|922|Magahi
Bhojpur|भोजपुर|Patna|Arrah|आरा|2728407|2395|70.47|907|Bhojpuri
Buxar|बक्सर|Patna|Buxar|बक्सर|1706352|1703|70.14|922|Bhojpuri
Kaimur|कैमूर|Patna|Bhabua|भभुआ|1626384|3332|69.34|920|Bhojpuri
Rohtas|रोहतास|Patna|Sasaram|सासाराम|2959918|3850|73.37|918|Bhojpuri
Gaya|गया|Magadh|Gaya|गया|4391418|4976|63.67|937|Magahi
Jehanabad|जहानाबाद|Magadh|Jehanabad|जहानाबाद|1125313|932|66.80|922|Magahi
Arwal|अरवल|Magadh|Arwal|अरवल|700843|638|67.43|928|Magahi
Nawada|नवादा|Magadh|Nawada|नवादा|2219146|2494|59.76|939|Magahi
Aurangabad|औरंगाबाद|Magadh|Aurangabad|औरंगाबाद|2540073|3305|70.32|926|Magahi
Saran|सारण|Saran|Chhapra|छपरा|3951862|2641|65.96|954|Bhojpuri
Siwan|सीवान|Saran|Siwan|सीवान|3330464|2219|69.45|988|Bhojpuri
Gopalganj|गोपालगंज|Saran|Gopalganj|गोपालगंज|2562012|2033|65.47|1021|Bhojpuri
Muzaffarpur|मुजफ्फरपुर|Tirhut|Muzaffarpur|मुजफ्फरपुर|4801062|3172|63.43|900|Bajjika
East Champaran|पूर्वी चंपारण|Tirhut|Motihari|मोतिहारी|5099371|3968|55.79|902|Bhojpuri
West Champaran|पश्चिमी चंपारण|Tirhut|Bettiah|बेतिया|3935042|5228|55.70|909|Bhojpuri
Sitamarhi|सीतामढ़ी|Tirhut|Sitamarhi|सीतामढ़ी|3423574|2294|52.05|899|Bajjika
Sheohar|शिवहर|Tirhut|Sheohar|शिवहर|656246|349|53.78|893|Bajjika
Vaishali|वैशाली|Tirhut|Hajipur|हाजीपुर|3495021|2036|66.60|895|Bajjika
Darbhanga|दरभंगा|Darbhanga|Darbhanga|दरभंगा|3937385|2279|56.56|911|Maithili
Madhubani|मधुबनी|Darbhanga|Madhubani|मधुबनी|4487379|3501|58.62|926|Maithili
Samastipur|समस्तीपुर|Darbhanga|Samastipur|समस्तीपुर|4261566|2904|61.86|911|Maithili
Begusarai|बेगूसराय|Munger|Begusarai|बेगूसराय|2970541|1918|63.87|895|Maithili
Munger|मुंगेर|Munger|Munger|मुंगेर|1367765|1419|70.46|876|Angika
Sheikhpura|शेखपुरा|Munger|Sheikhpura|शेखपुरा|636342|689|63.86|930|Magahi
Lakhisarai|लखीसराय|Munger|Lakhisarai|लखीसराय|1000912|1229|62.42|902|Magahi
Jamui|जमुई|Munger|Jamui|जमुई|1760405|3099|59.79|922|Angika
Khagaria|खगड़िया|Munger|Khagaria|खगड़िया|1666886|1486|57.92|886|Maithili
Bhagalpur|भागलपुर|Bhagalpur|Bhagalpur|भागलपुर|3037766|2569|63.14|880|Angika
Banka|बांका|Bhagalpur|Banka|बांका|2034763|3020|58.17|907|Angika
Saharsa|सहरसा|Kosi|Saharsa|सहरसा|1900661|1696|53.20|906|Maithili
Supaul|सुपौल|Kosi|Supaul|सुपौल|2229076|2425|57.67|929|Maithili
Madhepura|मधेपुरा|Kosi|Madhepura|मधेपुरा|2001762|1788|52.25|911|Maithili
Purnia|पूर्णिया|Purnia|Purnia|पूर्णिया|3264619|3229|51.08|921|Seemanchal
Kishanganj|किशनगंज|Purnia|Kishanganj|किशनगंज|1690400|1884|55.46|950|Seemanchal
Araria|अररिया|Purnia|Araria|अररिया|2811569|2830|53.53|921|Seemanchal
Katihar|कटिहार|Purnia|Katihar|कटिहार|3071029|3056|52.24|919|Seemanchal`,

  languages: [
    { id: "Bhojpuri",   hi: "भोजपुरी",  color: "#d9452b", note: "West: Saran, Champaran and Shahabad (Bhojpur, Buxar, Rohtas, Kaimur)." },
    { id: "Magahi",     hi: "मगही",     color: "#e8a317", note: "South-central: old Magadh, around Patna, Gaya and Nalanda." },
    { id: "Bajjika",    hi: "बज्जिका",  color: "#2f8a4c", note: "Old Vajji country: Vaishali, Muzaffarpur, Sitamarhi, Sheohar." },
    { id: "Maithili",   hi: "मैथिली",   color: "#1f6fa8", note: "Mithila, north of the Ganga. In the Eighth Schedule since 2003." },
    { id: "Angika",     hi: "अंगिका",   color: "#8a5a2b", note: "Old Anga: Bhagalpur, Banka, Munger, Jamui." },
    { id: "Seemanchal", hi: "सीमांचल",  color: "#c2417e", note: "North-east border belt; Surjapuri, Bangla and Urdu are widely spoken." }
  ],

  /* Each layer: points [lon, lat] or lines [[lon, lat], ...]. */
  layers: [
    { id: "rivers", en: "Rivers (sketch)", hi: "नदियाँ (रेखाचित्र)", color: "#2b78c5", kind: "line", on: true, items: [
      { en: "Ganga", hi: "गंगा", w: 4, d: "Flows west to east across the state, splitting it into north and south Bihar. Enters at Chausa (Buxar), leaves past Manihari (Katihar).",
        p: [[83.88,25.52],[83.98,25.57],[84.35,25.70],[84.80,25.73],[85.05,25.64],[85.15,25.62],[85.31,25.51],[85.53,25.46],[85.71,25.48],[85.92,25.40],[86.15,25.38],[86.47,25.38],[86.74,25.25],[87.00,25.27],[87.23,25.27],[87.43,25.33],[87.62,25.34],[87.78,25.25]] },
      { en: "Gandak", hi: "गंडक", w: 2.5, d: "Enters from Nepal at Valmikinagar barrage and meets the Ganga opposite Patna, between Hajipur and Sonpur. Called Narayani in Nepal.",
        p: [[84.13,27.43],[84.10,27.10],[84.25,26.80],[84.45,26.55],[84.55,26.40],[84.80,26.10],[85.02,25.88],[85.19,25.69]] },
      { en: "Ghaghra", hi: "घाघरा", w: 2.5, d: "Forms part of the Bihar–UP border in Siwan and Saran; joins the Ganga near Chhapra (Doriganj).",
        p: [[84.15,26.03],[84.40,25.88],[84.72,25.75],[84.80,25.73]] },
      { en: "Son", hi: "सोन", w: 3, d: "The largest south-bank tributary. Rises in Amarkantak (MP), passes the Indrapuri barrage at Dehri and joins the Ganga near Maner, west of Patna.",
        p: [[83.75,24.48],[84.05,24.70],[84.15,24.88],[84.33,25.15],[84.67,25.30],[84.85,25.50],[84.92,25.67]] },
      { en: "Kosi", hi: "कोसी", w: 3, d: "The 'Sorrow of Bihar': carries heavy silt and has shifted its course westwards by over 100 km in about two centuries. Enters at Bhimnagar barrage, joins the Ganga near Kursela (Katihar).",
        p: [[86.98,26.52],[86.72,26.15],[86.55,25.85],[86.60,25.55],[86.90,25.45],[87.24,25.42]] },
      { en: "Burhi Gandak", hi: "बूढ़ी गंडक", w: 2, d: "Rises in West Champaran, flows past Motihari, Muzaffarpur, Samastipur and Khagaria, and joins the Ganga near Munger. A separate river from the Gandak.",
        p: [[84.35,27.05],[84.92,26.65],[85.20,26.30],[85.39,26.12],[85.78,25.86],[86.20,25.60],[86.48,25.50],[86.50,25.40]] },
      { en: "Bagmati", hi: "बागमती", w: 2, d: "Comes from the Kathmandu valley; crosses Sitamarhi, Sheohar and Muzaffarpur and meets the Kosi system near Badlaghat (Khagaria).",
        p: [[85.45,26.80],[85.40,26.55],[85.50,26.20],[85.85,25.95],[86.30,25.70],[86.58,25.55]] },
      { en: "Kamla", hi: "कमला", w: 1.5, d: "A Mithila river entering at Jaynagar (Madhubani); flood-prone and closely linked with Maithili folk tradition.",
        p: [[86.13,26.58],[86.10,26.20],[86.20,25.85],[86.40,25.65]] },
      { en: "Mahananda", hi: "महानंदा", w: 2, d: "The main river of the north-east (Kishanganj, Purnia, Katihar); joins the Ganga in West Bengal.",
        p: [[88.05,26.50],[87.93,26.10],[87.85,25.75],[87.90,25.40]] },
      { en: "Punpun", hi: "पुनपुन", w: 1.5, d: "South-bank river from Jharkhand via Aurangabad; joins the Ganga at Fatuha, east of Patna. Pind-daan is also offered on its banks.",
        p: [[84.30,24.55],[84.75,25.05],[85.10,25.35],[85.31,25.51]] },
      { en: "Phalgu", hi: "फल्गु", w: 1.5, d: "Flows past Gaya; usually a dry sand bed with water below the surface. Formed by the Lilajan (Niranjana) and Mohana.",
        p: [[85.00,24.60],[85.00,24.79],[85.25,25.15]] },
      { en: "Karmanasa", hi: "कर्मनासा", w: 1.5, d: "Marks the Bihar–UP border in Kaimur and Buxar; joins the Ganga near Chausa.",
        p: [[83.55,24.95],[83.70,25.25],[83.89,25.52]] }
    ]},
    { id: "heritage", en: "Heritage & pilgrimage", hi: "धरोहर व तीर्थ", color: "#b8321f", kind: "point", on: true, items: [
      { en: "Mahabodhi Temple, Bodh Gaya", hi: "महाबोधि मंदिर, बोधगया", p: [84.991,24.696], d: "UNESCO World Heritage Site (2002). Where the Buddha attained enlightenment." , tag: "UNESCO" },
      { en: "Nalanda Mahavihara", hi: "नालंदा महाविहार", p: [85.443,25.136], d: "UNESCO World Heritage Site (2016). Ancient university founded under the Gupta king Kumaragupta I (5th century CE).", tag: "UNESCO" },
      { en: "Vikramshila ruins, Antichak", hi: "विक्रमशिला, अंतीचक", p: [87.284,25.324], d: "University founded by the Pala king Dharmapala (late 8th century CE), Bhagalpur district." },
      { en: "Vaishali (Kolhua)", hi: "वैशाली (कोल्हुआ)", p: [85.13,25.99], d: "Capital of the Licchavi-led Vajji republic. Ashokan lion pillar; site of the Second Buddhist Council. Mahavira was born nearby at Kundagrama." },
      { en: "Rajgir", hi: "राजगीर", p: [85.417,25.026], d: "Rajagriha, first capital of Magadha. First Buddhist Council at Saptaparni cave; Griddhakuta (Vulture Peak)." },
      { en: "Pawapuri", hi: "पावापुरी", p: [85.541,25.093], d: "Where Mahavira attained nirvana; Jal Mandir in a lotus pond (Nalanda district)." },
      { en: "Kesariya Stupa", hi: "केसरिया स्तूप", p: [84.856,26.334], d: "One of the tallest excavated Buddhist stupas in the world (East Champaran)." },
      { en: "Lauriya Nandangarh", hi: "लौरिया नंदनगढ़", p: [84.41,26.99], d: "Ashokan pillar with a lion capital, still standing in place (West Champaran)." },
      { en: "Barabar Caves", hi: "बराबर गुफाएँ", p: [85.063,25.006], d: "Oldest surviving rock-cut caves in India, given by Ashoka to the Ajivikas (Jehanabad). Lomas Rishi cave has a carved doorway." },
      { en: "Vishnupad Temple, Gaya", hi: "विष्णुपद मंदिर, गया", p: [85.003,24.772], d: "On the Phalgu; centre of the pind-daan rites for ancestors. Rebuilt by Ahilyabai Holkar in 1787." },
      { en: "Sher Shah Suri's Tomb, Sasaram", hi: "शेरशाह सूरी का मकबरा, सासाराम", p: [84.016,24.946], d: "Indo-Afghan tomb standing in an artificial lake (1545)." },
      { en: "Rohtasgarh Fort", hi: "रोहतासगढ़ किला", p: [83.916,24.622], d: "Hill fort on the Kaimur plateau (Rohtas district)." },
      { en: "Mundeshwari Temple", hi: "मुंडेश्वरी मंदिर", p: [83.66,24.99], d: "Octagonal stone temple (Kaimur), often cited as one of India's oldest functioning temples." },
      { en: "Takht Sri Patna Sahib", hi: "तख्त श्री पटना साहिब", p: [85.230,25.596], d: "Birthplace of Guru Gobind Singh; one of the five Takhts of Sikhism." },
      { en: "Kumhrar, Patna", hi: "कुम्हरार, पटना", p: [85.18,25.596], d: "Remains of Mauryan Pataliputra, including the 80-pillared hall." },
      { en: "Golghar, Patna", hi: "गोलघर, पटना", p: [85.139,25.621], d: "Beehive-shaped British granary built in 1786 after the famine of 1770." },
      { en: "Sonepur Mela", hi: "सोनपुर मेला", p: [85.182,25.698], d: "Kartik Purnima fair at the Gandak–Ganga confluence (Saran); historically famed as a large cattle fair." },
      { en: "Deo Sun Temple", hi: "देव सूर्य मंदिर", p: [84.427,24.659], d: "West-facing Sun temple in Aurangabad district, a major centre for Chhath." },
      { en: "Munger Fort", hi: "मुंगेर किला", p: [86.473,25.381], d: "Riverside fort; Mir Qasim moved the Bengal capital here in 1762." },
      { en: "Punaura Dham, Sitamarhi", hi: "पुनौरा धाम, सीतामढ़ी", p: [85.47,26.57], d: "Revered as the birthplace of Sita." },
      { en: "Bhitiharwa Ashram", hi: "भितिहरवा आश्रम", p: [84.47,27.07], d: "Ashram set up by Gandhi during the Champaran Satyagraha of 1917 (West Champaran)." }
    ]},
    { id: "nature", en: "Protected areas & wetlands", hi: "संरक्षित क्षेत्र व आर्द्रभूमि", color: "#2f7d3a", kind: "point", on: true, items: [
      { en: "Valmiki Tiger Reserve", hi: "वाल्मीकि बाघ अभयारण्य", p: [84.10,27.35], d: "Bihar's only tiger reserve and national park, in the Shivalik foothills of West Champaran, bordering Nepal's Chitwan.", tag: "Tiger reserve" },
      { en: "Vikramshila Gangetic Dolphin Sanctuary", hi: "विक्रमशिला गांगेय डॉल्फिन अभयारण्य", p: [86.95,25.27], d: "About 60 km of the Ganga from Sultanganj to Kahalgaon (1991); India's only sanctuary for the Gangetic dolphin." },
      { en: "Kanwar Lake (Kabartal)", hi: "कांवर झील (काबरताल)", p: [86.13,25.62], d: "Bihar's first Ramsar site (2020), an oxbow wetland in Begusarai.", tag: "Ramsar" },
      { en: "Nagi & Nakti bird sanctuaries", hi: "नागी व नकटी पक्षी अभयारण्य", p: [86.33,24.80], d: "Reservoir wetlands near Jhajha, Jamui; Ramsar sites since 2024.", tag: "Ramsar" },
      { en: "Gokul Jalashay", hi: "गोकुल जलाशय", p: [84.14,25.62], d: "Oxbow lake in Buxar; listed as a Ramsar site in 2025.", tag: "Ramsar" },
      { en: "Udaipur Jheel", hi: "उदयपुर झील", p: [84.43,26.88], d: "Oxbow lake in Udaipur Wildlife Sanctuary, West Champaran; listed as a Ramsar site in 2025.", tag: "Ramsar" },
      { en: "Kaimur Wildlife Sanctuary", hi: "कैमूर वन्यजीव अभयारण्य", p: [83.70,24.78], d: "Bihar's largest wildlife sanctuary, on the Kaimur plateau; waterfalls such as Telhar Kund." },
      { en: "Bhimbandh Wildlife Sanctuary", hi: "भीमबांध वन्यजीव अभयारण्य", p: [86.43,25.08], d: "Forested Kharagpur hills of Munger, known for hot springs." },
      { en: "Gautam Buddha Wildlife Sanctuary", hi: "गौतम बुद्ध वन्यजीव अभयारण्य", p: [84.95,24.42], d: "Southern Gaya, on the Jharkhand border." },
      { en: "Rajgir (Pant) Wildlife Sanctuary", hi: "राजगीर (पंत) वन्यजीव अभयारण्य", p: [85.45,24.99], d: "Covers the Rajgir hills; Rajgir also has a zoo safari and nature safari." }
    ]},
    { id: "water", en: "Barrages & bridges", hi: "बराज व पुल", color: "#16708a", kind: "point", on: false, items: [
      { en: "Gandak barrage, Valmikinagar", hi: "गंडक बराज, वाल्मीकिनगर", p: [84.13,27.43], d: "Indo-Nepal project feeding the Gandak canal system." },
      { en: "Kosi barrage, Bhimnagar", hi: "कोसी बराज, भीमनगर", p: [87.00,26.53], d: "Built in 1963 just inside Nepal; the 2008 Kusaha embankment breach upstream shifted the Kosi and caused Bihar's worst recent flood." },
      { en: "Indrapuri barrage, Dehri", hi: "इंद्रपुरी बराज, डेहरी", p: [84.15,24.88], d: "On the Son (Rohtas); feeds the Son canal system, one of India's oldest canal networks (1870s)." },
      { en: "Durgawati reservoir", hi: "दुर्गावती जलाशय", p: [83.62,24.85], d: "Irrigation dam in Kaimur district." },
      { en: "Mahatma Gandhi Setu", hi: "महात्मा गांधी सेतु", p: [85.20,25.64], d: "Patna–Hajipur road bridge (1982), about 5.6 km long." },
      { en: "J.P. Setu, Digha–Sonpur", hi: "जे.पी. सेतु, दीघा–सोनपुर", p: [85.10,25.66], d: "Rail-cum-road bridge across the Ganga at Patna (rail opened 2016)." },
      { en: "Rajendra Setu, Mokama", hi: "राजेंद्र सेतु, मोकामा", p: [85.93,25.40], d: "Bihar's first rail-cum-road bridge over the Ganga (1959)." },
      { en: "Shri Krishna Setu, Munger", hi: "श्रीकृष्ण सेतु, मुंगेर", p: [86.47,25.40], d: "Munger rail-cum-road bridge over the Ganga." },
      { en: "Vikramshila Setu, Bhagalpur", hi: "विक्रमशिला सेतु, भागलपुर", p: [87.02,25.29], d: "Road bridge across the Ganga at Bhagalpur (2001)." },
      { en: "Kosi Mahasetu", hi: "कोसी महासेतु", p: [86.66,26.26], d: "Rail and road bridges reconnecting Mithila across the Kosi, cut since the 1934 earthquake (rail link reopened 2020)." }
    ]},
    { id: "industry", en: "Industry & power", hi: "उद्योग व ऊर्जा", color: "#5a4a8a", kind: "point", on: false, items: [
      { en: "Barauni Refinery", hi: "बरौनी रिफाइनरी", p: [85.98,25.47], d: "IOCL refinery in Begusarai, commissioned in 1964 with Soviet help; Barauni is also a fertiliser and thermal power hub." },
      { en: "NTPC Barh", hi: "एनटीपीसी बाढ़", p: [85.72,25.47], d: "Super thermal power station in Patna district." },
      { en: "NTPC Kahalgaon", hi: "एनटीपीसी कहलगांव", p: [87.27,25.25], d: "Super thermal power station in Bhagalpur district." },
      { en: "Nabinagar power projects", hi: "नबीनगर विद्युत परियोजना", p: [84.12,24.62], d: "NTPC thermal power stations in Aurangabad district." },
      { en: "Kanti thermal station", hi: "कांटी ताप विद्युत", p: [85.30,26.20], d: "Thermal power station in Muzaffarpur district." },
      { en: "Dalmianagar", hi: "डालमियानगर", p: [84.19,24.92], d: "Historic industrial town at Dehri (Rohtas): cement, paper and sugar; closed in 1984." }
    ]},
    { id: "minerals", en: "Minerals", hi: "खनिज", color: "#8a6d1f", kind: "point", on: false, items: [
      { en: "Gold deposits, Jamui (Sono–Karmatiya)", hi: "सोना भंडार, जमुई (सोनो–करमटिया)", p: [86.35,24.70], d: "GSI estimates put this among India's largest gold ore resources (about 223 million tonnes of ore); not yet mined." },
      { en: "Pyrites, Amjhor", hi: "पाइराइट, अमझोर", p: [84.03,24.70], d: "Pyrite deposits in Rohtas, once mined for sulphuric acid." },
      { en: "Limestone, Rohtas–Kaimur", hi: "चूना पत्थर, रोहतास–कैमूर", p: [84.07,24.80], d: "Vindhyan limestone that fed the Banjari and Dalmianagar cement works." },
      { en: "Mica, Nawada–Jamui belt", hi: "अभ्रक, नवादा–जमुई पट्टी", p: [85.50,24.65], d: "Northern edge of the mica belt; most of the old belt went to Jharkhand in 2000." }
    ]},
    { id: "gi", en: "GI products & crops", hi: "जीआई उत्पाद व फसलें", color: "#c97a0a", kind: "point", on: true, items: [
      { en: "Shahi Litchi, Muzaffarpur", hi: "शाही लीची, मुजफ्फरपुर", p: [85.39,26.12], d: "GI tag (2018). Bihar grows most of India's litchi." },
      { en: "Mithila Makhana", hi: "मिथिला मखाना", p: [85.90,26.15], d: "GI tag (2022). Fox nut from the ponds of Darbhanga, Madhubani and nearby districts; Bihar produces most of India's makhana." },
      { en: "Madhubani painting", hi: "मधुबनी चित्रकला", p: [86.08,26.35], d: "GI-tagged Mithila folk painting: bold lines, natural colours, fish, lotus and bamboo motifs." },
      { en: "Sikki grass craft", hi: "सिक्की घास शिल्प", p: [85.80,26.30], d: "GI-tagged golden grass craft of Mithila." },
      { en: "Bhagalpuri silk", hi: "भागलपुरी सिल्क", p: [86.98,25.22], d: "GI-tagged tussar silk; Bhagalpur is called the 'Silk City'." },
      { en: "Jardalu mango", hi: "जर्दालू आम", p: [87.06,25.16], d: "GI-tagged mango of Bhagalpur." },
      { en: "Katarni rice", hi: "कतरनी चावल", p: [86.85,25.05], d: "GI-tagged aromatic rice of Bhagalpur and Banka." },
      { en: "Magahi paan", hi: "मगही पान", p: [85.54,24.88], d: "GI-tagged betel leaf of the Magadh region (Nawada, Gaya, Nalanda, Aurangabad)." },
      { en: "Silao khaja", hi: "सिलाव खाजा", p: [85.39,25.08], d: "GI-tagged layered sweet from Silao, Nalanda." },
      { en: "Sujini embroidery", hi: "सुजनी कढ़ाई", p: [85.28,26.02], d: "GI-tagged quilt embroidery of Muzaffarpur." },
      { en: "Applique (Khatwa) work", hi: "एप्लिक (खटवा) कला", p: [85.05,25.56], d: "GI-tagged applique craft of Patna." },
      { en: "Marcha rice", hi: "मर्चा चावल", p: [84.50,26.80], d: "GI-tagged aromatic rice of West Champaran." }
    ]},
    { id: "hills", en: "Hills & plateaus", hi: "पहाड़ व पठार", color: "#6b4f3a", kind: "point", on: false, items: [
      { en: "Someshwar range", hi: "सोमेश्वर श्रेणी", p: [84.30,27.33], d: "Shivalik hills in West Champaran; Someshwar Fort (about 880 m) is the highest point in Bihar." },
      { en: "Kaimur plateau", hi: "कैमूर पठार", p: [83.80,24.75], d: "Vindhyan plateau in Kaimur and Rohtas: the highest land in south-west Bihar." },
      { en: "Rajgir hills", hi: "राजगीर पहाड़ियाँ", p: [85.42,25.00], d: "Ring of five hills around old Rajagriha, with hot springs." },
      { en: "Kharagpur hills", hi: "खड़गपुर पहाड़ियाँ", p: [86.45,25.15], d: "Hills in Munger, cut off from the Chota Nagpur plateau; Bhimbandh hot springs." },
      { en: "Barabar hills", hi: "बराबर पहाड़ियाँ", p: [85.06,25.03], d: "Granite hills of Jehanabad holding the Mauryan caves." }
    ]}
  ],

  symbols: [
    { en: "State animal", hi: "राजकीय पशु", v: "Gaur (Indian bison)", vh: "गौर" },
    { en: "State bird", hi: "राजकीय पक्षी", v: "House sparrow", vh: "गौरैया" },
    { en: "State tree", hi: "राजकीय वृक्ष", v: "Peepal", vh: "पीपल" },
    { en: "State flower", hi: "राजकीय पुष्प", v: "Kachnar", vh: "कचनार" },
    { en: "State fish", hi: "राजकीय मछली", v: "Mangur (walking catfish)", vh: "मांगुर" },
    { en: "Bihar Diwas", hi: "बिहार दिवस", v: "22 March (separated from Bengal, 1912)", vh: "22 मार्च (1912 में बंगाल से अलग)" }
  ],

  timeline: [
    { y: "c. 600 BCE", en: "Magadha rises with its capital at Rajagriha; the Vajji republic flourishes at Vaishali.", hi: "राजगृह राजधानी के साथ मगध का उदय; वैशाली में वज्जि गणराज्य।" },
    { y: "c. 460 BCE", en: "Udayin moves the Magadhan capital to Pataliputra (Patna).", hi: "उदयिन ने मगध की राजधानी पाटलिपुत्र स्थानांतरित की।" },
    { y: "c. 321 BCE", en: "Chandragupta Maurya founds the Mauryan empire at Pataliputra; Megasthenes describes the city.", hi: "चंद्रगुप्त मौर्य ने पाटलिपुत्र में मौर्य साम्राज्य स्थापित किया।" },
    { y: "c. 250 BCE", en: "Ashoka's pillars at Vaishali and Lauriya; Barabar caves given to the Ajivikas.", hi: "अशोक के स्तंभ (वैशाली, लौरिया); बराबर गुफाएँ आजीविकों को दी गईं।" },
    { y: "5th c. CE", en: "Nalanda founded under the Gupta king Kumaragupta I.", hi: "गुप्त शासक कुमारगुप्त प्रथम के समय नालंदा की स्थापना।" },
    { y: "c. 800 CE", en: "Pala king Dharmapala founds Vikramshila.", hi: "पाल शासक धर्मपाल ने विक्रमशिला की स्थापना की।" },
    { y: "1540–45", en: "Sher Shah Suri of Sasaram rules from Delhi; rebuilds the road later called the Grand Trunk Road.", hi: "सासाराम के शेरशाह सूरी का शासन; ग्रैंड ट्रंक रोड का पुनर्निर्माण।" },
    { y: "1764", en: "Battle of Buxar: the East India Company defeats Mir Qasim, Shuja-ud-Daula and Shah Alam II.", hi: "बक्सर का युद्ध: कंपनी ने मीर कासिम, शुजाउद्दौला व शाह आलम द्वितीय को हराया।" },
    { y: "1857", en: "Kunwar Singh of Jagdishpur leads the revolt in Bihar at about 80.", hi: "जगदीशपुर के कुंवर सिंह ने लगभग 80 वर्ष की आयु में विद्रोह का नेतृत्व किया।" },
    { y: "1912", en: "Province of Bihar and Orissa carved out of Bengal (Bihar Diwas, 22 March).", hi: "बंगाल से बिहार-उड़ीसा प्रांत बना (बिहार दिवस, 22 मार्च)।" },
    { y: "1917", en: "Champaran Satyagraha: Gandhi's first satyagraha in India, against forced indigo cultivation (tinkathia).", hi: "चंपारण सत्याग्रह: नील की तिनकठिया प्रथा के विरुद्ध गांधी का भारत में पहला सत्याग्रह।" },
    { y: "1934", en: "Bihar–Nepal earthquake devastates north Bihar.", hi: "बिहार-नेपाल भूकंप से उत्तर बिहार में भारी तबाही।" },
    { y: "1936", en: "Orissa separated; Bihar becomes a province of its own.", hi: "उड़ीसा अलग हुआ; बिहार स्वतंत्र प्रांत बना।" },
    { y: "1942", en: "Seven students killed hoisting the flag at the Patna Secretariat (11 August).", hi: "पटना सचिवालय पर झंडा फहराते सात छात्र शहीद (11 अगस्त)।" },
    { y: "1974", en: "J.P. Narayan's movement for 'Sampoorna Kranti' begins in Patna.", hi: "पटना से जे.पी. का संपूर्ण क्रांति आंदोलन।" },
    { y: "2000", en: "Jharkhand separated on 15 November; Bihar loses most of its mines and forests.", hi: "15 नवंबर को झारखंड अलग; बिहार के अधिकांश खनिज व वन झारखंड में गए।" },
    { y: "2008", en: "Kosi breaches its embankment at Kusaha (Nepal) on 18 August, flooding Supaul, Saharsa, Madhepura, Araria and Purnia.", hi: "18 अगस्त को कुसहा में कोसी तटबंध टूटा; सुपौल, सहरसा, मधेपुरा, अररिया, पूर्णिया में बाढ़।" },
    { y: "2016", en: "Nalanda Mahavihara inscribed as a UNESCO World Heritage Site.", hi: "नालंदा महाविहार यूनेस्को विश्व धरोहर घोषित।" }
  ],

  confused: [
    { a: "Gandak", b: "Burhi Gandak", rule: "Gandak comes from Nepal and meets the Ganga at Hajipur–Sonpur. Burhi Gandak rises inside Bihar and meets the Ganga near Munger.",
      rh: "गंडक नेपाल से आकर हाजीपुर–सोनपुर में गंगा से मिलती है; बूढ़ी गंडक बिहार में ही निकलकर मुंगेर के पास मिलती है।" },
    { a: "Kosi", b: "Damodar", rule: "Kosi is the 'Sorrow of Bihar' (shifting, silt-laden). Damodar is the 'Sorrow of Bengal' and flows through Jharkhand, not Bihar.",
      rh: "कोसी 'बिहार का शोक' है; दामोदर 'बंगाल का शोक' है और झारखंड से बहती है।" },
    { a: "Son", b: "Punpun", rule: "Both are south-bank rivers. Son joins the Ganga west of Patna (Maner); Punpun joins east of Patna (Fatuha).",
      rh: "दोनों दक्षिणी नदियाँ हैं; सोन पटना के पश्चिम (मनेर) में, पुनपुन पूर्व (फतुहा) में गंगा से मिलती है।" },
    { a: "Nalanda", b: "Vikramshila", rule: "Nalanda: Gupta, 5th century, Nalanda district, UNESCO. Vikramshila: Pala, about 800 CE, Bhagalpur district.",
      rh: "नालंदा: गुप्त काल, 5वीं सदी, यूनेस्को। विक्रमशिला: पाल काल, लगभग 800 ई., भागलपुर।" },
    { a: "Bodh Gaya", b: "Gaya", rule: "Bodh Gaya (Mahabodhi) is Buddhist and lies about 12 km south. Gaya (Vishnupad, pind-daan) is the Hindu pilgrimage city.",
      rh: "बोधगया (महाबोधि) बौद्ध तीर्थ है, गया से लगभग 12 किमी दक्षिण; गया (विष्णुपद, पिंडदान) हिंदू तीर्थ है।" },
    { a: "Kundagrama", b: "Pawapuri", rule: "Mahavira was born at Kundagrama near Vaishali and attained nirvana at Pawapuri in Nalanda district.",
      rh: "महावीर का जन्म वैशाली के निकट कुंडग्राम में, निर्वाण नालंदा जिले के पावापुरी में।" },
    { a: "Barabar caves", b: "Nagarjuni caves", rule: "Both are in Jehanabad and were given to the Ajivikas. Barabar is Ashoka's; the nearby Nagarjuni caves are his grandson Dasharatha's.",
      rh: "दोनों जहानाबाद में, आजीविकों के लिए; बराबर अशोक की, नागार्जुनी उनके पौत्र दशरथ की।" },
    { a: "First Buddhist Council", b: "Second Buddhist Council", rule: "First: Rajgir (Saptaparni cave), under Ajatashatru. Second: Vaishali, under Kalashoka.",
      rh: "प्रथम: राजगीर (सप्तपर्णी गुफा), अजातशत्रु के समय। द्वितीय: वैशाली, कालाशोक के समय।" },
    { a: "Valmiki Tiger Reserve", b: "Vikramshila Dolphin Sanctuary", rule: "Valmiki is tigers in the north-west forest (West Champaran). Vikramshila is dolphins in the Ganga (Bhagalpur).",
      rh: "वाल्मीकि: उत्तर-पश्चिम के जंगल में बाघ (प. चंपारण)। विक्रमशिला: गंगा में डॉल्फिन (भागलपुर)।" },
    { a: "Barauni", b: "Barh", rule: "Barauni (Begusarai) is the oil refinery. Barh (Patna district) is the NTPC power station.",
      rh: "बरौनी (बेगूसराय) तेल रिफाइनरी है; बाढ़ (पटना जिला) एनटीपीसी बिजलीघर है।" },
    { a: "Mahatma Gandhi Setu", b: "Rajendra Setu", rule: "Gandhi Setu (1982) is road only, Patna–Hajipur. Rajendra Setu (1959) is rail-cum-road, at Mokama.",
      rh: "गांधी सेतु (1982) सड़क पुल, पटना–हाजीपुर; राजेंद्र सेतु (1959) रेल-सह-सड़क, मोकामा।" },
    { a: "Lauriya Nandangarh", b: "Lauriya Areraj", rule: "Nandangarh (West Champaran) keeps its lion capital. Areraj (East Champaran) has a plain pillar without a capital.",
      rh: "नंदनगढ़ (प. चंपारण) स्तंभ पर सिंह शीर्ष है; अरेराज (पू. चंपारण) का स्तंभ बिना शीर्ष का है।" },
    { a: "Kanwar Lake", b: "Nagi–Nakti", rule: "Kanwar (Begusarai) is Bihar's first Ramsar site, 2020, an oxbow lake. Nagi–Nakti (Jamui) are reservoirs, Ramsar 2024.",
      rh: "कांवर (बेगूसराय) पहला रामसर स्थल, 2020, गोखुर झील; नागी–नकटी (जमुई) जलाशय, रामसर 2024।" }
  ],

  chains: [
    { en: "Himalayan rivers bring silt → the north Bihar plain is very fertile → very dense rural population (Sheohar, Darbhanga and Vaishali are among the densest districts).",
      hi: "हिमालयी नदियाँ गाद लाती हैं → उत्तर बिहार का मैदान उपजाऊ → अत्यधिक घनी ग्रामीण आबादी।" },
    { en: "Kosi carries heavy silt → its bed rises → it shifts course and breaks embankments → recurring floods in Supaul, Saharsa and Madhepura.",
      hi: "कोसी में भारी गाद → तल ऊँचा → धारा बदलना व तटबंध टूटना → सुपौल, सहरसा, मधेपुरा में बार-बार बाढ़।" },
    { en: "Jharkhand separated in 2000 → the Chota Nagpur plateau went with it → Bihar lost most mines and forest cover → its economy leans on farming.",
      hi: "2000 में झारखंड अलग → छोटानागपुर पठार उसके साथ → बिहार के खनिज व वन घटे → अर्थव्यवस्था कृषि पर निर्भर।" },
    { en: "Many oxbow lakes and ponds in Mithila → makhana (fox nut) farming → GI tag for Mithila Makhana in 2022.",
      hi: "मिथिला में गोखुर झीलें व तालाब → मखाना खेती → 2022 में मिथिला मखाना को जीआई टैग।" }
  ]
};
