/* InviteMahal: shaadi ka biodata. Sab kuch isi phone/computer mein banta hai, kahin bheja nahi jata. */
const W=1240,H=1754,$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
/* ======== DESIGNS: painting, p gehra rang, b border, g sona, a doosra rang, l halka rang, m motif, r photo ka jharokha ======== */
const DS=[
 {id:'lpt',n:'Two Column Royal',i:'bp-lpt',L:'patti',full:1,ph:'mr',p:'#0b1526',b:'#5a1024',g:'#f0ca7e',a:'#e88a6a',l:'#dfe4f0',m:'kamal',r:'round'},
 {id:'lrk',n:'Golden Timeline',i:'bp-lrk',L:'rekha',full:1,ph:'pb',p:'#081f1c',b:'#0f4a40',g:'#f0cc82',a:'#58c7ae',l:'#d3e8e2',m:'phul',r:'round'},
 {id:'lpk',n:'Cover Story',i:'bp-lpk',L:'patrika',full:1,ph:'rj',p:'#170a1c',b:'#4a1c58',g:'#f3cd86',a:'#e4577f',l:'#ecd8f2',m:'deco',r:'round'},
 {id:'fbd',n:'Bodhi Lotus',i:'bp-fbd',full:1,ph:'bd',ty:60,mx:196,bt:84,p:'#0a1626',b:'#1c3a66',g:'#f0cd7a',a:'#8fb4e8',l:'#d3def0',m:'lotus',r:'mehrab'},
 {id:'fsk',n:'Golden Dome',i:'bp-fsk',full:1,ph:'pb',ty:64,mx:196,bt:84,p:'#0e0e3a',b:'#24307c',g:'#f3cb75',a:'#ff9a3d',l:'#dadcf4',m:'phul',r:'round'},
 {id:'fjn',n:'Marble Pillars',i:'bp-fjn',full:1,ph:'an',ty:74,mx:196,bt:84,p:'#14181a',b:'#6a4a1c',g:'#efcb84',a:'#d9a55a',l:'#e9dcc4',m:'kamal',r:'temple'},
 {id:'fks',n:'Chinar Papier',i:'bp-fks',full:1,ph:'ks',ty:64,mx:196,bt:84,p:'#1a1c26',b:'#4a2a1c',g:'#f0c878',a:'#e0663a',l:'#ead9cc',m:'star',r:'mehrab'},
 {id:'fod',n:'Pattachitra Band',i:'bp-fod',full:1,ph:'hi',ty:58,mx:196,bt:84,p:'#1a0404',b:'#8a1a12',g:'#f2c46a',a:'#e8662c',l:'#f3d6bc',m:'deco',r:'temple'},
 {id:'fas',n:'Tea Garden',i:'bp-fas',full:1,ph:'as',ty:58,mx:196,bt:84,p:'#061a10',b:'#8a1f1c',g:'#f0cd7c',a:'#e0563a',l:'#d6e6d2',m:'leaf',r:'scallop'},
 {id:'fmn',n:'Emerald Moon',i:'bp-fmn',full:1,ph:'mu',ty:74,mx:196,bt:84,p:'#04110a',b:'#14502f',g:'#f0d288',a:'#7fcf9a',l:'#cfe6d6',m:'star',r:'mehrab'},
 {id:'fwn',n:'Wine Roses',i:'bp-fwn',full:1,ph:'bp',ty:60,mx:196,bt:84,p:'#38081a',b:'#7a1834',g:'#f3cf94',a:'#f08aa0',l:'#f6d3d8',m:'leaf',r:'scallop'},
 {id:'fmr',n:'Paithani Royal',i:'bp-fmr',full:1,ph:'mr',ty:56,mx:176,bt:70,p:'#2a1040',b:'#0c5a4a',g:'#f2c566',a:'#e4577f',l:'#ecd4f0',m:'kamal',r:'scallop'},
 {id:'fmo',n:'Twin Peacocks',i:'bp-fmo',full:1,ph:'gj',ty:74,mx:212,bt:170,p:'#04191f',b:'#0a4a50',g:'#f3cb75',a:'#35c0b2',l:'#cfe6e2',m:'mor',r:'scallop'},
 {id:'fmu',n:'Mughal Garden',i:'bp-fmu',full:1,ph:'mu',ty:92,mx:176,bt:70,p:'#07251a',b:'#0f4a34',g:'#ecd08a',a:'#8fd0a4',l:'#cfe3d4',m:'star',r:'mehrab'},
 {id:'ftm',n:'Temple Pillars',i:'bp-ftm',full:1,ph:'tm',ty:116,mx:196,bt:96,p:'#3e0a10',b:'#8a5a14',g:'#f4c65c',a:'#e8743c',l:'#f6d8b8',m:'kovil',r:'temple'},
 {id:'frj',n:'Haveli Fresco',i:'bp-frj',full:1,ph:'rj',ty:112,mx:200,bt:120,p:'#35200f',b:'#7a4a1c',g:'#f5c86a',a:'#ff9f43',l:'#f6d3b9',m:'mor',r:'mehrab'},
 {id:'fpb',n:'Phulkari Silk',i:'bp-fpb',full:1,ph:'pb',ty:74,mx:176,bt:96,p:'#3a0d24',b:'#8c1f3a',g:'#ffc95c',a:'#ff8a4d',l:'#fbd3b0',m:'phul',r:'round'},
 {id:'fcr',n:'Cathedral Roses',i:'bp-fcr',full:1,ph:'cr',ty:196,mx:206,bt:100,p:'#12283e',b:'#24446a',g:'#eed9a4',a:'#c9d6ea',l:'#d3dcec',m:'leaf',r:'gothic'},
 {id:'fbn',n:'Red Alpona',i:'bp-fbn',full:1,ph:'bn',ty:70,mx:182,bt:100,p:'#4a0810',b:'#9a1a24',g:'#ffdf9e',a:'#fff0d8',l:'#f9d7c2',m:'alpona',r:'round'},
 {id:'fgl',n:'Velvet Roses',i:'bp-fgl',full:1,ph:'hi',ty:84,mx:186,bt:120,p:'#33060f',b:'#6d1426',g:'#f3cd8a',a:'#f0a0a8',l:'#f6d4d0',m:'lotus',r:'scallop'},
 {id:'fgh',n:'Temple Bells',i:'bp-fgh',full:1,ph:'tm',ty:150,mx:226,bt:236,p:'#26103a',b:'#4a2468',g:'#f3cb75',a:'#d9a8f0',l:'#e8d6f4',m:'kovil',r:'scallop'},
 {id:'fsn',n:'Emerald Marble',i:'bp-fsn',full:1,ph:'bp',ty:110,mx:190,bt:120,p:'#04160f',b:'#0f3a28',g:'#ecc987',a:'#9fd8b8',l:'#d3e6da',m:'deco',r:'gothic'},
 {id:'fql',n:'Quilled Garden',i:'bp-fql',full:1,ph:'cr',ty:170,mx:250,bt:200,p:'#0b1830',b:'#24406c',g:'#f6d2a4',a:'#f39a86',l:'#dfe6f2',m:'lotus',r:'scallop'},
 {id:'flo',n:'Swan Lake',i:'bp-flo',full:1,ph:'hi',ty:92,mx:206,bt:176,p:'#12284a',b:'#1f4470',g:'#f6d58c',a:'#f3a6bd',l:'#f3d5d5',m:'lotus',r:'scallop'},
 {id:'fmd',n:'Gold Line',i:'bp-fmd',full:1,ph:'bp',ty:70,mx:176,bt:96,p:'#070b18',b:'#1c2744',g:'#f0cf86',a:'#9fb4e8',l:'#d8deee',m:'deco',r:'gothic'},
 {id:'mr',n:'Paithani Courtyard',i:'w-mr',p:'#4a0d2e',b:'#0c4a3c',g:'#f2c566',a:'#e4577f',l:'#f6dcb4',m:'kamal',r:'scallop'},
 {id:'hi',n:'Royal Palace',i:'w-hi',p:'#4b0b16',b:'#7a1523',g:'#f3cb75',a:'#ef8f4a',l:'#f8d9c0',m:'paisley',r:'scallop'},
 {id:'mu',n:'Moonlit Jaali',i:'w-mu',p:'#07213f',b:'#0b3b4c',g:'#ecd08a',a:'#7fd0c4',l:'#cfe3e4',m:'star',r:'mehrab'},
 {id:'pb',n:'Phulkari',i:'w-pb',p:'#5c0f3c',b:'#b02a17',g:'#ffcb58',a:'#ff8a3c',l:'#fbd3b0',m:'phul',r:'round'},
 {id:'gj',n:'Bandhani',i:'w-gj',p:'#6b0f1a',b:'#0d4d46',g:'#ffd06a',a:'#ff9f43',l:'#fbd6a4',m:'bandh',r:'scallop'},
 {id:'rj',n:'Peacock Feather',i:'w-rj',p:'#10294f',b:'#0a5561',g:'#f5c86a',a:'#35c0b2',l:'#f6d3b9',m:'mor',r:'mehrab'},
 {id:'bn',n:'Alpona',i:'w-bn',p:'#6d0c14',b:'#a3161e',g:'#ffdf9e',a:'#fff0d8',l:'#f9d7c2',m:'alpona',r:'round'},
 {id:'tm',n:'Temple Kolam',i:'w-tm',p:'#0f3a2c',b:'#6b1420',g:'#f4c65c',a:'#e8743c',l:'#dfe3b8',m:'kovil',r:'temple'},
 {id:'cr',n:'White Blossom',i:'w-cr',p:'#17372c',b:'#24513f',g:'#eed9a4',a:'#a9cfa3',l:'#d3e2c9',m:'leaf',r:'gothic'},
 {id:'bd',n:'Lotus Lake',i:'w-bd',p:'#17305c',b:'#1f4c86',g:'#f6d58c',a:'#f3a6bd',l:'#f3d5d5',m:'lotus',r:'round'},
 {id:'as',n:'Gamosa Welcome',i:'w-as',p:'#153c2a',b:'#a81c24',g:'#ffe0a0',a:'#ff7d6b',l:'#dbe6b9',m:'gamosa',r:'temple'},
 {id:'ks',n:'Chinar Leaves',i:'w-ks',p:'#4d1d10',b:'#7c2c12',g:'#fbc873',a:'#f0803a',l:'#f8d2a2',m:'chinar',r:'mehrab'},
 {id:'an',n:'Royal Court',i:'w-antar',p:'#2f1248',b:'#4e1c6b',g:'#f6cd74',a:'#d985d8',l:'#e6d1ec',m:'jaal',r:'scallop'},
 {id:'mh',n:'Garden of Flowers',i:'w-mehndi',p:'#143a24',b:'#7a1d4f',g:'#ffd277',a:'#ff8fb0',l:'#e3e4b0',m:'flower',r:'round'},
 {id:'dw',n:'Night of Lamps',i:'w-dw',p:'#17194d',b:'#5a1846',g:'#ffcf6a',a:'#ff9a4d',l:'#f8d5a8',m:'diya',r:'scallop'},
 {id:'bp',n:'Lake at Dusk',i:'w-bp',p:'#12304a',b:'#1c4763',g:'#f7d391',a:'#f5a67a',l:'#f9d6b5',m:'deco',r:'gothic'}];
