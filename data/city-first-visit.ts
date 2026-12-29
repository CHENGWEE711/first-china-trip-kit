import type { CityGuideContent } from "./city-guide-content";

type Day = { title: string; route: string; tip: string; optional?: boolean };
type FirstVisit = Pick<CityGuideContent, "whyVisit" | "bestAreasToStay" | "topAttractionsDetailed" | "localFoodsDetailed" | "arrivalTips" | "bookInAdvance" | "faq"> & { days: Day[] };
const attraction = (name: string, chineseName: string, recommendedTime: string, description: string) => ({ name, chineseName, recommendedTime, description });
const food = (name: string, chineseName: string, description: string) => ({ name, chineseName, description });
const day = (title: string, route: string, tip: string, optional = false): Day => ({ title, route, tip, optional });
const faq = (question: string, answer: string) => ({ question, answer });

export const shanghaiDays = [
  day("Old Shanghai & the Bund", "Yu Garden → Old City snacks → East Nanjing Road → the Bund at dusk", "Stay on the west bank of the Huangpu River; save Pudong for another day."),
  day("Leafy streets & local life", "Fuxing Park → Wukang Road → Anfu Road → Jing'an dinner", "Walk at a relaxed pace and stop for coffee or soup dumplings."),
  day("Modern Shanghai", "Lujiazui → riverside promenade → Shanghai Museum East or a skyline viewpoint", "Choose the museum or an observation deck according to your interests and the weather."),
  day("Water-town or railway day trip", "Zhujiajiao, Suzhou or Hangzhou", "Choose just one destination and confirm the return route before leaving.", true),
];

