// CROP_DATABASE with full translations
const CROP_DATABASE = {
    "Rice": {
        name: { en: "Rice", hi: "चावल", or: "ଧାନ", mr: "तांदूळ", bn: "ভাত" },
        image: "https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg?auto=compress&cs=tinysrgb&w=400",
        harvestTime: "120-150 days",
        steps: {
            en: ["Prepare the field by plowing and leveling", "Soak seeds for 24 hours before sowing", "Transplant seedlings after 25-30 days", "Maintain water level at 2-3 inches", "Apply fertilizers at regular intervals", "Control weeds and pests regularly", "Harvest when grains turn golden yellow"],
            hi: ["खेत की जुताई और समतलीकरण करके तैयार करें", "बुवाई से पहले बीजों को 24 घंटे तक भिगोएँ", "25-30 दिनों के बाद अंकुरों का प्रत्यारोपण करें", "पानी का स्तर 2-3 इंच बनाए रखें", "नियमित अंतराल पर उर्वरक डालें", "खरपतवार और कीटों को नियमित रूप से नियंत्रित करें", "जब दाने सुनहरे पीले हो जाएं तो कटाई करें"],
            or: ["ଜମିକୁ ହଳ କରି ସମତଳ କରନ୍ତୁ", "ବୁଣିବା ପୂର୍ବରୁ ମଞ୍ଜିକୁ ୨୪ ଘଣ୍ଟା ପାଣିରେ ବତୁରାନ୍ତୁ", "୨୫-୩୦ ଦିନ ପରେ ଚାରା ରୋପଣ କରନ୍ତୁ", "ଜଳ ସ୍ତର ୨-୩ ଇଞ୍ଚରେ ରଖନ୍ତୁ", "ନିୟମିତ ବ୍ୟବଧାନରେ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ", "ତୃଣକ ଏବଂ କୀଟନାଶକ ନିୟନ୍ତ୍ରଣ କରନ୍ତୁ", "ଧାନ ସୁନେଲି ହଳଦିଆ ହେଲେ ଅମଳ କରନ୍ତୁ"],
            mr: ["नांगरणी व सपाटीकरण करून शेत तयार करा", "पेरणीपूर्वी बियाणे २४ तास भिजवा", "२५-३० दिवसांनी रोपांची लावणी करा", "पाण्याची पातळी २-३ इंच ठेवा", "नियमित अंतराने खते द्या", "तण व किडींचे नियमित नियंत्रण करा", "दाणे सोनेरी पिवळे झाल्यावर कापणी करा"],
            bn: ["জমি চাষ ও সমতল করে প্রস্তুত করুন", "বপনের আগে বীজ ২৪ ঘন্টা ভিজিয়ে রাখুন", "২৫-৩০ দিন পর চারা রোপণ করুন", "জলের স্তর ২-৩ ইঞ্চি বজায় রাখুন", "নিয়মিত বিরতিতে সার প্রয়োগ করুন", "আগাছা এবং কীটপতঙ্গ নিয়ন্ত্রণ করুন", "দানা সোনালী হলুদ হলে ফসল কাটুন"]
        },
        soilTypes: ["Clay", "Loamy", "Alluvial"], climate: "Tropical, Subtropical"
    },
    "Wheat": {
        name: { en: "Wheat", hi: "गेहूँ", or: "ଗହମ", mr: "गहू", bn: "গম" },
        image: "https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg?auto=compress&cs=tinysrgb&w=400",
        harvestTime: "110-130 days",
        steps: {
            en: ["Prepare field with deep plowing", "Apply organic manure before sowing", "Sow seeds at proper depth (3-4 cm)", "Ensure adequate irrigation", "Apply nitrogen fertilizer in splits", "Monitor for diseases and pests", "Harvest when moisture content is 12-14%"],
            hi: ["गहरी जुताई के साथ खेत तैयार करें", "बुवाई से पहले जैविक खाद डालें", "उचित गहराई (3-4 सेमी) पर बीज बोएं", "पर्याप्त सिंचाई सुनिश्चित करें", "नाइट्रोजन उर्वरक को विभाजित खुराकों में डालें", "रोगों और कीटों की निगरानी करें", "नमी की मात्रा 12-14% होने पर कटाई करें"],
            or: ["ଗଭୀର ହଳ କରି ଜମି ପ୍ରସ୍ତୁତ କରନ୍ତୁ", "ବୁଣିବା ପୂର୍ବରୁ ଜୈବିକ ଖତ ପ୍ରୟୋଗ କରନ୍ତୁ", "ଉପଯୁକ୍ତ ଗଭୀରତାରେ (୩-୪ ସେ.ମି.) ମଞ୍ଜି ବୁଣନ୍ତୁ", "ପର୍ଯ୍ୟାପ୍ତ ଜଳସେଚନ ସୁନିଶ୍ଚିତ କରନ୍ତୁ", "ନାଇଟ୍ରୋଜେନ୍ ସାରକୁ ବିଭାଜିତ ଭାବରେ ପ୍ରୟୋଗ କରନ୍ତୁ", "ରୋଗ ଏବଂ କୀଟ ପାଇଁ ନଜର ରଖନ୍ତୁ", "ଆର୍ଦ୍ରତା ୧୨-୧୪% ହେଲେ ଅମଳ କରନ୍ତୁ"],
            mr: ["खोल नांगरणी करून शेत तयार करा", "पेरणीपूर्वी सेंद्रिय खत टाका", "योग्य खोलीवर (३-४ सेमी) बियाणे पेरा", "पुरेसे सिंचन सुनिश्चित करा", "नायट्रोजन खत विभागून द्या", "रोग व किडींवर लक्ष ठेवा", "आर्द्रता १२-१४% झाल्यावर कापणी करा"],
            bn: ["গভীর চাষ দিয়ে জমি প্রস্তুত করুন", "বপনের আগে জৈব সার প্রয়োগ করুন", "সঠিক গভীরতায় (৩-৪ সেমি) বীজ বপন করুন", "পর্যাপ্ত সেচ নিশ্চিত করুন", "নাইট্রোজেন সার বিভক্ত করে প্রয়োগ করুন", "রোগ এবং কীটপতঙ্গের জন্য নিরীক্ষণ করুন", "আর্দ্রতা ১২-১৪% হলে ফসল কাটুন"]
        },
        soilTypes: ["Loamy", "Clay Loam", "Sandy Loam"], climate: "Temperate, Semi-arid"
    },
    "Sugarcane": {
        name: { en: "Sugarcane", hi: "गन्ना", or: "ଆଖୁ", mr: "ऊस", bn: "আখ" },
        image: "https://images.pexels.com/photos/8969226/pexels-photo-8969226.jpeg?auto=compress&cs=tinysrgb&w=400",
        harvestTime: "10-12 months",
        steps: {
            en: ["Select healthy seed canes", "Prepare furrows 4-5 feet apart", "Plant cane sets in furrows", "Provide regular irrigation", "Apply fertilizers as per soil test", "Earthing up after 45-60 days", "Harvest when sugar content is maximum"],
            hi: ["स्वस्थ बीज गन्ने का चयन करें", "4-5 फीट की दूरी पर नालियां तैयार करें", "नालियों में गन्ने के टुकड़े लगाएं", "नियमित सिंचाई प्रदान करें", "मिट्टी परीक्षण के अनुसार उर्वरक डालें", "45-60 दिनों के बाद मिट्टी चढ़ाएं", "चीनी की मात्रा अधिकतम होने पर कटाई करें"],
            or: ["ସୁସ୍ଥ ମଞ୍ଜି ଆଖୁ ବାଛନ୍ତୁ", "୪-୫ ଫୁଟ ଦୂରରେ ସିଆର ତିଆରି କରନ୍ତୁ", "ସିଆରରେ ଆଖୁ ଖଣ୍ଡ ଲଗାନ୍ତୁ", "ନିୟମିତ ଜଳସେଚନ କରନ୍ତୁ", "ମାଟି ପରୀକ୍ଷା ଅନୁଯାୟୀ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ", "୪୫-୬୦ ଦିନ ପରେ ମାଟି ଟେକନ୍ତୁ", "ଚିନିର ପରିମାଣ ସର୍ବାଧିକ ହେଲେ ଅମଳ କରନ୍ତୁ"],
            mr: ["निरोगी बियाणे निवडा", "४-५ फूट अंतरावर सऱ्या तयार करा", "सऱ्यांमध्ये उसाचे तुकडे लावा", "नियमित सिंचन द्या", "माती परीक्षणानुसार खते द्या", "४५-६० दिवसांनी मातीची भर द्या", "साखरेचे प्रमाण सर्वाधिक झाल्यावर कापणी करा"],
            bn: ["সুস্থ বীজ আখ নির্বাচন করুন", "৪-৫ ফুট দূরে নালা তৈরি করুন", "নালাতে আখের সেট রোপণ করুন", "নিয়মিত সেচ দিন", "মাটি পরীক্ষা অনুযায়ী সার প্রয়োগ করুন", "৪৫-৬০ দিন পর মাটি দিন", "চিনির পরিমাণ সর্বোচ্চ হলে ফসল কাটুন"]
        },
        soilTypes: ["Loamy", "Clay Loam", "Red Soil"], climate: "Tropical, Subtropical"
    },
    "Cotton": {
        name: { en: "Cotton", hi: "कपास", or: "କପା", mr: "कापूस", bn: "তুলা" },
        image: "https://storage.googleapis.com/gemini-prod/v1/files/42071192-5643-40a2-b88a-360e5ac9c02d",
        harvestTime: "160-200 days",
        steps: {
            en: ["Prepare field with deep plowing", "Apply pre-plant fertilizers", "Sow seeds at recommended spacing", "Provide irrigation at critical stages", "Monitor for bollworm and other pests", "Apply growth regulators if needed", "Hand pick cotton when bolls open"],
            hi: ["गहरी जुताई के साथ खेत तैयार करें", "बुवाई से पहले उर्वरक डालें", "अनुशंसित दूरी पर बीज बोएं", "महत्वपूर्ण चरणों में सिंचाई प्रदान करें", "बोलवर्म और अन्य कीटों की निगरानी करें", "यदि आवश्यक हो तो विकास नियामकों को लागू करें", "जब बोल खुल जाएं तो कपास हाथ से चुनें"],
            or: ["ଗଭୀର ହଳ କରି ଜମି ପ୍ରସ୍ତୁତ କରନ୍ତୁ", "ପୂର୍ବ-ରୋପଣ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ", "ସୁପାରିଶ କରାଯାଇଥିବା ଦୂରତାରେ ମଞ୍ଜି ବୁଣନ୍ତୁ", "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପର୍ଯ୍ୟାୟରେ ଜଳସେଚନ କରନ୍ତୁ", "ବୋଲୱର୍ମ ଏବଂ ଅନ୍ୟ କୀଟ ପାଇଁ ନଜର ରଖନ୍ତୁ", "ଆବଶ୍ୟକ ହେଲେ ବୃଦ୍ଧି ନିୟନ୍ତ୍ରକ ପ୍ରୟୋଗ କରନ୍ତୁ", "ବୋଲ ଖୋଲିଲେ ହାତରେ ତୁଳା ତୋଳନ୍ତୁ"],
            mr: ["खोल नांगरणी करून शेत तयार करा", "लागवडीपूर्वी खते द्या", "शिफारस केलेल्या अंतरावर बियाणे पेरा", "महत्वाच्या टप्प्यावर सिंचन द्या", "बोंडअळी व इतर किडींवर लक्ष ठेवा", "गरज भासल्यास वाढ नियंत्रकांचा वापर करा", "बोंडे उघडल्यावर कापूस हाताने वेचा"],
            bn: ["গভীর চাষ দিয়ে জমি প্রস্তুত করুন", "প্রাক-রোপণ সার প্রয়োগ করুন", "প্রস্তাবিত দূরত্বে বীজ বপন করুন", "গুরুত্বপূর্ণ পর্যায়ে সেচ দিন", "পোকা এবং অন্যান্য কীটপতঙ্গের জন্য নিরীক্ষণ করুন", "প্রয়োজনে বৃদ্ধি নিয়ন্ত্রক প্রয়োগ করুন", "যখন বোল খোলে তখন হাতে তুলা তুলুন"]
        },
        soilTypes: ["Black Cotton", "Alluvial", "Red Soil"], climate: "Semi-arid, Subtropical"
    },
    "Maize": {
        name: { en: "Maize", hi: "मक्का", or: "ମକା", mr: "मका", bn: "ভুট্টা" },
        image: "https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&cs=tinysrgb&w=400",
        harvestTime: "90-120 days",
        steps: {
            en: ["Prepare field with proper tillage", "Apply basal fertilizers", "Sow seeds at 2-3 cm depth", "Maintain proper plant population", "Provide irrigation at critical stages", "Control weeds mechanically or chemically", "Harvest when kernels reach physiological maturity"],
            hi: ["उचित जुताई के साथ खेत तैयार करें", "आधार उर्वरक डालें", "2-3 सेमी गहराई पर बीज बोएं", "उचित पौधे की आबादी बनाए रखें", "महत्वपूर्ण चरणों में सिंचाई प्रदान करें", "यांत्रिक या रासायनिक रूप से खरपतवार नियंत्रित करें", "जब दाने शारीरिक परिपक्वता तक पहुंच जाएं तो कटाई करें"],
            or: ["ଉପଯୁକ୍ତ ହଳ କରି ଜମି ପ୍ରସ୍ତୁତ କରନ୍ତୁ", "ଆଧାର ସାର ପ୍ରୟୋଗ କରନ୍ତୁ", "୨-୩ ସେ.ମି. ଗଭୀରତାରେ ମଞ୍ଜି ବୁଣନ୍ତୁ", "ଉପଯୁକ୍ତ ଗଛ ସଂଖ୍ୟା ବଜାୟ ରଖନ୍ତୁ", "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପର୍ଯ୍ୟାୟରେ ଜଳସେଚନ କରନ୍ତୁ", "ଯାନ୍ତ୍ରିକ କିମ୍ବା ରାସାୟନିକ ଭାବରେ ତୃଣକ ନିୟନ୍ତ୍ରଣ କରନ୍ତୁ", "କର୍ଣ୍ଣେଲ ଶାରୀରିକ ପରିପକ୍ୱତା ପାଇଲେ ଅମଳ କରନ୍ତୁ"],
            mr: ["योग्य मशागत करून शेत तयार करा", "पायाभूत खते द्या", "२-३ सेमी खोलीवर बियाणे पेरा", "योग्य वनस्पतींची संख्या राखा", "महत्वाच्या टप्प्यावर सिंचन द्या", "यांत्रिक किंवा रासायनिक पद्धतीने तण नियंत्रित करा", "दाणे शारीरिक परिपक्वता गाठल्यावर कापणी करा"],
            bn: ["সঠিক চাষ দিয়ে জমি প্রস্তুত করুন", "বেসাল সার প্রয়োগ করুন", "২-৩ সেমি গভীরতায় বীজ বপন করুন", "সঠিক গাছের জনসংখ্যা বজায় রাখুন", "গুরুত্বপূর্ণ পর্যায়ে সেচ দিন", "যান্ত্রিক বা রাসায়নিকভাবে আগাছা নিয়ন্ত্রণ করুন", "যখন কার্নেল শারীরিক পরিপক্কতায় পৌঁছায় তখন ফসল কাটুন"]
        },
        soilTypes: ["Loamy", "Sandy Loam", "Clay Loam"], climate: "Temperate, Subtropical"
    },
    "Tomato": {
        name: { en: "Tomato", hi: "टमाटर", or: "ଟମାଟୋ", mr: "टोमॅटो", bn: "টমেটো" },
        image: "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400",
        harvestTime: "70-90 days",
        steps: {
            en: ["Prepare nursery beds for seedlings", "Transplant 4-5 week old seedlings", "Provide support with stakes or cages", "Water regularly but avoid waterlogging", "Apply fertilizers at regular intervals", "Prune suckers and lower leaves", "Harvest fruits when they turn red"],
            hi: ["अंकुरों के लिए नर्सरी बेड तैयार करें", "4-5 सप्ताह पुराने अंकुरों का प्रत्यारोपण करें", "दांव या पिंजरों के साथ समर्थन प्रदान करें", "नियमित रूप से पानी दें लेकिन जलभराव से बचें", "नियमित अंतराल पर उर्वरक डालें", "चूसक और निचली पत्तियों को छाँटें", "जब फल लाल हो जाएं तो कटाई करें"],
            or: ["ଚାରା ପାଇଁ ନର୍ସରୀ ବେଡ୍ ପ୍ରସ୍ତୁତ କରନ୍ତୁ", "୪-୫ ସପ୍ତାହ ବୟସର ଚାରା ରୋପଣ କରନ୍ତୁ", "ଖୁଣ୍ଟ କିମ୍ବା ପଞ୍ଜୁରୀ ସହିତ ସମର୍ଥନ ଦିଅନ୍ତୁ", "ନିୟମିତ ପାଣି ଦିଅନ୍ତୁ କିନ୍ତୁ ଜଳ ଜମିବାକୁ ଦିଅନ୍ତୁ ନାହିଁ", "ନିୟମିତ ବ୍ୟବଧାନରେ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ", "ଅନାବଶ୍ୟକ ଡାଳ ଏବଂ ତଳ ପତ୍ର କାଟନ୍ତୁ", "ଫଳ ଲାଲ ହେଲେ ଅମଳ କରନ୍ତୁ"],
            mr: ["रोपांसाठी रोपवाटिका तयार करा", "४-५ आठवड्यांची रोपे लावा", "काठ्या किंवा पिंजऱ्यांनी आधार द्या", "नियमित पाणी द्या पण पाणी साचू देऊ नका", "नियमित अंतराने खते द्या", "फांद्या व खालची पाने छाटा", "फळे लाल झाल्यावर कापणी करा"],
            bn: ["চারার জন্য নার্সারি বেড প্রস্তুত করুন", "৪-৫ সপ্তাহের চারা রোপণ করুন", "স্টেক বা খাঁচা দিয়ে সমর্থন দিন", "নিয়মিত জল দিন তবে জলাবদ্ধতা এড়ান", "নিয়মিত বিরতিতে সার প্রয়োগ করুন", "অবাঞ্ছিত ডাল এবং নীচের পাতা ছাঁটাই করুন", "ফল লাল হলে ফসল কাটুন"]
        },
        soilTypes: ["Loamy", "Sandy Loam", "Well-drained"], climate: "Temperate, Subtropical"
    },
    "Onion": {
        name: { en: "Onion", hi: "प्याज", or: "ପିଆଜ", mr: "कांदा", bn: "পেঁয়াজ" },
        image: "https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=400",
        harvestTime: "120-150 days",
        steps: {
            en: ["Prepare raised beds for good drainage", "Transplant seedlings at proper spacing", "Provide light but frequent irrigation", "Apply fertilizers in split doses", "Keep field weed-free", "Stop irrigation 2 weeks before harvest", "Harvest when tops fall over and dry"],
            hi: ["अच्छी जल निकासी के लिए उठी हुई क्यारियां तैयार करें", "उचित दूरी पर अंकुरों का प्रत्यारोपण करें", "हल्की लेकिन लगातार सिंचाई प्रदान करें", "विभाजित खुराकों में उर्वरक डालें", "खेत को खरपतवार मुक्त रखें", "कटाई से 2 सप्ताह पहले सिंचाई बंद कर दें", "जब ऊपरी भाग गिर जाएं और सूख जाएं तो कटाई करें"],
            or: ["ଭଲ ଜଳ ନିଷ୍କାସନ ପାଇଁ ଉଚ୍ଚା ପଟାଳି ପ୍ରସ୍ତୁତ କରନ୍ତୁ", "ଉପଯୁକ୍ତ ଦୂରତାରେ ଚାରା ରୋପଣ କରନ୍ତୁ", "ହାଲୁକା କିନ୍ତୁ ବାରମ୍ବାର ଜଳସେଚନ କରନ୍ତୁ", "ବିଭାଜିତ ମାତ୍ରାରେ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ", "ଜମିକୁ ତୃଣକମୁକ୍ତ ରଖନ୍ତୁ", "ଅମଳର ୨ ସପ୍ତାହ ପୂର୍ବରୁ ଜଳସେଚନ ବନ୍ଦ କରନ୍ତୁ", "ଯେତେବେଳେ ଉପର ଅଂଶ ଶୁଖିଯାଏ ସେତେବେଳେ ଅମଳ କରନ୍ତୁ"],
            mr: ["चांगल्या निचऱ्यासाठी उंच बेड तयार करा", "योग्य अंतरावर रोपे लावा", "हलके पण वारंवार सिंचन द्या", "विभागून खते द्या", "शेत तणमुक्त ठेवा", "कापणीपूर्वी २ आठवडे सिंचन थांबवा", "वरचा भाग पडून सुकल्यावर कापणी करा"],
            bn: ["ভাল নিষ্কাশনের জন্য উঁচু বেড প্রস্তুত করুন", "সঠিক দূরত্বে চারা রোপণ করুন", "হালকা কিন্তু ঘন ঘন সেচ দিন", "বিভক্ত ডোজে সার প্রয়োগ করুন", "জমি আগাছামুক্ত রাখুন", "ফসল কাটার ২ সপ্তাহ আগে সেচ বন্ধ করুন", "যখন উপরের অংশ পড়ে যায় এবং শুকিয়ে যায় তখন ফসল কাটুন"]
        },
        soilTypes: ["Sandy Loam", "Loamy", "Well-drained"], climate: "Temperate, Semi-arid"
    },
    "Potato": {
        name: { en: "Potato", hi: "आलू", or: "ଆଳୁ", mr: "बटाटा", bn: "আলু" },
        image: "https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&cs=tinysrgb&w=400",
        harvestTime: "90-120 days",
        steps: {
            en: ["Prepare field with deep plowing", "Cut seed tubers with 2-3 eyes", "Plant tubers in furrows", "Earth up plants 2-3 times", "Provide irrigation as needed", "Apply fertilizers in splits", "Harvest when plants start yellowing"],
            hi: ["गहरी जुताई के साथ खेत तैयार करें", "2-3 आंखों वाले बीज कंद काटें", "नालियों में कंद लगाएं", "पौधों पर 2-3 बार मिट्टी चढ़ाएं", "आवश्यकतानुसार सिंचाई प्रदान करें", "विभाजित खुराकों में उर्वरक डालें", "जब पौधे पीले पड़ने लगें तो कटाई करें"],
            or: ["ଗଭୀର ହଳ କରି ଜମି ପ୍ରସ୍ତୁତ କରନ୍ତୁ", "୨-୩ ଆଖି ଥିବା ମଞ୍ଜି ଆଳୁ କାଟନ୍ତୁ", "ସିଆରରେ ଆଳୁ ଲଗାନ୍ତୁ", "ଗଛରେ ୨-୩ ଥର ମାଟି ଟେକନ୍ତୁ", "ଆବଶ୍ୟକ ଅନୁଯାୟୀ ଜଳସେଚନ କରନ୍ତୁ", "ବିଭାଜିତ ମାତ୍ରାରେ ସାର ପ୍ରୟୋଗ କରନ୍ତୁ", "ଯେତେବେଳେ ଗଛ ହଳଦିଆ ପଡ଼ିବା ଆରମ୍ଭ କରେ ସେତେବେଳେ ଅମଳ କରନ୍ତୁ"],
            mr: ["खोल नांगरणी करून शेत तयार करा", "२-३ डोळे असलेले बियाणे कंद कापा", "सऱ्यांमध्ये कंद लावा", "झाडांना २-३ वेळा माती लावा", "आवश्यकतेनुसार सिंचन द्या", "विभागून खते द्या", "झाडे पिवळी पडायला लागल्यावर कापणी करा"],
            bn: ["গভীর চাষ দিয়ে জমি প্রস্তুত করুন", "২-৩টি চোখ সহ বীজ কন্দ কাটুন", "নালাতে কন্দ রোপণ করুন", "গাছে ২-৩ বার মাটি দিন", "প্রয়োজন অনুযায়ী সেচ দিন", "বিভক্ত ডোজে সার প্রয়োগ করুন", "যখন গাছ হলুদ হতে শুরু করে তখন ফসল কাটুন"]
        },
        soilTypes: ["Sandy Loam", "Loamy", "Well-drained"], climate: "Temperate, Cool"
    }
};