/* ======== BHASHA ======== */
const K=['name','dob','tob','pob','height','blood','rel','caste','tongue','edu','job','work','inc','rashi','nak','gotra','mang','gan','nadi','dev','deen','church','about','want','father','fjob','mother','mjob','bro','sis','native','mama','person','phone','addr'];
const T=(s,r)=>({t:s.split('|'),f:Object.fromEntries(K.map((k,i)=>[k,r.split('|')[i]]))});
/* t: title, 4 headings, sirf ... ke liye */
const LG={
mr:{n:'मराठी',d:'mr-IN',...T('विवाह परिचय पत्र|वैयक्तिक माहिती|शिक्षण व नोकरी|कौटुंबिक माहिती|संपर्क|फक्त {x} यांच्यासाठी|कुंडली|माझ्याबद्दल','नाव|जन्मतारीख|जन्मवेळ|जन्मस्थळ|उंची|रक्तगट|धर्म|जात / समाज|मातृभाषा|शिक्षण|नोकरी / व्यवसाय|कंपनी व ठिकाण|वार्षिक उत्पन्न|रास|नक्षत्र|गोत्र|मंगळ|गण|नाडी|कुलदैवत|मसलक|चर्च|थोडक्यात|अपेक्षा|वडिलांचे नाव|वडिलांचा व्यवसाय|आईचे नाव|आईचा व्यवसाय|भाऊ|बहीण|मूळ गाव|मामाचे नाव व गाव|संपर्क व्यक्ती|फोन|पत्ता')},
hi:{n:'हिंदी',d:'hi-IN',...T('विवाह परिचय पत्र|व्यक्तिगत जानकारी|शिक्षा और काम|पारिवारिक जानकारी|संपर्क|केवल {x} के लिए|कुंडली|मेरे बारे में','नाम|जन्म तिथि|जन्म समय|जन्म स्थान|कद|रक्त समूह|धर्म|जाति / समाज|मातृभाषा|शिक्षा|नौकरी / व्यवसाय|कंपनी और जगह|वार्षिक आय|राशि|नक्षत्र|गोत्र|मांगलिक|गण|नाड़ी|कुलदेवता|मसलक|चर्च|संक्षेप में|कैसा साथी चाहिए|पिता का नाम|पिता का काम|माता का नाम|माता का काम|भाई|बहन|मूल निवास|मामा / ननिहाल|संपर्क व्यक्ति|फ़ोन|पता')},
en:{n:'English',d:'en-IN',...T('Marriage Biodata|Personal Details|Education & Work|Family Details|Contact|Shared with {x} only|Horoscope|About','Name|Date of Birth|Time of Birth|Place of Birth|Height|Blood Group|Religion|Caste / Community|Mother Tongue|Education|Occupation|Company & City|Annual Income|Rashi|Nakshatra|Gotra|Manglik|Gan|Nadi|Kuldevta|Maslak|Church|About Me|Looking For|Father|Father\'s Work|Mother|Mother\'s Work|Brothers|Sisters|Native Place|Maternal Family|Contact Person|Phone|Address')},
gu:{n:'ગુજરાતી',d:'gu-IN',...T('લગ્ન પરિચય પત્ર|વ્યક્તિગત માહિતી|અભ્યાસ અને કામ|પારિવારિક માહિતી|સંપર્ક|ફક્ત {x} માટે|કુંડળી|મારા વિશે','નામ|જન્મ તારીખ|જન્મ સમય|જન્મ સ્થળ|ઊંચાઈ|બ્લડ ગ્રુપ|ધર્મ|જ્ઞાતિ / સમાજ|માતૃભાષા|અભ્યાસ|નોકરી / વ્યવસાય|કંપની અને સ્થળ|વાર્ષિક આવક|રાશિ|નક્ષત્ર|ગોત્ર|માંગલિક|ગણ|નાડી|કુળદેવી|મસલક|ચર્ચ|ટૂંકમાં|અપેક્ષા|પિતાનું નામ|પિતાનો વ્યવસાય|માતાનું નામ|માતાનો વ્યવસાય|ભાઈ|બહેન|મૂળ વતન|મોસાળ|સંપર્ક વ્યક્તિ|ફોન|સરનામું')},
pa:{n:'ਪੰਜਾਬੀ',d:'pa-IN',...T('ਵਿਆਹ ਲਈ ਬਾਇਓਡਾਟਾ|ਨਿੱਜੀ ਜਾਣਕਾਰੀ|ਪੜ੍ਹਾਈ ਅਤੇ ਕੰਮ|ਪਰਿਵਾਰਕ ਜਾਣਕਾਰੀ|ਸੰਪਰਕ|ਸਿਰਫ਼ {x} ਲਈ|ਕੁੰਡਲੀ|ਮੇਰੇ ਬਾਰੇ','ਨਾਮ|ਜਨਮ ਮਿਤੀ|ਜਨਮ ਸਮਾਂ|ਜਨਮ ਸਥਾਨ|ਕੱਦ|ਬਲੱਡ ਗਰੁੱਪ|ਧਰਮ|ਬਰਾਦਰੀ|ਮਾਂ ਬੋਲੀ|ਪੜ੍ਹਾਈ|ਨੌਕਰੀ / ਕਾਰੋਬਾਰ|ਕੰਪਨੀ ਅਤੇ ਸ਼ਹਿਰ|ਸਾਲਾਨਾ ਆਮਦਨ|ਰਾਸ਼ੀ|ਨਛੱਤਰ|ਗੋਤ|ਮੰਗਲੀਕ|ਗਣ|ਨਾੜੀ|ਕੁਲ ਦੇਵਤਾ|ਮਸਲਕ|ਚਰਚ|ਸੰਖੇਪ ਵਿੱਚ|ਕਿਹੋ ਜਿਹਾ ਸਾਥੀ|ਪਿਤਾ ਦਾ ਨਾਮ|ਪਿਤਾ ਦਾ ਕੰਮ|ਮਾਤਾ ਦਾ ਨਾਮ|ਮਾਤਾ ਦਾ ਕੰਮ|ਭਰਾ|ਭੈਣ|ਜੱਦੀ ਪਿੰਡ|ਨਾਨਕੇ|ਸੰਪਰਕ ਵਿਅਕਤੀ|ਫ਼ੋਨ|ਪਤਾ')},
bn:{n:'বাংলা',d:'bn-IN',...T('বিবাহের বায়োডাটা|ব্যক্তিগত তথ্য|শিক্ষা ও পেশা|পারিবারিক তথ্য|যোগাযোগ|শুধুমাত্র {x}-এর জন্য|কোষ্ঠী|আমার সম্পর্কে','নাম|জন্ম তারিখ|জন্ম সময়|জন্মস্থান|উচ্চতা|রক্তের গ্রুপ|ধর্ম|জাতি / সম্প্রদায়|মাতৃভাষা|শিক্ষা|পেশা|সংস্থা ও শহর|বার্ষিক আয়|রাশি|নক্ষত্র|গোত্র|মাঙ্গলিক|গণ|নাড়ী|কুলদেবতা|মসলক|গির্জা|সংক্ষেপে|প্রত্যাশা|পিতার নাম|পিতার পেশা|মাতার নাম|মাতার পেশা|ভাই|বোন|আদি বাড়ি|মামার বাড়ি|যোগাযোগের ব্যক্তি|ফোন|ঠিকানা')},
ta:{n:'தமிழ்',d:'ta-IN',...T('திருமண விவரக் குறிப்பு|தனிப்பட்ட விவரங்கள்|கல்வி மற்றும் பணி|குடும்ப விவரங்கள்|தொடர்பு|{x} அவர்களுக்கு மட்டும்|ஜாதகம்|என்னைப் பற்றி','பெயர்|பிறந்த தேதி|பிறந்த நேரம்|பிறந்த இடம்|உயரம்|இரத்த வகை|மதம்|சமூகம்|தாய்மொழி|கல்வி|தொழில்|நிறுவனம், ஊர்|ஆண்டு வருமானம்|ராசி|நட்சத்திரம்|கோத்திரம்|செவ்வாய் தோஷம்|கணம்|நாடி|குலதெய்வம்|மஸ்லக்|தேவாலயம்|சுருக்கமாக|எதிர்பார்ப்பு|தந்தை பெயர்|தந்தை தொழில்|தாய் பெயர்|தாய் தொழில்|சகோதரர்|சகோதரி|சொந்த ஊர்|தாய்மாமன்|தொடர்பு நபர்|தொலைபேசி|முகவரி')},
ur:{n:'اردو',d:'ur-IN',rtl:1,...T('تعارف برائے نکاح|ذاتی معلومات|تعلیم اور ملازمت|خاندانی معلومات|رابطہ|صرف {x} کے لیے|زائچہ|میرے بارے میں','نام|تاریخ پیدائش|وقت پیدائش|جائے پیدائش|قد|بلڈ گروپ|مذہب|برادری|مادری زبان|تعلیم|ملازمت / کاروبار|کمپنی اور شہر|سالانہ آمدنی|راشی|نکشتر|گوتر|مانگلک|گن|ناڑی|کل دیوتا|مسلک|چرچ|مختصر تعارف|کیسا رشتہ چاہیے|والد کا نام|والد کا کام|والدہ کا نام|والدہ کا کام|بھائی|بہن|آبائی وطن|ننھیال|رابطہ کے لیے|فون|پتہ')}};
/* ======== SAMAJ: upar ki line, bhasha, design, kundali ke khane ======== */
const HK=['tob','pob','rashi','nak','gotra','mang'],CM=[
 ['mr','Marathi','॥ श्री गणेशाय नमः ॥','mr','fmr',[...HK,'gan','nadi','dev']],['hi','Hindu','॥ श्री गणेशाय नमः ॥','hi','fmo',HK],['mu','Muslim','بسم الله الرحمن الرحيم','en','fmu',['pob','deen']],['pb','Sikh','ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ','pa','fpb',['tob','pob','gotra']],['cr','Christian','With the blessings of God','en','fcr',['pob','church']],['bd','Buddhist','॥ नमो बुद्धाय ॥','mr','fbd',['tob','pob']],['jn','Jain','॥ श्री महावीराय नमः ॥','hi','fjn',HK],['gj','Gujarati','॥ શ્રી ગણેશાય નમઃ ॥','gu','gj',HK],['rj','Rajasthani','॥ श्री गणेशाय नमः ॥','hi','frj',[...HK,'dev']],['bn','Bengali','শ্রী শ্রী প্রজাপতয়ে নমঃ','bn','fbn',[...HK,'gan']],['tm','Tamil','ஸ்ரீ விநாயகர் துணை','ta','ftm',HK],['ot','Something else','','en','bp',['tob','pob']]].map(([id,n,b,l,d,k])=>({id,n,b,l,d,k}));