export const firstVisitContent: Record<string, FirstVisit> = {
  beijing: {
    whyVisit: ["Beijing is the clearest introduction to China's imperial history: palaces, temples, the Great Wall and living hutong neighborhoods. Give the big sights entire mornings or afternoons instead of rushing."],
    bestAreasToStay: ["Dongcheng or Wangfujing: a practical base near central sights and metro lines.", "Qianmen: historic streets and convenient access to the southern part of the old city.", "Sanlitun: restaurants, shopping and evening life; expect longer rides to imperial sites."],
    days: [
      day("Imperial Beijing", "Forbidden City → Jingshan Park → dinner around Wangfujing", "Reserve the palace in advance; check separate requirements if you want to visit Tian'anmen Square."),
      day("Great Wall day", "Mutianyu Great Wall → return to your hotel district", "Choose one wall section and allow a full day including road travel."),
      day("Temples & hutongs", "Temple of Heaven → Qianmen → Shichahai or a hutong walk", "Do not squeeze in a distant attraction; enjoy a Peking duck dinner."),
      day("Summer Palace", "Summer Palace → nearby Haidian or a relaxed cafe", "Allow extra time for the huge grounds and transfer back.", true),
    ],
    topAttractionsDetailed: [
      attraction("Forbidden City", "故宫博物院", "Half day", "Explore the central palace axis and choose one side exhibition rather than trying to see every courtyard. Check the museum's entry and booking rules."),
      attraction("Mutianyu Great Wall", "慕田峪长城", "Full day with travel", "A restored section with steep stairs and mountain views. Choose a round-trip transport plan in advance and check weather and lift availability."),
      attraction("Temple of Heaven", "天坛公园", "2–3 hours", "The historic ceremonial complex also has large public gardens. Allow time for the Hall of Prayer for Good Harvests and a park walk."),
      attraction("Summer Palace", "颐和园", "Half day", "Walk near Kunming Lake and choose a section of Longevity Hill; it is a large site northwest of the central city."),
      attraction("Shichahai hutongs", "什刹海", "2–3 hours", "Explore lakeside lanes and residential streets; keep noise low and avoid entering private courtyards."),
    ],
    localFoodsDetailed: [
      food("Peking duck", "北京烤鸭", "Crisp carved duck wrapped in thin pancakes with scallions and sauce; a whole duck may be more food than two visitors need."),
      food("Zhajiangmian", "炸酱面", "Wheat noodles with a savory fermented soybean and often pork sauce; mix in the shredded vegetables."),
      food("Jianbing", "煎饼果子", "A griddled breakfast crepe with egg, herbs and a crisp filling; ask for less chili if needed."),
      food("Copper-pot hot pot", "铜锅涮肉", "Thin slices of lamb cooked at the table, often with sesame dipping sauce."),
    ],
    arrivalTips: ["Beijing Capital (PEK) and Daxing (PKX) are different airports. Check the airport code before choosing your transfer.", "From Beijing South railway station (北京南站), use metro or an official taxi; Beijing West (北京西站) is a different station.", "Allow extra time for security and passport checks at major heritage sites; carry your original passport."],
    bookInAdvance: ["Forbidden City admission and identification requirements; check the museum's official instructions.", "Great Wall transport and admission for your chosen section.", "Tian'anmen Square entry arrangements if included in your plan."],
    faq: [faq("Can I visit the Forbidden City and the Great Wall on the same day?", "It is better to separate them: they require substantial walking, separate travel and independent entry arrangements."), faq("Which airport should I use in Beijing?", "Both can work. Compare the flight, hotel location and arrival time; confirm whether your ticket says PEK or PKX."), faq("Is the Great Wall outside central Beijing?", "Yes. Allow a full day for a chosen section such as Mutianyu and book reliable return transport.")],
  },
  xian: {
    whyVisit: ["Xi'an is a compact gateway to ancient China, with the Terracotta Army outside the city and a historic center enclosed by the city wall. It fits naturally between Beijing and Chengdu by train."],
    bestAreasToStay: ["Bell Tower (钟楼): central metro access and an easy walk to the old-city streets.", "South Gate (永宁门): attractive wall views and evening walks.", "Big Wild Goose Pagoda area: spacious modern streets and evening lights, farther from the old center."],
    days: [
      day("Inside the City Wall", "Bell Tower area → Muslim Quarter lanes → South Gate & City Wall", "Walk the wall or rent a bicycle only if conditions and your comfort allow."),
      day("Terracotta Army", "Terracotta Warriors museum in Lintong → return to Xi'an for local noodles", "Leave early, allow half to a full day including transport, and confirm the entrance address."),
      day("Tang heritage", "Shaanxi History Museum if reserved → Big Wild Goose Pagoda → evening district walk", "Museum admission can be difficult to secure; use the pagoda area as a backup.", true),
    ],
    topAttractionsDetailed: [
      attraction("Terracotta Army", "秦始皇帝陵博物院（兵马俑）", "4–6 hours with local travel", "The museum lies in Lintong, away from downtown. Prioritize the main excavation pits and use the site map or a guide for context."),
      attraction("Xi'an City Wall", "西安城墙", "2–3 hours", "Enter near Yongning Gate for easy access from the center. A short wall walk is enough if you do not want a full loop."),
      attraction("Bell Tower & Muslim Quarter", "钟楼、回民街", "2–3 hours", "Start at the old-city center and explore food lanes on foot; try smaller side streets as well as the main tourist lane."),
      attraction("Big Wild Goose Pagoda", "大雁塔", "2–3 hours", "A landmark of Tang-era Buddhist history, surrounded by plazas and separate ticketed spaces."),
    ],
    localFoodsDetailed: [
      food("Roujiamo", "肉夹馍", "A crisp or soft flatbread sandwich filled with braised meat; pork and beef versions are both common, so check the filling."),
      food("Biangbiang noodles", "油泼扯面 / biang biang 面", "Broad hand-pulled noodles tossed with chili oil, garlic and vegetables; request less chili if desired."),
      food("Liangpi", "凉皮", "Cool, slippery wheat or rice noodles with tangy dressing and cucumber; a light companion to roujiamo."),
      food("Yangrou paomo", "羊肉泡馍", "Crumbled flatbread soaked in rich lamb broth; the bread may be served separately for you to break up."),
    ],
    arrivalTips: ["Xi'an Xianyang International Airport (XIY) sits outside the urban center; check the airport rail or official transfer route to your hotel.", "Xi'an North (西安北站) is common for high-speed trains; do not confuse it with Xi'an Railway Station (西安站).", "The Terracotta Army is not at the city wall. Save the museum's Chinese name and plan the return ride."],
    bookInAdvance: ["Terracotta Army museum entry and identity requirements.", "Shaanxi History Museum if it is essential to your itinerary.", "High-speed train onward to Beijing, Chengdu or another city."],
    faq: [faq("Is the Terracotta Army in central Xi'an?", "No, it is in Lintong. Set aside a dedicated outing rather than a quick stop between downtown sights."), faq("What should I eat if I have one evening in Xi'an?", "Try roujiamo and liangpi or a bowl of hand-pulled noodles; check ingredients if you avoid pork, gluten or chili.")],
  },
  chengdu: {
    whyVisit: ["Chengdu combines giant pandas, Sichuan cooking, tea-house culture and a slower urban rhythm. Plan around a panda morning and keep afternoons for parks and neighborhoods."],
    bestAreasToStay: ["Chunxi Road / Taikoo Li: shopping, restaurants and metro connections.", "People's Park / Tianfu Square: convenient for tea houses and central walks.", "Wuhou District: closer to Jinli and historic neighborhoods."],
    days: [
      day("Panda morning", "Chengdu Research Base of Giant Panda Breeding → rest downtown → hot pot", "Go in the morning, when pandas may be more active; activity is never guaranteed."),
      day("Tea & old Chengdu", "People's Park tea house → Kuanzhai Alley → Wuhou Shrine or Jinli", "Choose two or three stops, then settle in for tea and people-watching."),
      day("Sichuan culture", "Jinsha Site Museum or local cooking experience → Chunxi Road / Taikoo Li", "Check museum opening days or cooking class availability."),
      day("Beyond the city", "Dujiangyan or Leshan day trip", "Choose one; these require out-of-town travel.", true),
    ],
    topAttractionsDetailed: [
      attraction("Chengdu Panda Base", "成都大熊猫繁育研究基地", "Half day", "Arrive early if practical and follow the current map between viewing areas; animal visibility varies by weather and welfare needs."),
      attraction("People's Park", "人民公园", "1–2 hours", "Sit in a tea house, see local dancing and games, and enjoy a slower-paced afternoon."),
      attraction("Wuhou Shrine & Jinli", "武侯祠、锦里", "2–3 hours", "Pair Three Kingdoms history with adjacent pedestrian streets and evening snacks."),
      attraction("Jinsha Site Museum", "金沙遗址博物馆", "2–3 hours", "Explore archaeological evidence of ancient Shu civilization; check admission and opening hours before visiting."),
    ],
    localFoodsDetailed: [
      food("Sichuan hot pot", "川味火锅", "Choose a mild or split pot if you are new to numbing peppercorns and chili; ingredients are ordered separately."),
      food("Mapo tofu", "麻婆豆腐", "Silky tofu in spicy bean paste, typically with minced meat and Sichuan peppercorn."),
      food("Dan dan noodles", "担担面", "Small bowls of chewy noodles with savory chili sauce; ask about sesame, peanuts and pork."),
      food("Zhong dumplings", "钟水饺", "Small dumplings in sweet, garlicky chili oil; check the filling for dietary needs."),
    ],
    arrivalTips: ["Check your flight: Chengdu Tianfu (TFU) is farther from central Chengdu than Shuangliu (CTU). Plan the transfer before landing.", "Chengdu East railway station (成都东站) is a major high-speed rail hub; other departures use different stations.", "Use the Chinese name for the exact panda base; Dujiangyan panda facilities are separate trips."],
    bookInAdvance: ["Panda base admission and arrival window under current rules.", "Tickets or transport to Leshan or Dujiangyan if doing a day trip.", "A cooking class or Sichuan opera performance if you want a fixed evening plan."],
    faq: [faq("When should I see pandas?", "Morning is a sensible choice, especially in warmer weather, but activity and viewing depend on the animals and conditions."), faq("Is everything in Chengdu very spicy?", "No. Ask for 不辣 (not spicy) or 微辣 (mildly spicy), and choose a split hot pot. Check sauces individually.")],
  },
  hangzhou: {
    whyVisit: ["Hangzhou offers a quieter contrast to Shanghai: West Lake, tea hills and historic Buddhist architecture. The city is ideal for unhurried walking rather than rushing between landmarks."],
    bestAreasToStay: ["Hubin / east West Lake: convenient for lake walks, food and metro.", "Wulin Square: well connected and practical for a short trip.", "West Lake scenic area: quieter surroundings, but consider luggage and transfer times."],
    days: [
      day("West Lake", "Hubin lakeside → causeway walk or boat ride → sunset on the lake", "Choose one side of the lake rather than attempting a full circuit."),
      day("Tea & temple", "Lingyin Temple area → Longjing tea villages → Hangzhou cuisine dinner", "Choose a temple and one tea stop; confirm road access and opening arrangements."),
      day("Old streets & museums", "Hefang Street → Southern Song Imperial Street → a museum or café", "An easy alternative if the lake is crowded or the weather changes.", true),
    ],
    topAttractionsDetailed: [
      attraction("West Lake", "西湖", "Half day or longer", "Start on the east shore and choose a causeway, garden or boat trip. Boat fares and service depend on the operator and conditions."),
      attraction("Lingyin Temple & Feilai Feng", "灵隐寺、飞来峰", "2–3 hours", "A historic temple complex and stone carvings in the hills; check which admission tickets cover each area."),
      attraction("Longjing tea villages", "龙井村", "2–3 hours", "See hillside tea fields and sample tea at a reputable shop. Ask prices before ordering or buying tea."),
      attraction("Hefang Street", "河坊街", "1–2 hours", "A pedestrian old-town route with snacks, shops and historic street architecture."),
    ],
    localFoodsDetailed: [
      food("Dongpo pork", "东坡肉", "Slow-braised pork belly with a rich savory-sweet sauce, typically served in compact cubes."),
      food("West Lake vinegar fish", "西湖醋鱼", "Fish in a sweet-and-sour vinegar sauce; watch for bones and ask what fish is used."),
      food("Longjing shrimp", "龙井虾仁", "Delicately cooked peeled shrimp paired with Longjing tea; avoid if allergic to shellfish."),
      food("Longjing green tea", "龙井茶", "A fragrant local tea; compare prices and origin descriptions before purchasing."),
    ],
    arrivalTips: ["Hangzhou Xiaoshan Airport (HGH) is east of the city; choose a metro or taxi based on your hotel and luggage.", "Hangzhou East (杭州东站) is a common high-speed rail arrival, distinct from Hangzhou Railway Station (杭州站).", "West Lake has many entrances and drop-off points. Save the exact shore or attraction rather than just 西湖."],
    bookInAdvance: ["Temple or scenic-area entry where required; check the official visitor notices.", "Rail tickets for Shanghai or Suzhou connections.", "Tea experiences or a particular restaurant if you have limited time."],
    faq: [faq("Can I see West Lake in one day?", "Yes, if you pick a small stretch, a causeway or a boat trip. A second day is better for temples and tea villages."), faq("Is Hangzhou a good day trip from Shanghai?", "Yes, but an overnight stay allows a quieter evening and more time for the lake without railway deadlines.")],
  },
  suzhou: {
    whyVisit: ["Suzhou is a classic Jiangnan city of canals, garden architecture and elegant local food. It is one of the easiest cultural additions to a Shanghai itinerary."],
    bestAreasToStay: ["Gusu old town near Pingjiang Road: ideal for canal walks and gardens.", "Guanqian Street: central food, shopping and metro access.", "Suzhou Industrial Park: modern hotels and Jinji Lake, farther from historic gardens."],
    days: [
      day("Gardens & canals", "Humble Administrator's Garden → Suzhou Museum if reserved → Pingjiang Road", "Book the garden and museum separately where required; do not rush the garden."),
      day("Another side of Suzhou", "Tiger Hill or Lingering Garden → Shantang Street → local noodles", "Choose one major sight before the canal walk; ideal as an overnight extension.", true),
    ],
    topAttractionsDetailed: [
      attraction("Humble Administrator's Garden", "拙政园", "2–3 hours", "One of Suzhou's celebrated classical gardens; walk slowly through its water, pavilions and framed views."),
      attraction("Suzhou Museum", "苏州博物馆（本馆）", "1.5–2 hours", "The central museum blends modern architecture with traditional garden ideas; verify the correct museum location and booking."),
      attraction("Pingjiang Road", "平江路", "1–2 hours", "Walk canal-side lanes and bridges, pause for tea or noodles, and respect residents."),
      attraction("Tiger Hill", "虎丘", "2–3 hours", "A historic hill and leaning pagoda outside the tight old-town circuit; allow time for travel."),
    ],
    localFoodsDetailed: [
      food("Squirrel-shaped mandarin fish", "松鼠桂鱼", "Crisp, scored fish with sweet-and-sour sauce; a good sharing dish that may have bones."),
      food("Suzhou-style noodles", "苏式汤面", "Fine wheat noodles in a delicate broth with optional toppings such as braised meat or mushrooms."),
      food("Sweet glutinous rice cakes", "苏式糕团", "Soft rice-flour snacks in sweet and savory varieties; ask about fillings and nuts."),
      food("Aozao noodles", "奥灶面", "A regional noodle specialty associated with nearby Kunshan, often served with rich broth and fish or duck toppings."),
    ],
    arrivalTips: ["Suzhou Railway Station (苏州站) is close to the old town; Suzhou North (苏州北站) is farther away. Confirm which is on your ticket.", "Traveling from Shanghai by rail requires the correct departure and return stations, not simply the city names.", "Canal lanes can be narrow and crowded; leave bulky luggage at your hotel or station storage if available."],
    bookInAdvance: ["Humble Administrator's Garden or other popular garden admission.", "Suzhou Museum's specific location and booking requirements.", "Return railway tickets if visiting as a day trip."],
    faq: [faq("Is one day enough for Suzhou?", "Yes for one major garden and an old-town canal walk. Staying overnight makes it much easier to see another garden or Tiger Hill."), faq("Which station is most convenient for the old town?", "Suzhou Railway Station is generally closer than Suzhou North; choose the train that suits your complete journey.")],
  },
  guangzhou: {
    whyVisit: ["Guangzhou is a great first taste of Cantonese life: leisurely dim sum, historic trading streets and a modern Pearl River skyline. It rewards a food-led rather than checklist-led visit."],
    bestAreasToStay: ["Yuexiu / Beijing Road: central markets, traditional streets and food.", "Tianhe / Zhujiang New Town: modern hotels, restaurants and transport.", "Liwan: historic neighborhoods and a local atmosphere; choose a hotel near metro."],
    days: [
      day("Old Canton", "Morning dim sum → Chen Clan Ancestral Hall → Yongqing Fang / Liwan", "Start with tea and choose a single old-town walking area."),
      day("Pearl River & skyline", "Shamian Island or Yuexiu Park → Zhujiang New Town → Canton Tower riverfront", "Choose a riverside stroll or book a cruise, not both if time is tight."),
      day("More Cantonese culture", "Guangdong Museum if open and reserved → local food market or neighborhood walk", "Check the museum booking and closure schedule.", true),
    ],
    topAttractionsDetailed: [
      attraction("Chen Clan Ancestral Hall", "陈家祠", "1–2 hours", "A richly decorated historic complex known for traditional carvings and craftsmanship."),
      attraction("Shamian Island", "沙面", "1–2 hours", "Walk the tree-lined former concession streets and riverside; it is best appreciated slowly."),
      attraction("Canton Tower & Pearl River", "广州塔、珠江", "2–3 hours", "Admire the tower from the riverbank, or book an observation experience if the weather is clear."),
      attraction("Yongqing Fang", "永庆坊", "1–2 hours", "Explore restored lanes and Cantonese heritage around Liwan; visit surrounding residential areas respectfully."),
    ],
    localFoodsDetailed: [
      food("Dim sum / morning tea", "早茶、点心", "Order a few small dishes at a time: shrimp dumplings, siu mai and steamed buns are a useful introduction."),
      food("White-cut chicken", "白切鸡", "Gently cooked chicken, often served with ginger-scallion dipping sauce."),
      food("Rice noodle rolls", "肠粉", "Silky steamed rice sheets with fillings such as shrimp, beef or egg; check the sauce for allergens."),
      food("Roast goose", "烧鹅", "Crisp-skinned Cantonese roast meat, served with rice or vegetables."),
    ],
    arrivalTips: ["Guangzhou Baiyun Airport (CAN) has multiple terminals; confirm the terminal and check current metro or official taxi options.", "Guangzhou South (广州南站) is a major high-speed station well away from the old city, while Guangzhou East (广州东站) and Guangzhou Railway Station (广州站) are different.", "For a Hong Kong or Shenzhen connection, match the exact railway station and ticket details before setting out."],
    bookInAdvance: ["Canton Tower observation admission or a Pearl River cruise, if desired.", "Guangdong Museum or other popular museums under current reservation rules.", "Rail tickets during trade fairs and major holidays."],
    faq: [faq("What is the best way to try dim sum?", "Go with a small group if possible, order a few baskets, share them and add more gradually."), faq("Can I visit Guangzhou and Shenzhen on one trip?", "Yes. They are connected by rail; plan the exact stations and avoid treating both cities as a single day of sightseeing.")],
  },
  shenzhen: {
    whyVisit: ["Shenzhen shows a different side of China: electronics markets, contemporary architecture, green waterfronts and easy links to Hong Kong. It is best for technology and modern city life."],
    bestAreasToStay: ["Futian: central location, civic architecture and metro connections.", "Nanshan: technology districts, Shenzhen Bay and contemporary attractions.", "Luohu: practical for certain railway and Hong Kong border connections; confirm your crossing."],
    days: [
      day("Technology & the city", "Huaqiangbei electronics district → Civic Center / Lianhuashan → Futian dinner", "Treat the market as exploration; check warranties, authenticity and compatibility before buying."),
      day("Coastal Shenzhen", "Shenzhen Bay Park → OCT Loft or Sea World waterfront", "Choose one main afternoon district and leave time for the metro.", true),
    ],
    topAttractionsDetailed: [
      attraction("Huaqiangbei", "华强北", "2–3 hours", "Explore the electronics district's malls and components markets. Compare prices and confirm tax, warranty and return arrangements before purchasing."),
      attraction("Lianhuashan Park & Civic Center", "莲花山公园、市民中心", "2–3 hours", "A green hill and public architecture with expansive urban views; paths are exposed in hot weather."),
      attraction("Shenzhen Bay Park", "深圳湾公园", "1–3 hours", "A coastal walk with skyline views and open green spaces. Choose a short segment rather than the entire waterfront."),
      attraction("OCT Loft", "华侨城创意文化园", "1–2 hours", "A creative district with galleries, cafés and repurposed industrial spaces; check individual exhibitions." ),
    ],
    localFoodsDetailed: [
      food("Chaoshan beef hot pot", "潮汕牛肉火锅", "A Guangdong regional specialty widely available in Shenzhen; cook thin beef slices in the broth as directed by staff."),
      food("Coconut chicken hot pot", "椰子鸡", "Chicken and coconut-water broth, commonly served in Shenzhen's modern dining scene."),
      food("Cantonese rice noodle rolls", "肠粉", "Soft rice sheets with different fillings; a useful breakfast or light meal."),
      food("Claypot rice", "煲仔饭", "Rice cooked in a clay pot with toppings such as sausage or chicken, often with a crisp base."),
    ],
    arrivalTips: ["Shenzhen Bao'an Airport (SZX) is west of central Futian; plan ahead if your accommodation is in the east.", "Shenzhen North (深圳北站), Futian (福田站) and Shenzhen Railway Station (深圳站) in Luohu serve different journeys.", "A Hong Kong border crossing is not an ordinary metro transfer. Check your eligibility, the specific checkpoint, operating information and onward transport."],
    bookInAdvance: ["High-speed rail to Guangzhou or Hong Kong, if part of your route; verify the station and travel requirements.", "Any fixed exhibition, factory tour or observation experience you plan to attend.", "Hotel and transport around major exhibitions or holidays."],
    faq: [faq("Can visitors explore Huaqiangbei without buying anything?", "Yes. It is an active retail and wholesale district; be respectful of sellers and ask before photographing stalls."), faq("Can I combine Shenzhen and Hong Kong?", "Often, but verify current immigration requirements for both sides and allow time for the crossing.")],
  },
};

export function getFirstVisitDays(slug: string): Day[] {
  return slug === "shanghai" ? shanghaiDays : firstVisitContent[slug]?.days ?? [];
}