// State-wise crop recommendations (keys remain in English)
const STATE_CROP_MAPPING = { "Punjab": ["Wheat", "Rice", "Maize", "Cotton", "Sugarcane"], "Haryana": ["Wheat", "Rice", "Maize", "Cotton", "Sugarcane"], "Uttar Pradesh": ["Wheat", "Rice", "Sugarcane", "Potato", "Maize"], "Bihar": ["Rice", "Wheat", "Maize", "Sugarcane", "Potato"], "West Bengal": ["Rice", "Potato", "Maize", "Sugarcane", "Wheat"], "Maharashtra": ["Cotton", "Sugarcane", "Rice", "Wheat", "Onion"], "Gujarat": ["Cotton", "Wheat", "Rice", "Sugarcane", "Potato"], "Rajasthan": ["Wheat", "Maize", "Cotton", "Rice", "Potato"], "Madhya Pradesh": ["Wheat", "Rice", "Cotton", "Maize", "Sugarcane"], "Karnataka": ["Rice", "Cotton", "Sugarcane", "Maize", "Tomato"], "Andhra Pradesh": ["Rice", "Cotton", "Sugarcane", "Maize", "Tomato"], "Tamil Nadu": ["Rice", "Sugarcane", "Cotton", "Maize", "Tomato"], "Kerala": ["Rice", "Sugarcane", "Tomato", "Maize", "Potato"], "Odisha": ["Rice", "Maize", "Sugarcane", "Cotton", "Potato"], "Telangana": ["Rice", "Cotton", "Maize", "Sugarcane", "Tomato"], "Assam": ["Rice", "Maize", "Sugarcane", "Potato", "Tomato"], "Jharkhand": ["Rice", "Maize", "Wheat", "Potato", "Sugarcane"], "Chhattisgarh": ["Rice", "Maize", "Wheat", "Sugarcane", "Cotton"], "Himachal Pradesh": ["Wheat", "Maize", "Rice", "Potato", "Tomato"], "Uttarakhand": ["Wheat", "Rice", "Maize", "Potato", "Sugarcane"], "Goa": ["Rice", "Sugarcane", "Tomato", "Maize", "Potato"], "Manipur": ["Rice", "Maize", "Potato", "Tomato", "Sugarcane"], "Meghalaya": ["Rice", "Maize", "Potato", "Tomato", "Wheat"], "Mizoram": ["Rice", "Maize", "Potato", "Tomato", "Sugarcane"], "Nagaland": ["Rice", "Maize", "Potato", "Tomato", "Wheat"], "Sikkim": ["Rice", "Maize", "Wheat", "Potato", "Tomato"], "Tripura": ["Rice", "Maize", "Potato", "Sugarcane", "Tomato"], "Arunachal Pradesh": ["Rice", "Maize", "Potato", "Wheat", "Tomato"], "Delhi": ["Wheat", "Rice", "Maize", "Potato", "Tomato"], "Chandigarh": ["Wheat", "Rice", "Maize", "Potato", "Tomato"], "Puducherry": ["Rice", "Sugarcane", "Cotton", "Maize", "Tomato"], "Jammu and Kashmir": ["Wheat", "Rice", "Maize", "Potato", "Tomato"], "Ladakh": ["Wheat", "Potato", "Tomato", "Maize", "Rice"], "Andaman & Nicobar": ["Rice", "Sugarcane", "Tomato", "Maize", "Potato"], "Lakshadweep": ["Rice", "Tomato", "Potato", "Maize", "Sugarcane"], "Daman & Diu": ["Rice", "Cotton", "Sugarcane", "Tomato", "Maize"] };