/* form: [heading, khane]. khana: [key, form ka naam, placeholder, 1 = poori chaudai] */
const FM=[['Name and introduction',0,[['name','Full name','',1],['dob','Date of birth'],['tob','Time of birth'],['pob','City of birth'],['height','Height','5 ft 4 in'],['blood','Blood group','B+'],['rel','Religion'],['caste','Caste / community (optional)'],['tongue','Mother tongue'],['deen','Maslak (optional)'],['church','Church (optional)']]],
 ['Horoscope',5,[['rashi','Rashi'],['nak','Nakshatra'],['gotra','Gotra'],['mang','Manglik'],['gan','Gan'],['nadi','Nadi'],['dev','Family deity']]],
 ['Education and work',1,[['edu','Education','B.Com, MBA',1],['job','Job / business'],['work','Company and city'],['inc','Yearly income (optional)']]],
 ['Family',2,[['father','Father’s name'],['fjob','Father’s work'],['mother','Mother’s name'],['mjob','Mother’s work'],['bro','Brothers','1, married'],['sis','Sisters'],['native','Native place'],['mama','Maternal family']]],
 ['About yourself',6,[['about','Two lines about yourself (optional)','',2],['want','What kind of partner (optional)','',2]]],
 ['Contact',3,[['person','Contact person'],['phone','Phone number'],['addr','Address','',1]]]];
const HD=[1,2,3,4,0,6,7],GR=FM.map(([h,t,r])=>[t,r.map(x=>x[0])]);
/* namoona: jab tak kuch bhara nahi, tab tak dikhta hai */
const SM={
mr:['सायली विजय पाटील','आदित्य विजय पाटील','पुणे|५ फूट ४ इंच|B+|हिंदू|मराठा|मराठी|एम.कॉम., पुणे विद्यापीठ|अकाउंटंट|खासगी कंपनी, पुणे|वृषभ|रोहिणी|कश्यप|नाही|विजय शंकर पाटील|शिक्षक|सुनीता विजय पाटील|गृहिणी|एक, अविवाहित|सातारा|विजय पाटील (वडील)|कोथरूड, पुणे'],
hi:['अनन्या राजेश शर्मा','रोहन राजेश शर्मा','इंदौर|5 फ़ुट 4 इंच|B+|हिंदू|ब्राह्मण|हिंदी|एम.कॉम., इंदौर|अकाउंटेंट|निजी कंपनी, इंदौर|वृषभ|रोहिणी|कश्यप|नहीं|राजेश शर्मा|शिक्षक|सुनीता शर्मा|गृहिणी|एक, अविवाहित|उज्जैन|राजेश शर्मा (पिता)|विजय नगर, इंदौर'],
en:['Ananya Sharma','Rohan Sharma','Mumbai|5 ft 4 in|B+|||English, Hindi|M.Com, Mumbai University|Accountant|Private company, Mumbai|Vrishabh|Rohini|Kashyap|No|Rajesh Sharma|Teacher|Sunita Sharma|Homemaker|One, unmarried|Nashik|Rajesh Sharma (Father)|Andheri, Mumbai'],
gu:['અનન્યા રાજેશ પટેલ','રોહન રાજેશ પટેલ','અમદાવાદ|5 ફૂટ 4 ઇંચ|B+|હિંદુ|પટેલ|ગુજરાતી|એમ.કોમ., અમદાવાદ|એકાઉન્ટન્ટ|ખાનગી કંપની, અમદાવાદ|વૃષભ|રોહિણી|કશ્યપ|ના|રાજેશ પટેલ|શિક્ષક|સુનીતા પટેલ|ગૃહિણી|એક, અપરિણીત|સુરત|રાજેશ પટેલ (પિતા)|નવરંગપુરા, અમદાવાદ'],
pa:['ਸਿਮਰਨ ਕੌਰ','ਅਮਨਦੀਪ ਸਿੰਘ','ਲੁਧਿਆਣਾ|5 ਫੁੱਟ 4 ਇੰਚ|B+|ਸਿੱਖ||ਪੰਜਾਬੀ|ਐਮ.ਕਾਮ., ਲੁਧਿਆਣਾ|ਅਕਾਊਂਟੈਂਟ|ਪ੍ਰਾਈਵੇਟ ਕੰਪਨੀ, ਲੁਧਿਆਣਾ||||| ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ|ਅਧਿਆਪਕ|ਹਰਜੀਤ ਕੌਰ|ਘਰੇਲੂ|ਇੱਕ, ਅਣਵਿਆਹਿਆ|ਮੋਗਾ|ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ (ਪਿਤਾ)|ਮਾਡਲ ਟਾਊਨ, ਲੁਧਿਆਣਾ'],
bn:['অনন্যা সেন','অনির্বাণ সেন','কলকাতা|৫ ফুট ৪ ইঞ্চি|B+|হিন্দু||বাংলা|এম.কম., কলকাতা বিশ্ববিদ্যালয়|হিসাবরক্ষক|বেসরকারি সংস্থা, কলকাতা|বৃষ|রোহিণী|কাশ্যপ|না|রাজেশ সেন|শিক্ষক|সুনীতা সেন|গৃহিণী|এক, অবিবাহিত|বর্ধমান|রাজেশ সেন (পিতা)|গড়িয়াহাট, কলকাতা'],
ta:['அனன்யா ராஜன்','கார்த்திக் ராஜன்','சென்னை|5 அடி 4 அங்குலம்|B+|இந்து||தமிழ்|எம்.காம்., சென்னை|கணக்காளர்|தனியார் நிறுவனம், சென்னை|ரிஷபம்|ரோகிணி|காசியபர்|இல்லை|ராஜன்|ஆசிரியர்|சுனிதா ராஜன்|இல்லத்தரசி|ஒருவர், திருமணமாகாதவர்|மதுரை|ராஜன் (தந்தை)|அண்ணா நகர், சென்னை'],
ur:['زویا خان','ایان خان','ممبئی|5 فٹ 4 انچ|B+|اسلام||اردو|ایم کام، ممبئی|اکاؤنٹنٹ|نجی کمپنی، ممبئی|||||سلیم خان|استاد|نسرین خان|گھریلو خاتون|ایک، غیر شادی شدہ|اورنگ آباد|سلیم خان (والد)|اندھیری، ممبئی']};
const SK=['pob','height','blood','rel','caste','tongue','edu','job','work','rashi','nak','gotra','mang','father','fjob','mother','mjob','bro','native','person','addr'];
const S={sex:'b',com:'mr',lang:'mr',ds:'fmr',tone:'d',v:{},x:[],to:'',hide:false,top:CM[0].b},P={z:1,x:.5,y:.25};let photo=null,page=0,LINKS=[];
const DD=()=>DS.find(d=>d.id==S.ds),CC=()=>CM.find(c=>c.id==S.com),sees=k=>![...HK,'gan','nadi','dev','deen','church'].includes(k)||CC().k.includes(k);
const blank=()=>!Object.values(S.v).some(x=>String(x).trim())&&!S.x.some(r=>r.v.trim())&&!photo;
function sample(){const s=SM[S.lang],o=Object.fromEntries(SK.map((k,i)=>[k,(s[2].split('|')[i]||'').trim()]));o.name=s[S.sex=='b'?0:1];o.dob='1999-08-15';o.tob='10:30';o.phone='98765 43210';
 if(S.lang=='en'){const q={mu:['Zoya Khan','Ayaan Khan','Islam','Salim Khan','Nasreen Khan'],cr:["Maria D'Souza","Kevin D'Souza",'Christian',"Joseph D'Souza","Agnes D'Souza"]}[S.com];if(q){o.name=q[S.sex=='b'?0:1];o.rel=q[2];o.father=q[3];o.mother=q[4];o.person=q[3]+' (Father)'}}
 if(S.com=='bd'){o.rel=S.lang=='en'?'Buddhist':['mr','hi'].includes(S.lang)?'बौद्ध':'';o.caste='';o.name=S.lang=='mr'?(S.sex=='b'?'सायली विजय कांबळे':'आदित्य विजय कांबळे'):o.name;if(S.lang=='mr'){o.father='विजय शंकर कांबळे';o.mother='सुनीता विजय कांबळे';o.person='विजय कांबळे (वडील)'}}
 if(S.com=='jn'){o.rel=S.lang=='en'?'Jain':'जैन';o.caste='';if(S.lang=='hi'){o.name=S.sex=='b'?'अनन्या राजेश जैन':'रोहन राजेश जैन';o.father='राजेश जैन';o.mother='सुनीता जैन';o.person='राजेश जैन (पिता)'}}
 return o}
/* ---------- tareekh aur samay */
const fD=d=>{if(!d)return'';const[y,m,q]=d.split('-').map(Number);const PM=S.lang=='pa'&&'ਜਨਵਰੀ,ਫ਼ਰਵਰੀ,ਮਾਰਚ,ਅਪ੍ਰੈਲ,ਮਈ,ਜੂਨ,ਜੁਲਾਈ,ਅਗਸਤ,ਸਤੰਬਰ,ਅਕਤੂਬਰ,ਨਵੰਬਰ,ਦਸੰਬਰ'.split(',');if(PM)return`${q} ${PM[m-1]} ${y}`;try{return new Intl.DateTimeFormat(LG[S.lang].d,{day:'numeric',month:'long',year:'numeric',calendar:'gregory',...(S.lang=='ur'?{numberingSystem:'latn'}:{})}).format(new Date(y,m-1,q))}catch(_){return`${q}/${m}/${y}`}};
const fT=t=>{if(!t)return'';const[h,m]=t.split(':').map(Number),h2=h%12||12,mm=String(m).padStart(2,'0'),p={mr:['सकाळी','दुपारी','सायंकाळी','रात्री','वाजता'],hi:['सुबह','दोपहर','शाम','रात','बजे']}[S.lang];if(!p)return`${h2}:${mm} ${h<12?'AM':'PM'}`;
 const s=`${p[h<4?3:h<12?0:h<16?1:h<20?2:3]} ${h2}${m?':'+mm:''} ${p[4]}`;return S.lang=='mr'?s.replace(/\d/g,x=>'०१२३४५६७८९'[x]):s};
const mask=p=>{const n=(p.match(/\d/g)||[]).length;let i=0;return p.replace(/\d/g,c=>(++i,i>2&&i<=n-2?'•':c))};
/* ---------- chitrakaari */
const IMG={},load=u=>IMG[u]??=new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>{delete IMG[u];j(new Error(u))};i.src=u});
const BF='Mukta,"Mukta Vaani","Mukta Mahee","Mukta Malar","Hind Siliguri",Amiri,sans-serif',HF='"El Messiri","Vesper Libre","Mukta Vaani","Mukta Mahee","Mukta Malar","Hind Siliguri",Amiri,serif';
const mix=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dot=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()},ply=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()},pet=(g,l,w)=>{g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(w,-l*.55,0,-l);g.quadraticCurveTo(-w,-l*.55,0,0)};
const ring=(g,n,f,o=0)=>{for(let i=0;i<n;i++){g.save();g.rotate(o+i*2*Math.PI/n);f(i);g.restore()}};
/* har motif 1 x 1 ke khane mein, beech (0,0) */
const MO={
 kamal(g,a,b){g.fillStyle=a;for(const r of[-1.15,1.15,-.6,.6,0]){g.save();g.translate(0,.26);g.rotate(r);pet(g,r?.52:.62,.2);g.fill();g.restore()}g.fillStyle=b;g.save();g.translate(0,.26);pet(g,.36,.12);g.fill();g.restore();g.fillRect(-.3,.32,.6,.06)},
 paisley(g,a,b){const p=()=>{g.beginPath();g.moveTo(.16,-.42);g.bezierCurveTo(.02,-.2,-.34,-.12,-.3,.16);g.bezierCurveTo(-.26,.46,.24,.46,.28,.12);g.bezierCurveTo(.3,-.06,.06,-.14,.16,-.42)};g.fillStyle=a;p();g.fill();g.save();g.translate(0,.06);g.scale(.52,.52);g.fillStyle=b;p();g.fill();g.restore()},
 star(g,a,b){g.fillStyle=a;for(const r of[0,Math.PI/4]){g.save();g.rotate(r);g.fillRect(-.29,-.29,.58,.58);g.restore()}g.fillStyle=b;ring(g,8,()=>{pet(g,.22,.09);g.fill()})},
 phul(g,a,b){g.fillStyle=a;ply(g,[[0,-.46],[.46,0],[0,.46],[-.46,0]]);g.fill();g.fillStyle=b;for(const[x,y]of[[0,-.2],[.2,0],[0,.2],[-.2,0]]){ply(g,[[x,y-.13],[x+.13,y],[x,y+.13],[x-.13,y]]);g.fill()}},
 bandh(g,a,b){g.fillStyle=a;ring(g,10,()=>dot(g,0,-.38,.065));g.fillStyle=b;ring(g,6,()=>dot(g,0,-.2,.06));g.fillStyle=a;dot(g,0,0,.08)},
 mor(g,a,b,c){g.fillStyle=a;g.save();g.translate(0,.44);pet(g,.92,.52);g.fill();g.restore();g.fillStyle=b;dot(g,0,-.04,.2);g.fillStyle=c;dot(g,0,-.01,.12);g.fillStyle=a;dot(g,0,.01,.06)},
 alpona(g,a,b){g.strokeStyle=a;g.lineWidth=.07;g.lineCap='round';ring(g,4,()=>{g.beginPath();g.arc(.0,-.27,.14,Math.PI*.6,Math.PI*2.1);g.stroke()});g.fillStyle=b;ring(g,4,()=>{pet(g,.3,.11);g.fill()},Math.PI/4)},
 kovil(g,a,b){g.fillStyle=a;ply(g,[[-.46,.42],[-.34,.42],[-.34,.2],[-.22,.2],[-.22,-.02],[-.1,-.02],[0,-.46],[.1,-.02],[.22,-.02],[.22,.2],[.34,.2],[.34,.42],[.46,.42]]);g.fill();g.fillStyle=b;dot(g,0,.2,.1)},
 leaf(g,a,b){g.fillStyle=a;for(const r of[-.95,.95,Math.PI-.95,Math.PI+.95]){g.save();g.rotate(r);pet(g,.46,.19);g.fill();g.restore()}g.fillStyle=b;dot(g,0,-.3,.06);dot(g,0,.3,.06);dot(g,0,0,.09)},
 lotus(g,a,b){g.fillStyle=b;ring(g,8,()=>{pet(g,.45,.17);g.fill()},Math.PI/8);g.fillStyle=a;ring(g,8,()=>{pet(g,.33,.13);g.fill()});dot(g,0,0,.08)},
 gamosa(g,a,b){g.fillStyle=a;for(let i=-3;i<=3;i++){const w=.125*(4-Math.abs(i));g.fillRect(-w,i*.125-.0625,w*2,.126)}g.fillStyle=b;g.fillRect(-.19,-.0625,.38,.125);g.fillRect(-.0625,-.19,.125,.38)},
 chinar(g,a,b){g.fillStyle=a;g.save();g.translate(0,.14);for(const[r,l]of[[0,.58],[.75,.5],[-.75,.5],[1.55,.4],[-1.55,.4]]){g.save();g.rotate(r);ply(g,[[0,0],[.12,-l*.45],[.17,-l*.62],[.07,-l*.7],[0,-l],[-.07,-l*.7],[-.17,-l*.62],[-.12,-l*.45]]);g.fill();g.restore()}g.fillStyle=b;g.fillRect(-.025,-.3,.05,.6);g.restore()},
 jaal(g,a,b){g.strokeStyle=a;g.lineWidth=.06;for(const[x,y]of[[-.2,0],[.2,0],[0,-.2],[0,.2]]){g.beginPath();g.arc(x,y,.24,0,7);g.stroke()}g.fillStyle=b;dot(g,0,0,.09)},
 flower(g,a,b){g.fillStyle=b;ring(g,5,()=>{dot(g,0,-.26,.17)});g.fillStyle=a;ring(g,5,()=>{pet(g,.27,.09);g.fill()});dot(g,0,0,.1)},
 diya(g,a,b){g.fillStyle=a;g.beginPath();g.moveTo(-.42,.06);g.quadraticCurveTo(0,.16,.42,.06);g.quadraticCurveTo(.26,.42,0,.42);g.quadraticCurveTo(-.26,.42,-.42,.06);g.fill();g.fillStyle=b;g.save();g.translate(0,.07);pet(g,.5,.21);g.fill();g.restore()},
 deco(g,a,b){g.strokeStyle=a;g.lineWidth=.05;for(const r of[.16,.3,.44]){g.beginPath();g.arc(0,.3,r,Math.PI,0);g.stroke()}g.fillStyle=b;dot(g,0,.24,.07)}};
const mo=(g,D,x,y,s,a,b,c,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);MO[D.m](g,a,b,c||D.p);g.restore()};
/* photo ka jharokha: beech x, upar y */
function arch(g,k,cx,y,w,h){const l=cx-w/2,r=cx+w/2,b=y+h;g.beginPath();g.moveTo(l,b);
 if(k=='round'){g.lineTo(l,y+w/2);g.arc(cx,y+w/2,w/2,Math.PI,0);g.lineTo(r,b)}
 else if(k=='gothic'){const m=y+h*.4;g.lineTo(l,m);g.quadraticCurveTo(l+w*.04,y+h*.12,cx,y);g.quadraticCurveTo(r-w*.04,y+h*.12,r,m);g.lineTo(r,b)}
 else if(k=='mehrab'){const m=y+h*.36;g.lineTo(l,m);g.bezierCurveTo(l,y+h*.12,cx-w*.16,y+h*.13,cx,y);g.bezierCurveTo(cx+w*.16,y+h*.13,r,y+h*.12,r,m);g.lineTo(r,b)}
 else if(k=='temple'){const q=[[0,.3],[.1,.3],[.1,.18],[.22,.18],[.22,.08],[.36,.08],[.36,0]];q.forEach(([a,c])=>g.lineTo(l+w*a,y+h*c));q.reverse().forEach(([a,c])=>g.lineTo(r-w*a,y+h*c));g.lineTo(r,b)}
 else{const p=[[0,.36],[.06,.22],[.18,.11],[.33,.055],[.5,-.02],[.67,.055],[.82,.11],[.94,.22],[1,.36]];g.lineTo(l,y+h*.36);for(let i=1;i<p.length;i++){const[a,c]=p[i-1],[d,e]=p[i],mx=(a+d)/2,my=(c+e)/2,nx=mx-.5,ny=my-.5,L=Math.hypot(nx,ny);g.quadraticCurveTo(l+w*(mx+nx/L*.085),y+h*(my+ny/L*.075),l+w*d,y+h*e)}g.lineTo(r,b)}
 g.closePath()}