// Soil types for different states with translations
const STATE_SOIL_MAPPING = {
    "Punjab": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Haryana": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Uttar Pradesh": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Bihar": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "West Bengal": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Maharashtra": { en: "Black Cotton Soil", hi: "काली कपास मिट्टी", or: "କଳା କପା ମାଟି", mr: "काळी कापसाची माती", bn: "কালো তুলার মাটি" },
    "Gujarat": { en: "Black Cotton Soil", hi: "काली कपास मिट्टी", or: "କଳା କପା ମାଟି", mr: "काळी कापसाची माती", bn: "কালো তুলার মাটি" },
    "Rajasthan": { en: "Arid Soil", hi: "शुष्क मिट्टी", or: "ଶୁଷ୍କ ମାଟି", mr: "शुष्क माती", bn: "শুষ্ক মাটি" },
    "Madhya Pradesh": { en: "Black Cotton Soil", hi: "काली कपास मिट्टी", or: "କଳା କପା ମାଟି", mr: "काळी कापसाची माती", bn: "কালো তুলার মাটি" },
    "Karnataka": { en: "Red Soil", hi: "लाल मिट्टी", or: "ଲାଲ ମାଟି", mr: "लाल माती", bn: "লাল মাটি" },
    "Andhra Pradesh": { en: "Red Soil", hi: "लाल मिट्टी", or: "ଲାଲ ମାଟି", mr: "लाल माती", bn: "লাল মাটি" },
    "Tamil Nadu": { en: "Red Soil", hi: "लाल मिट्टी", or: "ଲାଲ ମାଟି", mr: "लाल माती", bn: "লাল মাটি" },
    "Kerala": { en: "Laterite Soil", hi: "लैटेराइट मिट्टी", or: "ଲାଟେରାଇଟ୍ ମାଟି", mr: "जांभी माती", bn: "ল্যাটেরাইট মাটি" },
    "Odisha": { en: "Red & Laterite Soil", hi: "लाल और लैटेराइट मिट्टी", or: "ଲାଲ ଏବଂ ଲାଟେରାଇଟ୍ ମାଟି", mr: "लाल आणि जांभी माती", bn: "লাল এবং ল্যাটেরাইট মাটি" },
    "Telangana": { en: "Red Soil", hi: "लाल मिट्टी", or: "ଲାଲ ମାଟି", mr: "लाल माती", bn: "লাল মাটি" },
    "Assam": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Jharkhand": { en: "Red Soil", hi: "लाल मिट्टी", or: "ଲାଲ ମାଟି", mr: "लाल माती", bn: "লাল মাটি" },
    "Chhattisgarh": { en: "Red Soil", hi: "लाल मिट्टी", or: "ଲାଲ ମାଟି", mr: "लाल माती", bn: "লাল মাটি" },
    "Himachal Pradesh": { en: "Mountain Soil", hi: "पर्वतीय मिट्टी", or: "ପାର୍ବତ୍ୟ ମୃତ୍ତିକା", mr: "पर्वतीय माती", bn: "পার্বত্য মাটি" },
    "Uttarakhand": { en: "Mountain Soil", hi: "पर्वतीय मिट्टी", or: "ପାର୍ବତ୍ୟ ମୃତ୍ତିକା", mr: "पर्वतीय माती", bn: "পার্বত্য মাটি" },
    "Goa": { en: "Laterite Soil", hi: "लैटेराइट मिट्टी", or: "ଲାଟେରାଇଟ୍ ମାଟି", mr: "जांभी माती", bn: "ল্যাটেরাইট মাটি" },
    "Manipur": { en: "Hill Soil", hi: "पहाड़ी मिट्टी", or: "ପାହାଡିଆ ମାଟି", mr: "डोंगराळ माती", bn: "পাহাড়ি মাটি" },
    "Meghalaya": { en: "Hill Soil", hi: "पहाड़ी मिट्टी", or: "ପାହାଡିଆ ମାଟି", mr: "डोंगराळ माती", bn: "পাহাড়ি মাটি" },
    "Mizoram": { en: "Hill Soil", hi: "पहाड़ी मिट्टी", or: "ପାହାଡିଆ ମାଟି", mr: "डोंगराळ माती", bn: "পাহাড়ি মাটি" },
    "Nagaland": { en: "Hill Soil", hi: "पहाड़ी मिट्टी", or: "ପାହାଡିଆ ମାଟି", mr: "डोंगराळ माती", bn: "পাহাড়ি মাটি" },
    "Sikkim": { en: "Mountain Soil", hi: "पर्वतीय मिट्टी", or: "ପାର୍ବତ୍ୟ ମୃତ୍ତିକା", mr: "पर्वतीय माती", bn: "পার্বত্য মাটি" },
    "Tripura": { en: "Hill Soil", hi: "पहाड़ी मिट्टी", or: "ପାହାଡିଆ ମାଟି", mr: "डोंगराळ माती", bn: "পাহাড়ি মাটি" },
    "Arunachal Pradesh": { en: "Mountain Soil", hi: "पर्वतीय मिट्टी", or: "ପାର୍ବତ୍ୟ ମୃତ୍ତିକା", mr: "पर्वतीय माती", bn: "পার্বত্য মাটি" },
    "Delhi": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Chandigarh": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Puducherry": { en: "Alluvial Soil", hi: "जलोढ़ मिट्टी", or: "ପଟୁ ମାଟି", mr: "गाळाची माती", bn: "পলল মাটি" },
    "Jammu and Kashmir": { en: "Mountain Soil", hi: "पर्वतीय मिट्टी", or: "ପାର୍ବତ୍ୟ ମୃତ୍ତିକା", mr: "पर्वतीय माती", bn: "পার্বত্য মাটি" },
    "Ladakh": { en: "Cold Desert Soil", hi: "ठंडी रेगिस्तानी मिट्टी", or: "ଶୀତଳ ମରୁଭୂମି ମାଟି", mr: "थंड वाळवंटी माती", bn: "শীতল মরুভূমির মাটি" },
    "Andaman & Nicobar": { en: "Tropical Soil", hi: "उष्णकटिबंधीय मिट्टी", or: "କ୍ରାନ୍ତୀୟ ମୃତ୍ତିକା", mr: "उष्णकटिबंधीय माती", bn: "ক্রান্তীয় মাটি" },
    "Lakshadweep": { en: "Coral Soil", hi: "प्रवाल मिट्टी", or: "ପ୍ରବାଳ ମାଟି", mr: " प्रवाळ माती", bn: "প্রবাল মাটি" },
    "Daman & Diu": { en: "Coastal Soil", hi: "तटीय मिट्टी", or: "ଉପକୂଳବର୍ତ୍ତୀ ମାଟି", mr: "किनारी माती", bn: "উপকূলীয় মাটি" }
};