function wrap(g,s,w){const o=[];for(const par of String(s).split('\n')){let l='';for(const x of par.split(/\s+/)){const t=l?l+' '+x:x;if(l&&g.measureText(t).width>w){o.push(l);l=x}else l=t}o.push(l)}return o}
const fit=(g,s,w,z,f)=>{for(;z>18;z-=2){g.font=f.replace('$',z);if(g.measureText(s).width<=w)break}return z};
const col=D=>S.tone=='d'||D.full?{p:D.p,h:D.g,n:'#fff6e2',l:mix(D.g,'#ffffff',.18),t:'#fffaf0',k:D.g}:{p:D.l,h:D.b,n:D.p,l:mix(D.p,D.l,.12),t:'#22110d',k:D.p};
/* panna: painting, rang, motif, border */
function base(g,D,im,C,first){if(D.full){g.drawImage(im,0,0,W,H);return}g.fillStyle=C.p;g.fillRect(0,0,W,H);const ih=W*9/16,al=c=>C.p+c;
 g.globalAlpha=S.tone=='d'?.5:.42;g.drawImage(im,0,im.height*.45,im.width,im.height*.55,0,H-ih*.55,W,ih*.55);g.globalAlpha=1;let q=g.createLinearGradient(0,H-ih*.56,0,H);q.addColorStop(0,al('ff'));q.addColorStop(1,al('8c'));g.fillStyle=q;g.fillRect(0,H-ih*.56,W,ih*.56);
 if(first){g.drawImage(im,0,0,W,ih);q=g.createLinearGradient(0,0,0,ih+2);q.addColorStop(0,al('e6'));q.addColorStop(.2,al('a0'));q.addColorStop(.36,al('30'));q.addColorStop(.58,al('60'));q.addColorStop(.78,al('f0'));q.addColorStop(1,al('ff'));g.fillStyle=q;g.fillRect(0,0,W,ih+2)}
 g.save();g.globalAlpha=S.tone=='d'?.07:.055;for(let y=first?620:130,r=0;y<H-60;y+=92,r++)for(let x=120+(r%2)*46;x<W-90;x+=92)mo(g,D,x,y,44,C.k,C.k,C.p);g.restore()}
function frame(g,D){if(D.full)return;const w=58,t=W-w*2;g.fillStyle=D.b;g.beginPath();g.rect(0,0,W,H);g.rect(w,w,W-2*w,H-2*w);g.fill('evenodd');
 const nx=Math.round((W-2*w)/50),ny=Math.round((H-2*w)/50),sx=(W-2*w)/nx,sy=(H-2*w)/ny;
 for(let i=0;i<nx;i++){const x=w+sx*(i+.5);mo(g,D,x,w/2+1,38,D.g,D.a);mo(g,D,x,H-w/2-1,38,D.g,D.a,0,Math.PI)}for(let i=0;i<ny;i++){const y=w+sy*(i+.5);mo(g,D,w/2+1,y,38,D.g,D.a,0,-Math.PI/2);mo(g,D,W-w/2-1,y,38,D.g,D.a,0,Math.PI/2)}
 for(const[x,y]of[[0,0],[W-w,0],[0,H-w],[W-w,H-w]]){g.fillStyle=D.g;g.fillRect(x,y,w,w);g.fillStyle=D.p;g.fillRect(x+5,y+5,w-10,w-10);mo(g,D,x+w/2,y+w/2,42,D.g,D.a)}
 g.strokeStyle=D.g;g.lineWidth=5;g.strokeRect(w,w,W-2*w,H-2*w);g.lineWidth=1.8;g.strokeRect(w+11,w+11,W-2*w-22,H-2*w-22);g.lineWidth=3;g.strokeRect(2,2,W-4,H-4)}
function heads(g,D,C,t,y,q){const z=fit(g,t,560,34*q,`700 $px ${HF}`),w=g.measureText(t).width/2+34;g.textAlign='center';g.fillStyle=C.h;g.fillText(t,W/2,y);
 for(const s of[-1,1]){mo(g,D,W/2+s*(w+8),y-2,30*q,C.h,S.tone=='d'?D.a:D.b);const L=g.createLinearGradient(W/2+s*(w+34),0,W/2+s*(D.full?420:470),0);L.addColorStop(0,C.h);L.addColorStop(1,C.h+'00');g.strokeStyle=L;g.lineWidth=2.5;g.beginPath();g.moveTo(W/2+s*(w+34),y-2);g.lineTo(W/2+s*(D.full?420:470),y-2);g.stroke()}return z}
function rows(v){const L=LG[S.lang],o=[];GR.forEach(([t,ks],i)=>{const r=ks.filter(k=>k!='name'&&sees(k)).map(k=>{let x=String(v[k]??'').trim();if(!x)return;if(k=='dob')x=fD(x);if(k=='tob')x=fT(x);let u;if(k=='phone'){const n=x.replace(/\D/g,'');if(S.hide)x=mask(x);else if(n.length>=10)u='https://wa.me/'+(n.length==10?'91'+n:n)}if(L.rtl&&!/[\u0600-\u06ff]/.test(x))x='\u2066'+x+'\u2069';return[L.f[k],x,u]}).filter(Boolean);S.x.filter(q=>q.s==i&&q.v.trim()).forEach(q=>r.push([q.k.trim(),q.v.trim()]));if(r.length)o.push([L.t[t+(t<4?1:1)],r])});return o}
/* naye dhaanche: D.L = 'patti' (do hisse), 'rekha' (zindagi ki rekha), 'patrika' (magazine) */
function nayi(k,D,v,L,C,im,R,ph,one){const F=L.rtl,nm=String(v.name||'').trim(),to=S.to.trim(),foot=H-(to?150:104),K=D.L,cl2=x=>Math.max(0,Math.min(1,x));
 const con=R.findIndex(([,r])=>r.some(x=>x[2])),side=K=='patti'?R.filter((_,i)=>i==con):[],main=K=='patti'?R.filter((_,i)=>i!=con):R;
 /* har dhaanche ka khaana: [x, chaudai, shuru, agle panne par shuru] */
 const Z={patti:[500,H?656:0,232,150],rekha:[262,862,ph?500:330,170],patrika:[92,1056,ph?860:400,170]}[K],[X,VWd,Y0,Y1]=Z,cols=K=='patrika'?2:1,gap=56,CW=cols==2?(VWd-gap)/2:VWd;
 const m=document.createElement('canvas').getContext('2d');
 const blocks=(R,q,w,stack)=>R.map(([h,r])=>{const A=r.map(([a,b,u])=>{m.font=`600 ${28*q}px ${BF}`;const lw=stack?0:Math.min(250,w*.36),n=wrap(m,b,a?w-lw-(stack?0:22):w);let z=(stack?22:26)*q;m.font=`600 ${z}px ${BF}`;const aw=m.measureText(a||'').width,lm=stack?w:lw;if(aw>lm)z*=lm/aw;return{a,n,u,z,lw,H:n.length*37*q+(stack&&a?30*q:0)+15*q}});return{h,A,H:80*q+A.reduce((x,y)=>x+y.H,0)+22*q}});
 let q=1.42,pg;const lay=()=>{const B=blocks(main,q,CW,0),P=[[]];let y=Y0,c=0;for(const b of B){if(y+b.H>foot&&(P.at(-1).length||c)){if(c<cols-1){c++;y=P.length>1?Y1:Y0}else{P.push([]);y=Y1;c=0}}P.at(-1).push({...b,y,c});y+=b.H}return P};
 pg=lay();const over=P=>P.length>1||P[0].some(b=>b.y+b.H>foot);while(over(pg)&&q>.74){q-=.02;pg=lay()}if(pg.length>1){q=1.02;pg=lay()}
 const out=[];LINKS=[];for(let i=0;i<(one?1:pg.length);i++){const c=document.createElement('canvas');c.width=W*k;c.height=H*k;const g=c.getContext('2d');g.scale(k,k);g.imageSmoothingQuality='high';g.textBaseline='middle';const lk=[];
  const mx=(x,w=0)=>F?W-x-w:x,T=(s,x,y,al='left')=>{g.direction=F?'rtl':'ltr';g.textAlign=al=='center'?'center':F?(al=='left'?'right':'left'):al;g.fillText(s,F?W-x:x,y)};
  const pic=(x,y,w,h,fy0=.22)=>{const s=Math.max(w/ph.width,h/ph.height)*(photo?P.z:1),pw=ph.width*s,p2=ph.height*s,fx=photo?P.x:.5,fy=photo?P.y:fy0;g.drawImage(ph,x-(pw-w)*fx,y-(p2-h)*fy,pw,p2)};
  const shade=(x0,y0,x1,y1,st)=>{const l=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,a])=>l.addColorStop(o,D.p+Math.round(a*255).toString(16).padStart(2,'0')));g.fillStyle=l};
  g.fillStyle=D.p;g.fillRect(0,0,W,H);if(im)g.drawImage(im,0,0,W,H);
  const row=(b,x,y,w,q,st)=>{const lh=37*q;if(b.a){g.font=`600 ${b.z}px ${BF}`;g.fillStyle=C.l;T(b.a,x,y+(st?14*q:lh*.5))}const vx=st||!b.a?x:x+b.lw+22,vy=y+(st&&b.a?30*q:0);g.font=`600 ${28*q}px ${BF}`;g.fillStyle='#fffaf0';b.n.forEach((s,j)=>T(s,vx,vy+lh*.5+j*lh));if(b.u){const tw=g.measureText(b.n[0]).width;lk.push([mx(vx,tw),y,tw,b.H,b.u])}g.strokeStyle=D.g+'2c';g.lineWidth=1.3;g.beginPath();g.moveTo(mx(x),y+b.H-6);g.lineTo(mx(x)+(F?-w:w),y+b.H-6);g.stroke()};
  if(K=='patti'){const pw=440;g.save();g.shadowColor='#000c';g.shadowBlur=40*k;g.fillStyle=D.b;g.fillRect(mx(0,pw),0,pw,H);g.restore();g.globalAlpha=.1;for(let a=0;a<9;a++)mo(g,D,mx(a%2?120:320),760+a*120,92,D.g,D.a);g.globalAlpha=1;g.fillStyle=D.g;g.fillRect(mx(pw,8),0,8,H);g.fillRect(mx(pw+14,2),0,2,H);
   let y=ph?0:150;if(ph){const h=590;g.save();g.beginPath();g.rect(mx(0,pw),0,pw,h);g.clip();pic(mx(0,pw),0,pw,h);const l=g.createLinearGradient(0,h-190,0,h);l.addColorStop(0,D.b+'00');l.addColorStop(1,D.b);g.fillStyle=l;g.fillRect(mx(0,pw),h-190,pw,190);g.restore();y=h+34}else{mo(g,D,mx(220),y+60,96,D.g,D.a);y+=220}
   const wz=nm.split(/\s+/);g.fillStyle='#fff6e2';const lines=wz.length>1?[wz.slice(0,-1).join(' '),wz.at(-1)]:[nm];const z=Math.min(...lines.map(s=>fit(g,s,380,66,`700 $px ${HF}`)));g.font=`700 ${z}px ${HF}`;lines.forEach((s,j)=>T(s,220,y+j*z*1.12,'center'));y+=lines.length*z*1.12+6;mo(g,D,mx(220),y+12,26,D.g,D.a);y+=66;
   if(!i){let q2=1.1,B;do{B=blocks(side,q2,360,1);q2-=.03}while(B.reduce((a,b)=>a+b.H,0)>foot-y&&q2>.62);q2+=.03;for(const b of B){fit(g,b.h,340,34*q2,`700 $px ${HF}`);g.fillStyle=D.g;T(b.h,40,y+30*q2);y+=70*q2;for(const r of b.A){row(r,40,y,360,q2,1);y+=r.H}}}
   if(!i){const cx=(pw+22+W)/2;if(S.top.trim()){fit(g,S.top,640,32,`700 $px ${BF}`);g.fillStyle=D.g;T(S.top,cx,82,'center')}fit(g,L.t[0],620,46,`700 $px ${HF}`);g.fillStyle='#fff6e2';T(L.t[0],cx,140,'center');g.strokeStyle=D.g;g.lineWidth=2;for(const d of[-1,1]){g.beginPath();g.moveTo(mx(cx)+d*34,188);g.lineTo(mx(cx)+d*230,188);g.stroke()}mo(g,D,mx(cx),188,20,D.g,D.a)}}
  else if(K=='rekha'){const lx=150;if(!i){if(ph){const r=158,cx=mx(272),cy=286;g.save();g.shadowColor='#000b';g.shadowBlur=36*k;g.fillStyle=D.g;g.beginPath();g.arc(cx,cy,r+9,0,7);g.fill();g.restore();g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();pic(cx-r,cy-r,r*2,r*2,.14);g.restore();g.strokeStyle=D.g+'88';g.lineWidth=2;g.beginPath();g.arc(cx,cy,r+20,0,7);g.stroke()}
    const x=ph?484:lx+112-20;if(S.top.trim()){fit(g,S.top,W-x-90,30,`700 $px ${BF}`);g.fillStyle=D.g;T(S.top,x,ph?196:120)}const z=fit(g,nm,W-x-84,76,`700 $px ${HF}`);g.fillStyle='#fff6e2';T(nm,x,ph?276:196);fit(g,L.t[0],W-x-90,32,`700 $px ${HF}`);g.fillStyle=C.l;T(L.t[0],x,(ph?276:196)+z*.5+38)}
   else{fit(g,nm,900,46,`700 $px ${HF}`);g.fillStyle='#fff6e2';T(nm,lx+112,110)}
   const l=pg[i].at(-1),y0=i?0:ph?462:250;const gr=g.createLinearGradient(0,y0,0,foot);gr.addColorStop(0,D.g);gr.addColorStop(1,D.a);g.strokeStyle=gr;g.lineWidth=5;g.beginPath();g.moveTo(mx(lx),y0);g.lineTo(mx(lx),l.y+l.H-10);g.stroke();for(const b of pg[i]){const y=b.y+34*q;g.fillStyle=D.p;g.beginPath();g.arc(mx(lx),y,36,0,7);g.fill();g.strokeStyle=D.g;g.lineWidth=4;g.stroke();mo(g,D,mx(lx),y,22,D.g,D.a);g.lineWidth=3;g.strokeStyle=D.g;g.beginPath();g.moveTo(mx(lx+38),y);g.lineTo(mx(X-20),y);g.stroke()}}
  else{if(!i){if(ph){const h=790;const w2=800,px=mx(W-w2,w2),oc=document.createElement('canvas');oc.width=w2*k;oc.height=h*k;const og=oc.getContext('2d');og.scale(k,k);og.imageSmoothingQuality='high';{const s=Math.max(w2/ph.width,h/ph.height)*(photo?P.z:1),pw=ph.width*s,p2=ph.height*s;og.drawImage(ph,-(pw-w2)*(photo?P.x:.5),-(p2-h)*(photo?P.y:.2),pw,p2)}og.globalCompositeOperation='destination-out';const era=(x0,y0,x1,y1,st)=>{const l=og.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,a])=>l.addColorStop(o,`rgba(0,0,0,${a})`));og.fillStyle=l;og.fillRect(0,0,w2,h)};era(F?w2:0,0,F?w2-340:340,0,[[0,1],[.35,.72],[1,0]]);era(0,0,0,h,[[0,.8],[.22,.05],[.55,0],[.84,.8],[1,1]]);g.drawImage(oc,px,0,w2,h);g.globalAlpha=.16;mo(g,D,mx(250),400,170,D.g,D.a);g.globalAlpha=1}
    g.fillStyle=D.g;g.fillRect(64,58,W-128,4);fit(g,L.t[0],820,52,`700 $px ${HF}`);g.fillStyle='#fff6e2';g.save();g.shadowColor=D.p;g.shadowBlur=18*k;T(L.t[0],W/2,108,'center');g.restore();g.fillStyle=D.g;g.fillRect(64,154,W-128,2);const ny=ph?704:250;g.save();g.shadowColor=D.p;g.shadowBlur=26*k;const z=fit(g,nm,1040,112,`700 $px ${HF}`);g.fillStyle='#fff6e2';T(nm,92,ny);if(S.top.trim()){fit(g,S.top,1000,32,`700 $px ${BF}`);g.fillStyle=D.g;T(S.top,94,ny+z*.5+40)}g.restore()}
   else{g.fillStyle=D.g;g.fillRect(64,58,W-128,4);fit(g,nm,900,46,`700 $px ${HF}`);g.fillStyle='#fff6e2';T(nm,W/2,108,'center')}}
  for(const b of pg[i]){const x=X+b.c*(CW+gap);let y=b.y;fit(g,b.h,CW,40*q,`700 $px ${HF}`);g.fillStyle=D.g;T(b.h,x,y+34*q);if(K=='patrika'){g.fillStyle=D.a;g.fillRect(mx(x,90),y+62*q,90,5)}y+=80*q;for(const r of b.A){row(r,x,y,CW,q);y+=r.H}}
  if(to){const t=L.t[5].replace('{x}',to);g.save();g.translate(W/2,H*.62);g.rotate(-.5);g.globalAlpha=.085;g.direction=F?'rtl':'ltr';g.textAlign='center';fit(g,t,1150,92,`700 $px ${BF}`);g.fillStyle='#fff6e2';g.fillText(t,0,0);g.restore();g.textAlign='center';fit(g,t,820,26,`700 $px ${BF}`);const w=g.measureText(t).width+56;g.fillStyle=D.g;g.beginPath();g.roundRect(W/2-w/2,H-122,w,42,21);g.fill();g.fillStyle='#2a1206';g.fillText(t,W/2,H-100)}
  g.direction='ltr';g.textAlign='center';g.font='700 18px "Alegreya Sans",sans-serif';g.fillStyle='#fff6e2b0';g.fillText('Biodata by InviteMahal'+(pg.length>1?`  ·  ${i+1} / ${pg.length}`:''),W/2,H-52);if(!TAALA.paid())TAALA.seal(g,W,H);out.push(c);LINKS.push(lk)}
 return out}