let allCropsData = {};

document.addEventListener('DOMContentLoaded', async () => {
    const locationData = JSON.parse(sessionStorage.getItem('selectedLocation'));
    if (!locationData) {
        window.location.href = 'dashboard.html';
        return;
    }

    const currentLang = localStorage.getItem('selectedLanguage') || 'en';
    const locationNameEl = document.getElementById('location-name');
    const weatherInfoEl = document.getElementById('weather-info');
    const soilInfoEl = document.getElementById('soil-info');
    
    locationNameEl.textContent = locationData.name;

    try {
        await new Promise(resolve => setTimeout(resolve, 1500));

        const mockWeather = generateMockWeather(locationData.lat, locationData.lon);
        weatherInfoEl.innerHTML = `
            <div class="weather-stat"><span>Temperature</span><strong>${mockWeather.temperature}°C</strong></div>
            <div class="weather-stat"><span>Humidity</span><strong>${mockWeather.humidity}%</strong></div>
            <div class="weather-stat"><span>Rainfall</span><strong>${mockWeather.rainfall} mm</strong></div>
        `;

        const soilTypeData = STATE_SOIL_MAPPING[locationData.name];
        const soilType = soilTypeData ? soilTypeData[currentLang] : "Mixed Soil";
        soilInfoEl.innerHTML = `
            <p><strong>Primary Soil Type:</strong> ${soilType}</p>
            <p><strong>pH Level:</strong> ${generateMockPH()}</p>
            <p><strong>Fertility:</strong> ${generateMockFertility()}</p>
        `;

        const recommendedCrops = STATE_CROP_MAPPING[locationData.name] || ["Rice", "Wheat", "Maize", "Potato", "Tomato"];
        
        recommendedCrops.forEach(cropName => {
            if (CROP_DATABASE[cropName]) {
                allCropsData[cropName] = CROP_DATABASE[cropName];
            }
        });

        populateCropListSidebar(recommendedCrops, currentLang);
        
        if (recommendedCrops.length > 0) {
            updateMainContent(recommendedCrops[0], currentLang);
            document.querySelector('.reco-crop-card').classList.add('active');
        }

    } catch (error) {
        console.error("Error on page load:", error);
        document.getElementById('crop-details-placeholder').innerHTML = `<h2>Error Loading Data</h2><p>Could not load recommendations.</p>`;
    }
});