/* sab panne banao: list of canvas */
async function make(k=1,D=DD(),one){const v=blank()?sample():S.v,L=LG[S.lang],C=col(D),im=await load(D.i+'.webp'),R=rows(v);let ph=photo;if(!ph&&blank())ph=await load(`ph-${D.ph||D.id}-${S.sex}.webp`);
 const all=[S.top,L.t.join(' '),v.name,R.flat(3).join(' '),S.to].join(' ');await Promise.all([400,600,700].map(w=>document.fonts.load(`${w} 30px ${BF}`,all).catch(()=>{})).concat(document.fonts.load(`700 40px ${HF}`,all).catch(()=>{})));
 if(D.L)return nayi(k,D,v,L,C,im,R,ph,one);
 const m=document.createElement('canvas').getContext('2d'),OY=D.full?D.ty:0,X0=D.full?D.mx:122,X1=W-X0,LW=D.full?186:222,VX=X0+LW+30,VW=X1-VX,XB=W/2+22,foot=H-(S.to.trim()?150:112)-(D.full?D.bt:0);
 const lay=(q,two)=>R.flatMap(([h,r])=>{const A=r.map(([a,b,u])=>{m.font=`600 ${28*q}px ${BF}`;const n=wrap(m,b,a?VW:X1-X0),vw=m.measureText(n[0]).width;let z=27*q;m.font=`600 ${z}px ${BF}`;const w=m.measureText(a).width;if(w>LW)z*=LW/w;return{a,n,u,z,ok:two&&a&&n.length==1&&vw<(D.full?X1-XB-LW-34:228),H:n.length*36*q+9*q}}),o=[{h,H:74*q}];
  for(let i=0;i<A.length;i++){if(A[i].ok&&A[i+1]?.ok)A[i].b=A[++i],o.push(A[i-1]);else o.push(A[i])}return o});
 const hy=(ph?646:430)+OY,cut=(q,two)=>{const pg=[[]];let y=hy;lay(q,two).forEach((b,i,A)=>{if(y+b.H+(b.h?A[i+1].H:0)>foot&&pg.at(-1).length){pg.push([]);y=250+OY}pg.at(-1).push(b);y+=b.H});pg.end=y;return pg};
 let q=R.flat(3).length<34?1.36:1.16,pg=cut(q);while(pg.length>1&&q>.97){q-=.02;pg=cut(q)}if(pg.length>1){q=1.16;pg=cut(q,1);while(pg.length>1&&q>(D.full?.75:.83)){q-=.02;pg=cut(q,1)}}if(pg.length>1){q=1.04;pg=cut(q)}
 const out=[];LINKS=[];for(let i=0;i<(one?1:pg.length);i++){const c=document.createElement('canvas');c.width=W*k;c.height=H*k;const g=c.getContext('2d');g.scale(k,k);g.imageSmoothingQuality='high';g.direction='ltr';base(g,D,im,C,!i);frame(g,D);g.textBaseline='middle';g.textAlign='center';const lk=[];
  if(D.full){const pad=(x,y,w,h,b,a)=>{g.save();g.shadowColor=D.p;g.shadowBlur=b*k;g.globalAlpha=a;g.fillStyle=D.p;g.beginPath();g.roundRect(x,y,w,h,26);g.fill();g.restore()};pad(X0-8,(i?190:hy-6),X1-X0+16,foot+62-(i?190:hy-6),34,.86);pad(W/2-290,68+OY,580,108,30,.72)}
  const sh=on=>{g.shadowColor=on?(S.tone=='d'?D.p:D.l):'#0000';g.shadowBlur=on?16:0};let y;
  if(!i){sh(1);const tz=fit(g,L.t[0],480,34,`700 $px ${HF}`);if(S.top.trim()){fit(g,S.top,800,34,`700 $px ${BF}`);g.fillStyle=C.h;g.fillText(S.top,W/2,102+OY)}g.font=`700 ${tz}px ${HF}`;g.fillStyle=C.n;g.fillText(L.t[0],W/2,(S.top.trim()?148:126)+OY);sh(0);
   if(ph){const ah=352,aw=290,ay=200+OY,s=Math.max(aw/ph.width,ah/ph.height)*(photo?P.z:1),pw=ph.width*s,p2=ph.height*s,fx=photo?P.x:.5,fy=photo?P.y:.3;g.save();g.shadowColor='#000a';g.shadowBlur=30*k;g.shadowOffsetY=10*k;g.fillStyle=D.b;arch(g,D.r,W/2,ay-13,aw+26,ah+26);g.fill();g.restore();g.strokeStyle=D.g;g.lineWidth=6;arch(g,D.r,W/2,ay-13,aw+26,ah+26);g.stroke();g.save();arch(g,D.r,W/2,ay,aw,ah);g.clip();g.drawImage(ph,W/2-aw/2-(pw-aw)*fx,ay-(p2-ah)*fy,pw,p2);g.restore();g.lineWidth=2.5;arch(g,D.r,W/2,ay,aw,ah);g.stroke()}
   else{for(const s of[-1,0,1])mo(g,D,W/2+s*84,232+OY,s?52:74,D.g,D.a)}
   const nm=String(v.name||'').trim();sh(1);fit(g,nm,D.full?820:960,66,`700 $px ${HF}`);g.fillStyle=C.n;g.fillText(nm,W/2,(ph?614:336)+OY);sh(0);y=hy+Math.max(0,(foot-(pg.length>1?pg[0].reduce((a,b)=>a+b.H,hy):pg.end))*.3)}
  else{const nm=String(v.name||'').trim();fit(g,nm,900,46,`700 $px ${HF}`);g.fillStyle=C.n;g.fillText(nm,W/2,150+OY);mo(g,D,W/2,204+OY,34,D.g,D.a);y=250+OY}
  for(const b of pg[i]){if(b.h){heads(g,D,C,b.h,y+b.H*.56,q);y+=b.H;continue}const F=L.rtl,lh=36*q,yy=y+lh*.5+3*q;g.direction=F?'rtl':'ltr';g.textAlign=F?'right':'left';const mx=x=>F?W-x:x;
   const one=(b,x0)=>{const vx=b.a?x0+LW+30:x0;if(b.a){g.font=`600 ${b.z}px ${BF}`;g.fillStyle=C.l;g.fillText(b.a,mx(x0),yy);g.fillText(':',mx(x0+LW+8),yy)}g.font=`600 ${28*q}px ${BF}`;g.fillStyle=C.t;b.n.forEach((s,j)=>g.fillText(s,mx(vx),yy+j*lh));if(b.u){const w=g.measureText(b.n[0]).width;lk.push([F?W-vx-w:vx,y,w,b.H,b.u])}};
   one(b,X0);if(b.b)one(b.b,XB);g.direction='ltr';g.strokeStyle=C.k+(S.tone=='d'?'2e':'3a');g.lineWidth=1.4;g.beginPath();g.moveTo(X0,y+b.H-1);g.lineTo(X1,y+b.H-1);g.stroke();y+=b.H}
  g.textAlign='center';if(S.to.trim()){const t=L.t[5].replace('{x}',S.to.trim());g.direction=L.rtl?'rtl':'ltr';g.save();g.translate(W/2,H*.62);g.rotate(-.5);g.globalAlpha=.085;fit(g,t,1150,92,`700 $px ${BF}`);g.fillStyle=C.n;g.fillText(t,0,0);g.restore();fit(g,t,820,26,`700 $px ${BF}`);const w=g.measureText(t).width+56;g.fillStyle=D.g;g.beginPath();g.roundRect(W/2-w/2,H-146-(D.full?D.bt-30:0),w,42,21);g.fill();g.fillStyle='#2a1206';g.fillText(t,W/2,H-124-(D.full?D.bt-30:0));g.direction='ltr'}
  g.font='700 18px "Alegreya Sans",sans-serif';g.fillStyle=C.n+'b0';g.fillText('Biodata by InviteMahal'+(pg.length>1?`  ·  ${i+1} / ${pg.length}`:''),W/2,D.full?foot+46:H-86);if(!TAALA.paid())TAALA.seal(g,W,H);out.push(c);LINKS.push(lk)}
 return out}
const KX=1654/W,blob=(c,t='image/png',q)=>new Promise(r=>c.toBlob(r,t,q));
/* A4 PDF, phone number dabane se WhatsApp khulta hai */
async function pdf(){const cs=await make(KX),LK=LINKS,P=[];for(const c of cs)P.push(await blob(c,'image/jpeg',.93));
 const E=new TextEncoder,out=[],off=[];let n=0,id=3;const w=x=>{const u=typeof x=='string'?E.encode(x):x;out.push(u);n+=u.length},ob=(i,...f)=>{off[i]=n;w(i+' 0 obj\n');f.forEach(w);w('\nendobj\n')},PW=595.28,PH=842.02,k=PW/W;
 w('%PDF-1.4\n%\u00e2\u00e3\n');const plan=P.map((_,i)=>({pg:id++,ct:id++,im:id++,an:LK[i].map(()=>id++)}));ob(1,'<</Type/Catalog/Pages 2 0 R>>');ob(2,`<</Type/Pages/Count ${P.length}/Kids[${plan.map(p=>p.pg+' 0 R').join(' ')}]>>`);
 for(let i=0;i<P.length;i++){const o=plan[i],d=new Uint8Array(await P[i].arrayBuffer()),ct=`q ${PW} 0 0 ${PH} 0 0 cm /I Do Q`;
  ob(o.pg,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</XObject<</I ${o.im} 0 R>>>>/Contents ${o.ct} 0 R/Annots[${o.an.map(a=>a+' 0 R').join(' ')}]>>`);ob(o.ct,`<</Length ${ct.length}>>\nstream\n${ct}\nendstream`);
  ob(o.im,`<</Type/XObject/Subtype/Image/Width ${cs[i].width}/Height ${cs[i].height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${d.length}>>\nstream\n`,d,'\nendstream');
  LK[i].forEach(([x,y,a,b,u],j)=>ob(o.an[j],`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${[x*k,PH-(y+b)*k,(x+a)*k,PH-y*k].map(z=>z.toFixed(1)).join(' ')}]/A<</S/URI/URI(${u})>>>>`))}
 const xr=n;w(`xref\n0 ${id}\n0000000000 65535 f \n`);for(let i=1;i<id;i++)w(String(off[i]).padStart(10,'0')+' 00000 n \n');w(`trailer\n<</Size ${id}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);return new Blob(out,{type:'application/pdf'})}
const clean=s=>s.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]+/gu,'-').replace(/^-|-$/g,'').slice(0,40);
let mt;const say=(t,ms=3800)=>{const m=$('msg');(document.querySelector('dialog[open]')||document.body).append(m);m.textContent=t;m.classList.add('on');clearTimeout(mt);mt=setTimeout(()=>m.classList.remove('on'),ms)};
const hosted=!!(window.claude&&window.claude.use),DL=hosted?window.claude.use('downloads'):null;
async function save(b,name){if(hosted){const d=await DL;if(!d){say('Downloads are blocked here. Please open the website.');return false}try{await d.save({filename:name,data:b});return true}catch(e){say('The biodata was not saved. Please try again.');return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return true}
async function share(bs){const fs=bs.map(([b,n])=>new File([b],n,{type:b.type}));if(!hosted&&navigator.canShare&&navigator.canShare({files:fs})){try{await navigator.share({files:fs});return true}catch(e){if(e.name=='AbortError')return false}}
 for(const[b,n]of bs)if(!await save(b,n))return false;say('Biodata saved. Now send it on WhatsApp.',5200);return true}
async function busy(b,f){if(b.disabled)return;b.disabled=true;const t=b.textContent;b.textContent='Getting ready…';try{await f()}catch(e){console.error(e);say('The biodata was not made. Check your internet and try again.')}b.disabled=false;b.textContent=t}

const fn=()=>['biodata',clean(S.v.name||''),clean(S.to)].filter(Boolean).join('-');
const pngs=async()=>{const cs=await make(KX),o=[];for(let i=0;i<cs.length;i++)o.push([await blob(cs[i],'image/jpeg',.94),fn()+(cs.length>1?'-'+(i+1):'')+'.jpg']);return o};
const ready=()=>TAALA.ask();
const check=()=>{const n=String(S.v.name||'').trim();if(n&&S.v.dob)return true;say(n?'Pehle janm tareekh bharo. Aapka code usi se banta hai.':'First fill in the name and details. What you see now is only a sample.');const e=document.querySelector(`[data-k=${n?'dob':'name'}]`);e.scrollIntoView({block:'center'});e.focus({preventScroll:true});return false};
/* ---------- form */
const press=(id,a,v)=>$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset[a]==v));
const SUG={rashi:['मेष,वृषभ,मिथुन,कर्क,सिंह,कन्या,तुला,वृश्चिक,धनु,मकर,कुंभ,मीन','Mesh,Vrishabh,Mithun,Kark,Simha,Kanya,Tula,Vrishchik,Dhanu,Makar,Kumbh,Meen'],blood:['A+,A-,B+,B-,O+,O-,AB+,AB-','A+,A-,B+,B-,O+,O-,AB+,AB-']};
function form(){const dv=['mr','hi'].includes(S.lang)?0:S.lang=='en'?1:-1;$('fm').innerHTML=`<section><h2>Line at the top</h2><label>Prayer, mantra or blessing (leave empty if you like)<input id="tl" autocomplete="off" value="${esc(S.top)}"></label></section>`+FM.map(([h,t,r],i)=>{const a=r.filter(x=>sees(x[0]));if(!a.length)return'';return`<section data-i="${i}"><h2>${h}</h2><div class="g">${a.map(([k,n,p='',w])=>{const at=`data-k="${k}" autocomplete="off"`,x=esc(S.v[k]||''),sg=SUG[k]?.[dv<0?(k=='blood'?0:9):dv];return`<label class="${w?'w':''}">${n}${w==2?`<textarea ${at}>${x}</textarea>`:`<input ${at} type="${{dob:'date',tob:'time',phone:'tel'}[k]||'text'}" value="${x}" placeholder="${esc(p)}"${sg?` list="s-${k}"`:''}>${sg?`<datalist id="s-${k}">${sg.split(',').map(o=>`<option value="${o}">`).join('')}</datalist>`:''}`}</label>`}).join('')}</div><div class="xs">${xs(i)}</div><button class="btn o mt" data-add="${i}">Add your own line</button></section>`}).join('')}
const xs=i=>S.x.map((r,j)=>r.s==i?`<div class="row"><input data-x="${j}" data-p="k" value="${esc(r.k)}" placeholder="Title" aria-label="Line name"><input data-x="${j}" data-p="v" value="${esc(r.v)}" placeholder="Details" aria-label="Details"><button data-del="${j}" aria-label="Remove this line">×</button></div>`:'').join('');
const redo=()=>document.querySelectorAll('#fm [data-i]').forEach(s=>s.querySelector('.xs').innerHTML=xs(+s.dataset.i));
const keep=()=>{TAALA.show();try{localStorage.setItem('im-bio',JSON.stringify(S))}catch(_){}};
let rq=0,rt;function render(){clearTimeout(rt);rt=setTimeout(async()=>{const me=++rq;const cs=await make().catch(e=>{console.error(e)});if(!cs||me!=rq)return;page=Math.min(page,cs.length-1);$('pg').hidden=cs.length<2;$('pg').innerHTML=cs.map((_,i)=>`<button data-p="${i}">Page ${i+1}</button>`).join('');press('pg','p',page);$('cv').getContext('2d').drawImage(cs[page],0,0)},90);keep()}
const paint=()=>{press('sex','s',S.sex);press('com','c',S.com);press('lang','l',S.lang);press('ds','d',S.ds);press('tone','t',S.tone)};
const pick=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b){f(b);paint();render()}});
$('com').innerHTML=CM.map(c=>`<button data-c="${c.id}">${c.n}</button>`).join('');$('lang').innerHTML=Object.entries(LG).map(([k,l])=>`<button data-l="${k}">${l.n}</button>`).join('');$('ds').innerHTML=DS.map(d=>`<button data-d="${d.id}"><img src="bio-${d.id}.webp" alt="" loading="lazy" width="248" height="351"><span>${d.n}</span></button>`).join('');
pick('sex',b=>S.sex=b.dataset.s);
pick('com',b=>{const old=CC();S.com=b.dataset.c;const c=CC();if(S.top.trim()==old.b)S.top=c.b;S.ds=c.d;if(blank())S.lang=c.l;form();$('ds').querySelector(`[data-d=${S.ds}]`).scrollIntoView({block:'nearest',inline:'center'})});
pick('lang',b=>{S.lang=b.dataset.l;form()});pick('ds',b=>S.ds=b.dataset.d);pick('tone',b=>S.tone=b.dataset.t);pick('pg',b=>page=+b.dataset.p);
$('fm').addEventListener('input',e=>{const d=e.target.dataset;if(e.target.id=='tl')S.top=e.target.value;else if(d.k)S.v[d.k]=e.target.value;else if(d.x)S.x[d.x][d.p]=e.target.value;render()});
$('fm').addEventListener('click',e=>{const d=e.target.dataset;if(d.add){S.x.push({s:+d.add,k:'',v:''});redo();document.querySelector(`#fm [data-i="${d.add}"] .row:last-child input`).focus()}else if(d.del){S.x.splice(+d.del,1);redo();render()}});
$('to').addEventListener('input',e=>{S.to=e.target.value;render()});$('hide').onchange=e=>{S.hide=e.target.checked;render()};
$('im').onchange=e=>{const f=e.target.files[0];if(f)createImageBitmap(f,{imageOrientation:'from-image'}).then(b=>{photo=b;Object.assign(P,{z:1,x:.5,y:.25});$('pz').value=1;$('px').value=.5;$('py').value=.25;$('imo').hidden=false;page=0;render()}).catch(()=>say('This photo did not open. Try a JPG or PNG.'))};
for(const k of'zxy')$('p'+k).oninput=e=>{P[k]=+e.target.value;render()};$('imx').onclick=()=>{photo=null;$('im').value='';$('imo').hidden=true;render()};
let sure;$('wipe').onclick=e=>{if(!sure){sure=1;e.target.textContent='Sure? Tap again to clear';setTimeout(()=>{sure=0;e.target.textContent='Clear all details'},4000);return}sure=0;S.v={};S.x=[];S.to='';S.hide=false;$('to').value='';$('hide').checked=false;$('imx').onclick();form();render();e.target.textContent='Clear all details';say('All details cleared')};
$('png').onclick=()=>ready()&&busy($('png'),async()=>{for(const[b,n]of await pngs())if(!await save(b,n))return;say('Biodata photo saved')});
$('pdf').onclick=()=>ready()&&busy($('pdf'),async()=>{if(await save(await pdf(),fn()+'.pdf'))say('PDF saved')});
$('send').onclick=()=>ready()&&busy($('send'),async()=>share([[await pdf(),fn()+'.pdf']]));
{let o;try{o=JSON.parse(localStorage.getItem('im-bio')||'null')}catch(_){}if(o&&LG[o.lang]&&CM.some(c=>c.id==o.com)&&DS.some(d=>d.id==o.ds)&&o.v&&Array.isArray(o.x))Object.assign(S,o);const q=new URLSearchParams(location.search).get('ds');if(DS.some(d=>d.id==q)){S.ds=q;const c=blank()&&CM.find(c=>c.d==q);if(c)Object.assign(S,{com:c.id,lang:c.l,top:c.b})}$('to').value=S.to;$('hide').checked=S.hide;form();paint();
 TAALA.init({page:'biodata.html',title:'Biodata for ₹99',about:'You get a clean A4 PDF and photo without the SAMPLE mark.',price:'Pay ₹99 by UPI.',check,redraw:render,seed:()=>`IM|${S.v.dob||''}|${S.sex}`,
  state:()=>({...S}),restore:o=>{if(!o||!LG[o.lang]||!CM.some(c=>c.id==o.com)||!DS.some(d=>d.id==o.ds)||typeof o.v!='object'||!Array.isArray(o.x))return;Object.assign(S,o);$('to').value=S.to;$('hide').checked=S.hide;form();paint()},
  lines:()=>{const L=LG[S.lang],h=S.hide;S.hide=false;const R=rows(S.v);S.hide=h;return['I want my marriage biodata (₹99).','',`Design: ${DD().n}${S.tone=='l'?' (light colours)':''}`,`${L.f.name}: ${S.v.name}`,S.top.trim()&&`Top line: ${S.top}`,...R.flatMap(([t,r])=>['\n*'+t+'*',...r.map(x=>(x[0]?x[0]+': ':'')+x[1])]),'',S.to.trim()&&`Share with: ${S.to}`,S.hide&&'Please hide the phone number',photo?'I have added a photo and will also send it in this chat.':'I will send the photo in this chat.']}});render()}