function generateMockWeather(lat, lon) { const baseTemp = Math.round(15 + (30 - Math.abs(lat)) * 0.8); const humidity = Math.round(40 + Math.random() * 40); const rainfall = Math.round(Math.random() * 50); return { temperature: baseTemp, humidity, rainfall }; }
function generateMockPH() { return (6.0 + Math.random() * 2.5).toFixed(1); }
function generateMockFertility() { const levels = ["Low", "Medium", "High", "Very High"]; return levels[Math.floor(Math.random() * levels.length)]; }
function generateMarketPrice(cropName) { const priceRanges = { "Rice": [1800, 2200], "Wheat": [2000, 2400], "Sugarcane": [280, 320], "Cotton": [5500, 6500], "Maize": [1600, 2000], "Tomato": [800, 1500], "Onion": [1200, 2000], "Potato": [800, 1200] }; const range = priceRanges[cropName] || [1000, 2000]; const basePrice = range[0] + Math.random() * (range[1] - range[0]); return Math.round(basePrice); }

function populateCropListSidebar(cropNames, lang) {
    const cropListEl = document.getElementById('crop-list');
    cropListEl.innerHTML = '';

    cropNames.forEach(cropName => {
        const cropData = CROP_DATABASE[cropName];
        if (!cropData) return;
        const card = document.createElement('div');
        card.className = 'reco-crop-card';
        card.onclick = () => handleCropSelection(cropName, card, lang);
        card.innerHTML = `<img src="${cropData.image}" alt="${cropData.name[lang]}" class="reco-card-img"><span class="reco-card-name">${cropData.name[lang]}</span>`;
        cropListEl.appendChild(card);
    });
}

function handleCropSelection(cropName, clickedCard, lang) {
    updateMainContent(cropName, lang);
    document.querySelectorAll('.reco-crop-card.active').forEach(c => c.classList.remove('active'));
    clickedCard.classList.add('active');
}

function updateMainContent(cropName, lang) {
    const cropData = allCropsData[cropName];
    if (!cropData) return;

    document.getElementById('detail-image').src = cropData.image;
    document.getElementById('detail-image').alt = `${cropData.name[lang]} cultivation`;
    document.getElementById('detail-name').textContent = cropData.name[lang];
    document.getElementById('detail-harvest').textContent = cropData.harvestTime;
    document.getElementById('detail-price').textContent = `₹ ${generateMarketPrice(cropName)} / Quintal`;

    const detailStepsEl = document.getElementById('detail-steps');
    detailStepsEl.innerHTML = '';
    cropData.steps[lang].forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        detailStepsEl.appendChild(li);
    });

    document.getElementById('crop-details-placeholder').style.display = 'none';
    document.getElementById('crop-details-content').style.display = 'block';
    document.getElementById('crop-details-content').style.animation = 'fadeIn 0.5s ease-in-out';
}