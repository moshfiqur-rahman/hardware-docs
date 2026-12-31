> **Volume 01:** Basic Electronics, Tools & Repairing Fundamentals | **Level:** Beginner to Intermediate | **Topic:** Soldering & Basic PCB Repairing

**সোল্ডারিং, SMD কম্পোনেন্ট পরিবর্তন ও PCB রিপেয়ারিং**

কম্পিউটার, ল্যাপটপ এবং মাদারবোর্ড **Chip-Level Repairing**-এর ক্ষেত্রে **Soldering** একটি অত্যন্ত গুরুত্বপূর্ণ Practical Skill। শুধু Multimeter দিয়ে Component পরীক্ষা করতে পারলেই একজন ভালো Technician হওয়া যায় না। নষ্ট Component নিরাপদে খুলে ফেলা, নতুন Component সঠিকভাবে বসানো, PCB Pad ঠিক রাখা, Solder Bridge দূর করা এবং ক্ষতিগ্রস্ত PCB Track মেরামত করাও জানতে হয়।

একটি Motherboard-এ অনেক ছোট ছোট **SMD Component** থাকে। এগুলোর মধ্যে Resistor, Capacitor, Diode, MOSFET, IC এবং বিভিন্ন Connector রয়েছে। ভুল Temperature, অতিরিক্ত Heat, বেশি Airflow অথবা ভুলভাবে Tweezer ব্যবহার করলে Component ও PCB দুটোই ক্ষতিগ্রস্ত হতে পারে।

এই Part-এ আমরা Soldering ও Basic PCB Repairing-এর **১৯টি** গুরুত্বপূর্ণ বিষয় শিখব।

### Part 08-এর বিষয়বস্তু

| ক্রম | বিভাগ | বিষয়বস্তু |
|---|---|---|
| `01-05` | **Soldering Fundamentals & Materials** | Soldering-এর মূল নিয়ম, Leaded ও Lead-Free Solder, Flux, Solder Paste এবং Solder Wire। |
| `06-07` | **Soldering Equipment Operation** | Soldering Iron/Station ও Tip Maintenance এবং Hot Air Station পরিচালনা। |
| `08-11` | **SMD Component Replacement** | Resistor, Capacitor, Diode এবং MOSFET নিরাপদে পরিবর্তন ও পরীক্ষা। |
| `12-16` | **Cleaning & Rework Recovery** | Solder Bridge Removal, Pad Cleaning, PCB Cleaning, Flux Removal ও Corrosion Cleaning। |
| `17-19` | **PCB Repair & Quality Control** | Basic Jumper Wire Repair, Connector Replacement এবং Soldering Quality Inspection। |

## 01. Soldering Fundamentals

### ১.১ Soldering কী?

**Soldering** হলো এমন একটি Joining Process, যেখানে **Solder** নামের একটি ধাতব সংকর পদার্থ গলিয়ে দুইটি বা একাধিক Metal Surface-এর মধ্যে Electrical ও Mechanical Connection তৈরি করা হয়।

Electronics Repairing-এ সাধারণত Component-এর Terminal এবং PCB-এর Copper Pad-এর মধ্যে Connection তৈরি করতে Soldering ব্যবহার করা হয়।

![Microscope ও Soldering Station সেটআপ — মাদারবোর্ড Chip-Level Soldering ও Rework পরিবেশ](/images/volume-01/part-01/chip-level-soldering.jpg)

![Soldering Iron Tip দিয়ে PCB Pad ও Component Lead গরম করে Joint তৈরির প্রক্রিয়া](/images/volume-01/part-03/soldering-pcb-pad.jpg)

![Fine SMD Tweezer ও Soldering প্রক্রিয়া — 0805 Component নিয়ে সূক্ষ্ম কাজ](/images/volume-01/part-03/tweezer-smd-handling.jpg)

### ১.২ Soldering কীভাবে কাজ করে?

Soldering-এর সাধারণ প্রক্রিয়া:

1. PCB Pad এবং Component Terminal পরিষ্কার করা।
2. প্রয়োজন অনুযায়ী Flux ব্যবহার করা।
3. Soldering Iron দিয়ে Pad ও Terminal গরম করা।
4. Solder Wire গলিয়ে Joint তৈরি করা।
5. Solder ঠান্ডা হয়ে Solid হলে Electrical ও Mechanical Connection তৈরি হয়।

এখানে গুরুত্বপূর্ণ বিষয় হলো, Solder শুধু গলিয়ে Component-এর ওপর লাগিয়ে দিলেই ভালো Joint তৈরি হয় না। PCB Pad এবং Component Terminal যথাযথভাবে গরম হতে হবে, যাতে Solder সঠিকভাবে **Wetting** করতে পারে।

### ১.৩ Wetting কী?

**Wetting** হলো এমন একটি প্রক্রিয়া, যেখানে গলিত Solder পরিষ্কার ও উপযুক্ত Metal Surface-এর ওপর ছড়িয়ে পড়ে এবং ভালোভাবে সংযুক্ত হয়।

ভালো Wetting হলে:

- Solder Pad-এর সঙ্গে ভালোভাবে যুক্ত হয়।
- Component Terminal-এর সঙ্গে ভালো Connection তৈরি হয়।
- Joint-এর Mechanical Strength ভালো হয়।
- Electrical Connection নির্ভরযোগ্য হয়।

![Solder Wetting Cross-Section — Good Wetting, Insufficient Solder, Non-Wetting/Oxide ও Excess Solder-এর তুলনা](/images/volume-01/part-08/solder-wetting-diagram.svg)

### ১.৪ Soldering-এর প্রয়োজনীয় সরঞ্জাম

- Soldering Iron
- Soldering Station
- Solder Wire
- Flux
- Tweezers
- PCB Holder
- Solder Wick
- Desoldering Pump
- Isopropyl Alcohol (`IPA`)
- Microscope
- Fume Extractor

### ১.৫ Soldering-এর ধরন

- **Through-Hole Soldering:** Component-এর Lead PCB-এর Hole-এর মধ্য দিয়ে প্রবেশ করিয়ে অন্য পাশে Solder করা হয়।
- **SMD Soldering:** Surface Mount Component সরাসরি PCB-এর Surface-এর Pad-এর ওপর বসানো হয়।
- **Reflow Soldering:** Solder Paste ব্যবহার করে নির্দিষ্ট Temperature Profile অনুসরণ করে একসঙ্গে অনেক SMD Component Solder করা হয়।
- **Hand Soldering:** Soldering Iron ব্যবহার করে হাতে Component Solder করা হয়।

![Industrial SMT Reflow Soldering Oven — নির্দিষ্ট Temperature Profile-এ একসঙ্গে বহু SMD Component Solder করার যন্ত্র](/images/volume-01/part-08/reflow-oven.jpg)

### ১.৬ ভালো Solder Joint-এর বৈশিষ্ট্য

- Component সঠিক অবস্থানে থাকবে।
- Pad ও Terminal-এর সঙ্গে Solder ভালোভাবে যুক্ত থাকবে।
- Joint-এ Crack থাকবে না।
- পাশের Pad-এর সঙ্গে অনাকাঙ্ক্ষিত Connection থাকবে না।
- অতিরিক্ত Solder জমে থাকবে না।
- Component-এর Position সঠিক থাকবে।

> **মনে রাখবেন:** ভালো Soldering-এর মূল বিষয় শুধু Temperature নয়; সঠিক Temperature, Tip, Flux, Surface Preparation এবং Heating Time - সবকিছু গুরুত্বপূর্ণ।

## 02. Leaded ও Lead-Free Solder

Electronics Repairing-এ সাধারণত দুই ধরনের Solder Alloy বেশি পরিচিত:

- **Leaded Solder**
- **Lead-Free Solder**

![Leaded (Sn63/Pb37) বনাম Lead-Free (SAC305) — Alloy Composition, Melting Point এবং Iron Temperature তুলনা](/images/volume-01/part-08/leaded-vs-leadfree-alloys.svg)

![60/40 Leaded Solder Wire Spool — Repairing-এ সাধারণত ব্যবহৃত Tin-Lead Alloy](/images/volume-01/part-08/solder-60-40-wire.jpg)

### ২.১ Leaded Solder কী?

**Leaded Solder** হলো এমন Solder Alloy, যার মধ্যে Lead বা সীসা থাকে।

সবচেয়ে পরিচিত Alloy হলো: **`Sn63/Pb37`**

এখানে:

- `Sn` = Tin (`63%`)
- `Pb` = Lead (`37%`)

এই Alloy-এর Eutectic Melting Temperature প্রায় **`183°C`**।

### ২.২ Lead-Free Solder কী?

**Lead-Free Solder** হলো এমন Solder Alloy, যেখানে Lead ব্যবহার করা হয় না।

একটি পরিচিত Alloy: **`SAC305`**

এর উপাদান:

- `96.5%` Tin
- `3%` Silver
- `0.5%` Copper

এর Melting Range সাধারণত প্রায় **`217-220°C`**।

### ২.৩ Leaded ও Lead-Free-এর পার্থক্য

| বিষয় | Leaded Solder | Lead-Free Solder |
|---|---|---|
| উপাদান | Tin ও Lead | Tin, Silver, Copper ইত্যাদি |
| Melting Temperature | সাধারণত কম | সাধারণত বেশি |
| Wetting | অনেক ক্ষেত্রে সহজ | Alloy ও Process অনুযায়ী |
| ব্যবহার | পুরোনো ও কিছু Repairing কাজ | আধুনিক Electronics Manufacturing |
| স্বাস্থ্যঝুঁকি | Lead বিষাক্ত | Lead নেই, তবে অন্য ঝুঁকি থাকতে পারে |

### ২.৪ Repairing-এর ক্ষেত্রে কোনটি ব্যবহার করবেন?

আপনার কাজের জন্য Solder Alloy নির্বাচন করার সময় বিবেচনা করতে হবে:

- Original Board-এ ব্যবহৃত Solder Type
- Component-এর Temperature Limit
- PCB-এর Thermal Condition
- Repairing-এর উদ্দেশ্য
- Manufacturer-এর Recommendation

অনেক Motherboard Lead-Free Solder দিয়ে তৈরি। Repairing-এর সময় Leaded Solder ব্যবহার করা যেতে পারে, তবে Alloy Compatibility ও Joint Reliability বিবেচনা করতে হবে।

### ২.৫ Lead-এর স্বাস্থ্যঝুঁকি

Lead মানুষের শরীরের জন্য ক্ষতিকর। বিশেষ করে দীর্ঘদিন Lead-এর সংস্পর্শে থাকলে স্বাস্থ্যঝুঁকি তৈরি হতে পারে।

**সতর্কতা:**

- Solder করার সময় খাবার খাবেন না।
- কাজ শেষে ভালোভাবে হাত ধুয়ে ফেলুন।
- Solder Waste নিরাপদে সংরক্ষণ করুন।
- Soldering Area-তে পর্যাপ্ত Ventilation রাখুন।
- Lead-containing Material শিশুদের নাগালের বাইরে রাখুন।

## 03. Flux

### ৩.১ Flux কী?

**Flux** হলো একটি Chemical Agent, যা Soldering-এর সময় Metal Surface পরিষ্কার রাখতে এবং Solder-এর Wetting উন্নত করতে সাহায্য করে।

PCB Pad বা Component Terminal-এ **Oxidation** থাকলে Solder ঠিকমতো বসতে চায় না। Flux এই সমস্যা কমাতে সাহায্য করে।

![Rosin Soldering Flux — Metal Surface-এর Oxidation কমাতে ও Wetting উন্নত করতে ব্যবহৃত Flux](/images/volume-01/part-02/flux.jpg)

### ৩.২ Flux-এর কাজ

1. Metal Surface-এর Oxidation কমাতে সাহায্য করা।
2. Solder-এর Wetting উন্নত করা।
3. Soldering সহজ করা।
4. Solder Joint-এর Quality উন্নত করা।
5. Fine-Pitch SMD Component Soldering-এ সহায়তা করা।

### ৩.৩ Flux-এর প্রধান ধরন

- **Rosin Flux:** Rosin বা Resin-ভিত্তিক Flux। Electronics Soldering-এ পরিচিত।
- **No-Clean Flux:** এমন Flux, যার Residue নির্দিষ্ট শর্তে পরিষ্কার না করলেও চলতে পারে। তবে সব No-Clean Flux-এর Residue সব Circuit-এ রেখে দেওয়া নিরাপদ - এমন নয়।
- **Water-Soluble Flux:** পানিতে দ্রবণীয় Flux। এর Residue সাধারণত নির্ধারিত পদ্ধতিতে পরিষ্কার করতে হয়।
- **Organic Acid Flux:** নির্দিষ্ট Organic Acid ব্যবহার করে তৈরি Flux। Electronics PCB-তে ব্যবহারের ক্ষেত্রে Compatibility ও Residue সম্পর্কে বিশেষ সতর্কতা প্রয়োজন।

### ৩.৪ Flux-এর ধরন অনুযায়ী ব্যবহার

| Flux Type | সাধারণ ব্যবহার |
|---|---|
| Rosin Flux | General Electronics Soldering |
| No-Clean Flux | SMD Repairing |
| Water-Soluble Flux | নির্দিষ্ট PCB Manufacturing ও Repair Process |
| Liquid Flux | Fine-Pitch Soldering |
| Gel Flux | SMD Component Replacement |
| Paste Flux | বিশেষ Soldering ও Rework |

### ৩.৫ Flux ব্যবহারের নিয়ম

![No-Clean Flux Pen — Fine-Pitch SMD Soldering-এ নিয়ন্ত্রিতভাবে Flux প্রয়োগের জন্য](/images/volume-01/part-08/flux-pen.jpg)

1. PCB Pad পরিষ্কার করুন।
2. প্রয়োজনীয় স্থানে অল্প Flux দিন।
3. Soldering Iron বা Hot Air ব্যবহার করে কাজ করুন।
4. অতিরিক্ত Flux ব্যবহার করবেন না।
5. কাজ শেষে Flux-এর Datasheet অনুযায়ী Residue পরিষ্কার করুন।

### ৩.৬ Flux বেশি ব্যবহার করলে সমস্যা

- PCB-তে অতিরিক্ত Residue থাকতে পারে।
- Cleaning-এর সময় বেড়ে যায়।
- কিছু Flux-এর Residue Corrosion বা Leakage তৈরি করতে পারে।
- Microscope-এ Joint Inspection কঠিন হতে পারে।

### ৩.৭ ভালো Flux নির্বাচন

Flux কেনার সময় দেখবেন:

- Electronics Grade কি না।
- Flux Type কী।
- Halide Content কত।
- No-Clean নাকি Cleaning Required।
- Manufacturer-এর Specification।
- Component ও PCB-এর সঙ্গে Compatibility।

> **সতর্কতা:** Plumbing বা সাধারণ Metal Welding-এর Flux Motherboard Repairing-এ ব্যবহার করবেন না। এগুলোতে Corrosive Chemical থাকতে পারে।

## 04. Solder Paste

### ৪.১ Solder Paste কী?

**Solder Paste** হলো সূক্ষ্ম Solder Alloy Powder এবং Flux-এর সমন্বয়ে তৈরি একটি Paste।

এটি প্রধানত SMD Component Soldering এবং Reflow Process-এ ব্যবহার করা হয়।

![PCB Pad-এর ওপর Solder Paste — Microscope-এ সূক্ষ্ম Solder Alloy Powder Sphere-এর গঠন](/images/volume-01/part-02/solder-paste.jpg)

### ৪.২ Solder Paste-এর উপাদান

সাধারণত দুটি প্রধান অংশ থাকে:

- **Solder Powder**
- **Flux Medium**

Solder Powder-এর মধ্যে বিভিন্ন Metal Alloy থাকতে পারে।

### ৪.৩ Solder Paste কোথায় ব্যবহার হয়?

- SMD Resistor
- Capacitor
- Diode
- QFN IC
- BGA Component
- অন্যান্য Surface Mount Component

### ৪.৪ Solder Paste কীভাবে কাজ করে?

1. PCB Pad-এর ওপর নির্দিষ্ট পরিমাণ Paste লাগানো হয়।
2. Component সঠিকভাবে বসানো হয়।
3. Reflow Heat প্রয়োগ করা হয়।
4. Solder Powder গলে Pad ও Component Terminal-এর মধ্যে Joint তৈরি করে।
5. Cooling-এর পর Solder Joint Solid হয়।

### ৪.৫ Solder Paste-এর Particle Size

Solder Paste-এর Powder Particle Size বিভিন্ন Grade-এ ভাগ করা হয়।

যেমন:

- `Type 3`
- `Type 4`
- `Type 5`
- `Type 6`

Fine-Pitch Component-এর জন্য সাধারণত ছোট Particle Size প্রয়োজন হতে পারে।

### ৪.৬ Solder Paste সংরক্ষণ

Solder Paste-এর কার্যক্ষমতা Temperature ও Storage Condition-এর ওপর নির্ভর করে।

- Manufacturer-এর Storage Temperature অনুসরণ করুন।
- Expiry Date পরীক্ষা করুন।
- Paste ব্যবহারের আগে নির্দেশনা অনুযায়ী Temperature Acclimatization করুন।
- সরাসরি অতিরিক্ত Heat দেবেন না।
- Contaminated Paste পুনরায় ব্যবহার করবেন না।

### ৪.৭ Solder Paste-এর সমস্যা

- Expired Paste
- Improper Storage
- Excess Paste
- Insufficient Paste
- Poor Wetting
- Solder Ball Formation
- Bridging

> **মনে রাখবেন:** Solder Paste এবং Flux এক জিনিস নয়। Solder Paste-এর মধ্যে Flux থাকে, কিন্তু Flux-এর মধ্যে সাধারণত Solder Alloy Powder থাকে না।

## 05. Solder Wire

### ৫.১ Solder Wire কী?

**Solder Wire** হলো Solder Alloy দিয়ে তৈরি সরু তার, যা Soldering Iron ব্যবহার করে Component ও PCB Pad-এর মধ্যে Connection তৈরি করতে ব্যবহৃত হয়।

![Rosin-Core Solder Wire — Electronics Soldering-এর জন্য Flux-যুক্ত সরু তার](/images/volume-01/part-02/solder-wire.jpg)

### ৫.২ Solder Wire-এর উপাদান

Solder Wire বিভিন্ন Alloy দিয়ে তৈরি হতে পারে।

উদাহরণ:

- `Sn63/Pb37`
- `Sn60/Pb40`
- `SAC305`
- অন্যান্য Lead-Free Alloy

### ৫.৩ Solder Wire-এর Diameter

Solder Wire বিভিন্ন Diameter-এ পাওয়া যায়।

উদাহরণ:

- `0.3 mm`
- `0.5 mm`
- `0.6 mm`
- `0.8 mm`
- `1.0 mm`

Fine-Pitch SMD Component-এর জন্য ছোট Diameter-এর Wire সুবিধাজনক হতে পারে।

### ৫.৪ Flux-Core Solder Wire

অনেক Solder Wire-এর ভেতরে Flux থাকে। একে **Flux-Core Solder Wire** বলা হয়।

Solder Wire-এর ভেতরের Flux গলে Soldering-এর সময় Surface Wetting উন্নত করতে সাহায্য করে।

![Flux-Core Solder Wire Cross-Section — ধাতব Alloy তারের ভেতরে অবস্থিত Flux Core](/images/volume-01/part-08/flux-core-solder-cross-section.jpg)

### ৫.৫ Solder Wire ব্যবহারের নিয়ম

1. Soldering Iron-এর Tip পরিষ্কার করুন।
2. Tip-এ অল্প Solder দিয়ে Tin করুন।
3. PCB Pad ও Component Terminal গরম করুন।
4. Solder Wire Joint-এর কাছে ধরুন।
5. প্রয়োজনীয় পরিমাণ Solder দিন।
6. Solder গলে Joint তৈরি হলে Wire সরিয়ে নিন।
7. এরপর Iron সরিয়ে Joint ঠান্ডা হতে দিন।

### ৫.৬ সাধারণ ভুল

- অতিরিক্ত Solder ব্যবহার করা।
- Solder Wire সরাসরি Iron-এর Tip-এ গলিয়ে Pad-এ জমা করা।
- অপরিষ্কার Pad-এ Solder করা।
- অতিরিক্ত সময় Heat দেওয়া।
- Component নড়াচড়া করার সময় Solder ঠান্ডা হতে দেওয়া।

## 06. Soldering Iron Operation

### ৬.১ Soldering Iron কী?

**Soldering Iron** হলো একটি Electrical Heating Tool, যা Metal Tip-কে গরম করে Solder গলানোর কাজে ব্যবহৃত হয়।

![Temperature-Controlled Soldering Station (Weller WTCP-S) — Control Unit, Handpiece ও Stand](/images/volume-01/part-02/soldering-station.jpg)

### ৬.২ Soldering Iron-এর প্রধান অংশ

![সাধারণ Hand Soldering Iron (60W) — Heating Element, Metal Barrel ও Handle](/images/volume-01/part-02/soldering-iron.jpg)

- Heating Element
- Soldering Tip
- Temperature Sensor
- Handle
- Power Cable
- Temperature Controller

### ৬.৩ Soldering Station কী?

**Soldering Station** হলো Temperature-Controlled Soldering System।

এতে সাধারণত থাকে:

- Main Control Unit
- Soldering Handpiece
- Temperature Display
- Temperature Adjustment
- Tip Holder

### ৬.৪ Soldering Tip-এর ধরন

![Soldering Iron Tip Styles — Conical, Chisel, Bevel এবং Hoof/Spoon Tip-এর আকৃতি ও তুলনা](/images/volume-01/part-03/soldering-tip-types.png)

![Fine Conical Micro-Soldering Tip — সূক্ষ্ম SMD কাজের Tip (আকার বোঝাতে মুদ্রার পাশে)](/images/volume-01/part-08/micro-soldering-bit.jpg)

| Tip Type | ব্যবহার |
|---|---|
| Conical | ছোট ও সূক্ষ্ম কাজ |
| Chisel | সাধারণ SMD ও Pad Soldering |
| Bevel | Solder Dragging ও Wider Pad |
| Hoof | বিশেষ Drag Soldering |
| Knife | নির্দিষ্ট Rework ও Solder Removal |

### ৬.৫ Temperature Selection

Soldering Temperature নির্ভর করে:

- Solder Alloy
- Tip Size
- PCB Copper Area
- Component Size
- Thermal Mass
- কাজের ধরন

প্রাথমিক ধারণা হিসেবে:

| কাজ | আনুমানিক Temperature Range |
|---|---|
| সাধারণ Leaded Soldering | `300-350°C` |
| সাধারণ Lead-Free Soldering | `330-380°C` |
| ছোট SMD Component | কাজ অনুযায়ী প্রায় `300-350°C` |
| বড় Ground Pad | উপযুক্ত Tip ও Thermal Control প্রয়োজন |

এগুলো কোনো Universal Setting নয়। প্রকৃত Temperature Board, Alloy ও Equipment অনুযায়ী নির্ধারণ করতে হবে।

### ৬.৬ Soldering Iron ব্যবহারের নিয়ম

1. Station চালু করুন।
2. উপযুক্ত Tip নির্বাচন করুন।
3. Temperature Set করুন।
4. Tip গরম হলে পরিষ্কার করুন।
5. Tip-এ অল্প Solder দিয়ে Tin করুন।
6. কাজের সময় Tip পরিষ্কার রাখুন।
7. কাজ শেষে Tip-এ অল্প Solder রেখে Station বন্ধ করুন।

### ৬.৭ Tip Maintenance

- Brass Wool বা উপযুক্ত Tip Cleaner ব্যবহার করুন।
- অতিরিক্ত ঘষাঘষি করবেন না।
- Tip শুকনো অবস্থায় দীর্ঘ সময় গরম রাখবেন না।
- Tip-এ Protective Solder Layer বজায় রাখুন।
- ক্ষয়প্রাপ্ত Tip পরিবর্তন করুন।

### ৬.৮ Common Problem

| সমস্যা | সম্ভাব্য কারণ |
|---|---|
| Solder গলছে না | Temperature কম বা Tip খারাপ |
| Solder Pad-এ বসছে না | Oxidation বা Flux সমস্যা |
| Tip কালো হয়ে যাচ্ছে | Oxidation বা Maintenance সমস্যা |
| PCB Pad উঠে যাচ্ছে | অতিরিক্ত Heat বা Mechanical Force |
| Joint দুর্বল | Poor Wetting বা Improper Heating |

> **সতর্কতা:** Soldering Iron-এর Tip খুব গরম থাকে। হাত দিয়ে স্পর্শ করবেন না। Stand ব্যবহার করুন এবং কাজের জায়গায় Fume Extractor রাখুন।

## 07. Hot Air Station Operation

### ৭.১ Hot Air Station কী?

**Hot Air Station** হলো এমন একটি Electronics Rework Tool, যা নিয়ন্ত্রিত গরম বাতাসের মাধ্যমে Solder গলিয়ে SMD Component খুলতে বা বসাতে ব্যবহৃত হয়।

![ACCTA 301 Hot Air ও Soldering Rework Station — Air, Heater ও Temperature Control Unit](/images/volume-01/part-02/hot-air-rework-station.jpg)

### ৭.২ Hot Air Station-এর প্রধান অংশ

- Main Control Unit
- Hot Air Handpiece
- Heating Element
- Air Pump বা Fan
- Temperature Control
- Airflow Control
- Nozzle

### ৭.৩ Hot Air Station-এর কাজ

- SMD Resistor খুলতে।
- Capacitor খুলতে।
- Diode খুলতে।
- MOSFET খুলতে।
- Connector Rework করতে।
- কিছু IC Rework করতে।

### ৭.৪ Temperature ও Airflow

Hot Air Station ব্যবহার করার সময় দুইটি বিষয় গুরুত্বপূর্ণ:

- **Temperature:** বাতাসের তাপমাত্রা কত হবে।
- **Airflow:** কত পরিমাণ বাতাস প্রবাহিত হবে।

Temperature বেশি কিন্তু Airflow বেশি হলে Component সরে যেতে পারে। আবার Temperature কম হলে Solder ঠিকমতো গলবে না।

### ৭.৫ Nozzle Selection

Nozzle Component-এর আকার ও কাজ অনুযায়ী নির্বাচন করতে হয়।

- **Small Nozzle:** ছোট SMD Component
- **Medium Nozzle:** সাধারণ Rework
- **Large Nozzle:** বড় Component বা Wider Area
- **Special Nozzle:** নির্দিষ্ট IC Package

### ৭.৬ Hot Air দিয়ে Component খোলার পদ্ধতি

![Hot Air Rework Operation — Nozzle ও Vacuum Pickup ব্যবহার করে Fine-Pitch QFP IC খোলা](/images/volume-01/part-03/hot-air-rework-operation.jpg)

![Heat-Resistant Kapton Tape — আশপাশের Plastic Connector ও Sensitive Component Shield করার জন্য](/images/volume-01/part-02/kapton-tape.jpg)

![PCB Holder-এ আটকানো Circuit Board — স্থিরভাবে Soldering ও Rework করার প্রস্তুতি](/images/volume-01/part-03/pcb-holder-clamped.jpg)

1. Motherboard থেকে Adapter ও Battery বিচ্ছিন্ন করুন।
2. PCB স্থিরভাবে Holder-এ রাখুন।
3. Component-এর আশপাশ পরীক্ষা করুন।
4. প্রয়োজনীয় Flux ব্যবহার করুন।
5. উপযুক্ত Nozzle নির্বাচন করুন।
6. Temperature ও Airflow সেট করুন।
7. আশপাশের Sensitive Component প্রয়োজন অনুযায়ী Shield করুন।
8. Component ও Pad-এ নিয়ন্ত্রিতভাবে Heat দিন।
9. Solder গলে গেলে Tweezer দিয়ে হালকাভাবে Component তুলুন।
10. জোর করে Component টানবেন না।

### ৭.৭ Hot Air দিয়ে Component বসানো

1. Pad পরিষ্কার করুন।
2. প্রয়োজন অনুযায়ী Solder Paste বা উপযুক্ত Solder ব্যবহার করুন।
3. Component সঠিকভাবে Position করুন।
4. Controlled Hot Air দিন।
5. Solder Reflow হলে Component সঠিকভাবে বসেছে কি না দেখুন।
6. ঠান্ডা হওয়ার পর Microscope দিয়ে Inspection করুন।

### ৭.৮ Common Mistakes

- অতিরিক্ত Temperature।
- অতিরিক্ত Airflow।
- এক জায়গায় দীর্ঘ সময় Heat দেওয়া।
- Component-এর ওপর সরাসরি অতিরিক্ত Heat।
- আশপাশের Plastic Connector Shield না করা।
- PCB Preheating প্রয়োজন হলেও তা না করা।

### ৭.৯ গুরুত্বপূর্ণ সতর্কতা

> **সতর্কতা:** CPU, GPU ও BGA Rework-এর জন্য শুধু Hot Air Station যথেষ্ট নয়। এ ধরনের কাজের জন্য উপযুক্ত Preheater, BGA Rework Equipment, Temperature Profiling এবং অভিজ্ঞতা প্রয়োজন।

## 08. SMD Resistor Replacement

### ৮.১ SMD Resistor কী?

**SMD Resistor** হলো Surface Mount Technology ব্যবহার করে তৈরি ছোট Resistor, যা PCB-এর Surface-এর Pad-এর ওপর বসানো হয়।

![PCB-তে SMD Resistor (472 = 4.7kΩ) — Surface Mount Pad-এ Solder করা দুটি Resistor](/images/volume-01/part-05/smd-resistors-pcb.jpg)

### ৮.২ Resistor নষ্ট হওয়ার কারণ

- Overcurrent
- Excessive Voltage
- Physical Damage
- Improper Soldering
- Corrosion
- Thermal Damage

### ৮.৩ Resistor Replacement-এর আগে যা জানতে হবে

- Resistance Value
- Tolerance
- Power Rating
- Package Size
- Voltage Rating (প্রাসঙ্গিক হলে)
- Temperature Coefficient
- Circuit Function

### ৮.৪ Resistor পরিবর্তনের পদ্ধতি

**ধাপ ১: Faulty Resistor শনাক্ত করুন**

Schematic বা Boardview থেকে Resistor-এর Reference Designator ও Value যাচাই করুন।

**ধাপ ২: Power বিচ্ছিন্ন করুন**

Adapter ও Battery খুলে ফেলুন।

**ধাপ ৩: Flux ব্যবহার করুন**

Resistor-এর দুই পাশে অল্প Flux দিন।

**ধাপ ৪: Component খুলুন**

দুই প্রান্তের Solder গরম করে Tweezer দিয়ে Resistor সরান। প্রয়োজনে Hot Air ব্যবহার করুন।

**ধাপ ৫: Pad পরিষ্কার করুন**

Solder Wick ব্যবহার করে অতিরিক্ত Solder সরান।

**ধাপ ৬: নতুন Resistor বসান**

সঠিক Value ও Package-এর Resistor Pad-এর ওপর Position করুন।

**ধাপ ৭: Solder করুন**

দুই পাশের Pad-এ ভালো Joint তৈরি করুন।

**ধাপ ৮: পরীক্ষা করুন**

- Alignment
- Solder Joint
- Continuity
- Resistance
- পাশের Pad-এর সঙ্গে Short আছে কি না

### ৮.৫ Common Mistake

একই আকারের Resistor হলেই একই Value হবে না।

**উদাহরণ:** একটি `10kΩ` Resistor-এর পরিবর্তে `1kΩ` Resistor বসালে Circuit-এর আচরণ পরিবর্তিত হতে পারে।

## 09. Capacitor Replacement

### ৯.১ Capacitor Replacement কেন প্রয়োজন?

Capacitor Short, Leakage, Physical Damage অথবা Electrical Specification পরিবর্তনের কারণে নষ্ট হতে পারে।

![SMD Ceramic (MLCC) Capacitor — Carrier Tape-এ সংরক্ষিত Non-Polarized Capacitor](/images/volume-01/part-05/ceramic-capacitor-mlcc.jpg)

### ৯.২ Capacitor পরিবর্তনের আগে যা যাচাই করবেন

- Capacitance
- Voltage Rating
- Dielectric Type
- Package Size
- Temperature Rating
- `ESR`
- Polarity (যদি Polarized হয়)

### ৯.৩ Ceramic Capacitor Replacement

Ceramic Capacitor সাধারণত **Non-Polarized**।

Replacement-এর ক্ষেত্রে একই বা Circuit Design অনুযায়ী গ্রহণযোগ্য Capacitance, Voltage Rating এবং Dielectric Specification নির্বাচন করতে হবে।

### ৯.৪ Electrolytic Capacitor Replacement

Electrolytic Capacitor সাধারণত **Polarized**।

এখানে অবশ্যই:

- Positive Terminal
- Negative Terminal

সঠিকভাবে বসাতে হবে।

উল্টো Polarity-তে বসালে Capacitor ক্ষতিগ্রস্ত হতে পারে এবং গুরুতর ক্ষেত্রে ফেটে যেতে পারে।

![ক্ষতিগ্রস্ত ও ফেটে যাওয়া Electrolytic Capacitor — Polarized Capacitor পরিবর্তনের বাস্তব উদাহরণ](/images/volume-01/part-05/electrolytic-swollen-fault.jpg)

### ৯.৫ Capacitor Replacement Procedure

1. Board Power বিচ্ছিন্ন করুন।
2. Capacitor-এর চার্জ নিরাপদভাবে Discharge করুন।
3. Capacitor-এর Value ও Polarity যাচাই করুন।
4. Flux ব্যবহার করুন।
5. Hot Air বা উপযুক্ত Soldering Technique দিয়ে Component খুলুন।
6. Pad পরিষ্কার করুন।
7. নতুন Capacitor সঠিক Position-এ বসান।
8. Solder Joint তৈরি করুন।
9. Multimeter দিয়ে Short ও Continuity পরীক্ষা করুন।
10. প্রয়োজন অনুযায়ী Capacitance ও `ESR` যাচাই করুন।

### ৯.৬ গুরুত্বপূর্ণ সতর্কতা

> **সতর্কতা:** কোনো Ceramic Capacitor Short হলে একই Rail-এর অন্য Component-ও পরীক্ষা করতে হবে। শুধু Capacitor পরিবর্তন করে Power দেওয়ার আগে নিশ্চিত হতে হবে যে Short-এর মূল কারণ দূর হয়েছে।

## 10. Diode Replacement

### ১০.১ Diode Replacement কেন প্রয়োজন?

Diode Short, Open, Leakage অথবা Electrical Specification পরিবর্তনের কারণে নষ্ট হতে পারে।

![1N4007 Diode-এর Cathode Polarity Band — ধূসর/সাদা দাগ দেখে Orientation চিহ্নিতকরণ](/images/volume-01/part-05/diode-pn-1n4007.jpg)

![TVS Protection Diode (1.5KE সিরিজ) — Cathode Marking-সহ পাওয়ার প্রোটেকশন Diode](/images/volume-01/part-05/tvs-diode.jpg)

### ১০.২ Replacement-এর আগে যা জানতে হবে

- Diode Type
- Reverse Voltage
- Forward Current
- Forward Voltage Drop
- Power Dissipation
- Package
- Polarity

### ১০.৩ Diode-এর Polarity

সাধারণ Diode-এর **Cathode** পাশে Band বা Marking থাকে।

PCB-তে Diode-এর Polarity Marking থাকতে পারে। নতুন Diode বসানোর আগে পুরোনো Component-এর Orientation এবং Schematic যাচাই করুন।

### ১০.৪ Diode Replacement Procedure

1. Power বিচ্ছিন্ন করুন।
2. Diode-এর Part Number ও Type শনাক্ত করুন।
3. Datasheet থেকে Specification যাচাই করুন।
4. Flux ব্যবহার করুন।
5. Hot Air বা Soldering Iron দিয়ে পুরোনো Diode খুলুন।
6. Pad পরিষ্কার করুন।
7. নতুন Diode-এর Polarity মিলিয়ে বসান।
8. Solder করুন।
9. Diode Mode দিয়ে পরীক্ষা করুন।
10. Circuit-এর Short ও Voltage Condition যাচাই করুন।

### ১০.৫ Replacement-এর সময় ভুল

- Cathode ও Anode উল্টো বসানো।
- ভুল Voltage Rating-এর Diode ব্যবহার।
- Schottky-এর পরিবর্তে সাধারণ Silicon Diode বসানো।
- TVS Diode-এর Specification না মিলিয়ে পরিবর্তন করা।

> **মনে রাখবেন:** সব Diode দেখতে একই রকম হলেও তাদের Electrical Characteristics এক নয়।

## 11. MOSFET Replacement

### ১১.১ MOSFET কেন পরিবর্তন করতে হয়?

**MOSFET** হলো Motherboard-এর Power Circuit-এর অন্যতম গুরুত্বপূর্ণ Component।

এটি Short, Gate Damage, Overheating অথবা Switching Failure-এর কারণে নষ্ট হতে পারে।

![Laptop Motherboard-এ Dual 8-Pin P-Channel MOSFET (4407A) ও Current Sense Resistor (R010)](/images/volume-01/part-05/p-channel-mosfet.jpg)

### ১১.২ MOSFET Replacement-এর আগে যা যাচাই করবেন

- N-Channel নাকি P-Channel
- Drain-Source Voltage
- Continuous Drain Current
- `RDS(on)`
- Gate Threshold Voltage
- Gate Charge
- Package
- Pinout
- Thermal Characteristics

### ১১.৩ শুধু একই Package হলেই হবে না

ধরুন, একটি Motherboard-এ `8-Pin` MOSFET আছে। আপনি অন্য একটি `8-Pin` MOSFET পেলেন।

দুটির Package একই হলেও Electrical Specification ও Pinout আলাদা হতে পারে। তাই Datasheet যাচাই ছাড়া MOSFET পরিবর্তন করা উচিত নয়।

![DPAK Package N-Channel Power MOSFET — PCB Pad-এ সোল্ডার করা Gate, Drain ও Source](/images/volume-01/part-05/n-channel-mosfet.jpg)

### ১১.৪ MOSFET Replacement Procedure

1. Motherboard-এর Power বিচ্ছিন্ন করুন।
2. Schematic থেকে MOSFET-এর Reference Designator শনাক্ত করুন।
3. Datasheet থেকে Pinout যাচাই করুন।
4. Gate, Drain ও Source-এর Connection বুঝুন।
5. Flux ব্যবহার করুন।
6. উপযুক্ত Hot Air Setting ব্যবহার করে পুরোনো MOSFET খুলুন।
7. PCB Pad পরিষ্কার করুন।
8. নতুন MOSFET সঠিক Orientation-এ বসান।
9. Solder Joint তৈরি করুন।
10. Multimeter দিয়ে Gate, Drain ও Source-এর মধ্যে অস্বাভাবিক Short আছে কি না পরীক্ষা করুন।
11. Power দেওয়ার আগে সংশ্লিষ্ট Circuit পরীক্ষা করুন।

### ১১.৫ MOSFET পরিবর্তনের পর পরীক্ষা

- Gate-Source Resistance
- Drain-Source Condition
- Input Voltage
- Gate Drive Signal
- Output Voltage
- Abnormal Heating

### ১১.৬ Common Mistake

MOSFET নষ্ট হওয়ার কারণ যদি Gate Driver IC বা অন্য কোনো Circuit Fault হয়, তাহলে শুধু MOSFET পরিবর্তন করলে নতুন MOSFET আবার নষ্ট হতে পারে। তাই **Root Cause Diagnosis** জরুরি।

## 12. Solder Bridge Removal

### ১২.১ Solder Bridge কী?

যখন পাশাপাশি থাকা দুইটি বা একাধিক PCB Pad-এর মধ্যে অনাকাঙ্ক্ষিত Solder Connection তৈরি হয়, তখন তাকে **Solder Bridge** বলা হয়।

![SMD Solder Bridge ও Defect তুলনা — পাশে থাকা Pad/Pin-এর Short ও সাধারণ ৬টি Defect নির্দেশিকা](/images/volume-01/part-08/solder-defects-guide.svg)

### ১২.২ Solder Bridge কেন হয়?

- অতিরিক্ত Solder ব্যবহার।
- বেশি Solder Paste।
- Fine-Pitch Component ভুলভাবে Solder করা।
- Improper Hot Air Rework।
- Soldering Iron-এর Tip অতিরিক্ত Solder বহন করা।

### ১২.৩ Solder Bridge-এর সমস্যা

- Short Circuit
- IC কাজ না করা
- Power Rail Short
- Signal Distortion
- Component Damage

### ১২.৪ Solder Bridge দূর করার পদ্ধতি

**পদ্ধতি ১: Solder Wick**

![Braided Copper Desoldering Wick — অতিরিক্ত Solder ও Bridge শোষণ করে সরানোর তার](/images/volume-01/part-02/desoldering-wick.jpg)

1. Solder Bridge-এর ওপর Flux দিন।
2. Solder Wick Bridge-এর ওপর রাখুন।
3. Soldering Iron দিয়ে Wick গরম করুন।
4. অতিরিক্ত Solder Wick-এর মধ্যে শোষিত হবে।
5. Bridge দূর হলে Wick সরিয়ে নিন।

**পদ্ধতি ২: Soldering Iron**

উপযুক্ত Tip ব্যবহার করে নিয়ন্ত্রিতভাবে অতিরিক্ত Solder সরানো যায়।

**পদ্ধতি ৩: Drag Soldering**

Fine-Pitch IC-এর ক্ষেত্রে উপযুক্ত Flux ও Soldering Tip ব্যবহার করে অতিরিক্ত Solder সরানো যায়।

### ১২.৫ কাজ শেষে পরীক্ষা

- Microscope দিয়ে Pad পরীক্ষা করুন।
- Continuity পরীক্ষা করুন।
- Adjacent Pin-এর মধ্যে Short আছে কি না দেখুন।
- সংশ্লিষ্ট Signal Line পরীক্ষা করুন।

> **সতর্কতা:** Solder Bridge দূর করার সময় অতিরিক্ত চাপ দিলে IC Pin বা PCB Pad ক্ষতিগ্রস্ত হতে পারে।

## 13. Pad Cleaning

### ১৩.১ PCB Pad কী?

**PCB Pad** হলো PCB-এর Copper Surface-এর নির্দিষ্ট অংশ, যেখানে Component-এর Terminal Solder করা হয়।

Component Replacement-এর সময় Pad পরিষ্কার রাখা অত্যন্ত জরুরি।

![Copper Solder Wick Macro (1 mm Scale) — পরিষ্কার ও সূক্ষ্ম Pad Cleaning-এর জন্য ব্যবহৃত Braid](/images/volume-01/part-08/solder-wick-closeup.jpg)

![পরিষ্কার ও Tinned BGA/SMD PCB Pad Array — অতিরিক্ত Solder সরানোর পর Pad ও Via Inspection](/images/volume-01/part-08/solder-ball-grid.jpg)

### ১৩.২ Pad Cleaning কেন প্রয়োজন?

- পুরোনো Solder সরানো।
- Oxidation কমানো।
- নতুন Component-এর জন্য Surface প্রস্তুত করা।
- Solder Joint উন্নত করা।
- Pad-এর ক্ষতি হয়েছে কি না পরীক্ষা করা।

### ১৩.৩ Pad Cleaning-এর Tools

- Solder Wick
- Soldering Iron
- Flux
- Fine Tweezers
- Microscope
- `IPA`
- Lint-Free Swab

### ১৩.৪ Pad Cleaning Procedure

1. পুরোনো Component খুলুন।
2. Pad-এর ওপর Flux দিন।
3. Solder Wick Pad-এর ওপর রাখুন।
4. Soldering Iron দিয়ে নিয়ন্ত্রিত Heat দিন।
5. অতিরিক্ত Solder Wick-এর মধ্যে চলে যাবে।
6. Pad-এর Surface পরীক্ষা করুন।
7. প্রয়োজন হলে `IPA` দিয়ে পরিষ্কার করুন।
8. Microscope দিয়ে Pad-এর অবস্থা দেখুন।

### ১৩.৫ Pad Damage-এর লক্ষণ

- Copper Pad উঠে যাওয়া।
- Pad-এর Shape পরিবর্তিত হওয়া।
- PCB Surface থেকে Pad বিচ্ছিন্ন হওয়া।
- Copper Track ছিঁড়ে যাওয়া।
- Pad-এর সঙ্গে Track-এর Connection বিচ্ছিন্ন হওয়া।

### ১৩.৬ Pad পরিষ্কারের সময় সতর্কতা

- Solder Wick ব্যবহার করার সময় অতিরিক্ত চাপ দেবেন না।
- Wick ঠান্ডা হওয়ার আগে টেনে সরাবেন না। এতে Pad উঠে যাওয়ার ঝুঁকি থাকে।

## 14. PCB Cleaning

### ১৪.১ PCB Cleaning কী?

**PCB Cleaning** হলো Motherboard বা অন্য Electronic Circuit Board থেকে Dust, Dirt, Oil, Flux Residue এবং অন্যান্য Contamination পরিষ্কার করার প্রক্রিয়া।

![High-Purity Isopropyl Alcohol (IPA ≥99.8%) — Flux Residue, Oil ও Dirt পরিষ্কারের দ্রবণ](/images/volume-01/part-02/isopropyl-alcohol.jpg)

### ১৪.২ PCB পরিষ্কার করার কারণ

- Electrical Leakage কমানো।
- Corrosion-এর ঝুঁকি কমানো।
- Flux Residue অপসারণ।
- Dust ও Dirt দূর করা।
- Inspection সহজ করা।
- PCB-এর অবস্থা পরিষ্কারভাবে দেখা।

### ১৪.৩ PCB Cleaning-এর Tools

- Isopropyl Alcohol (`IPA`)
- ESD-Safe Brush
- Lint-Free Wipes
- Soft Cleaning Brush
- Compressed Air
- Microscope
- Fume Extractor

### ১৪.৪ IPA কী?

`IPA`-এর পূর্ণরূপ **Isopropyl Alcohol**।

Electronics Cleaning-এ সাধারণত **High-Purity IPA** ব্যবহার করা হয়। এটি অনেক ধরনের Flux Residue, Oil ও Dirt পরিষ্কার করতে সাহায্য করে।

### ১৪.৫ PCB Cleaning Procedure

1. Motherboard থেকে Adapter ও Battery বিচ্ছিন্ন করুন।
2. সব Power Source বিচ্ছিন্ন আছে কি না নিশ্চিত করুন।
3. PCB-এর ওপর Dust থাকলে Soft Brush ব্যবহার করুন।
4. প্রয়োজন অনুযায়ী `IPA` ব্যবহার করুন।
5. ESD-Safe Brush দিয়ে আলতোভাবে পরিষ্কার করুন।
6. Lint-Free Wipe দিয়ে অতিরিক্ত Liquid সরান।
7. Board সম্পূর্ণ শুকাতে দিন।
8. Microscope দিয়ে Inspection করুন।

### ১৪.৬ Cleaning-এর সময় সতর্কতা

- Board-এ Power থাকা অবস্থায় Cleaning করবেন না।
- `IPA` দাহ্য, তাই আগুন বা Spark থেকে দূরে রাখুন।
- Battery ও Display-এর মতো সংবেদনশীল অংশে Liquid প্রবেশ করতে দেবেন না।
- Speaker, Microphone ও কিছু Adhesive অংশের Compatibility বিবেচনা করুন।
- পরিষ্কারের পর Board পুরোপুরি শুকানোর আগে Power দেবেন না।

> **বিশেষ কথা:** সব PCB-তে নির্বিচারে পানি বা Chemical ব্যবহার করা যাবে না। Cleaning Agent অবশ্যই Component, Coating এবং PCB Material-এর সঙ্গে Compatible হতে হবে।

## 15. Flux Removal

### ১৫.১ Flux Residue কী?

Soldering-এর সময় Flux ব্যবহার করার পর PCB-এর Surface-এ কিছু অবশিষ্ট পদার্থ থাকতে পারে। এটিকে **Flux Residue** বলা হয়।

Flux-এর ধরন অনুযায়ী Residue-এর বৈশিষ্ট্য আলাদা হতে পারে।

![পরিষ্কার SMD PCB Area — Flux Residue অপসারণের পর Component ও Pad-এর স্পষ্ট Inspection](/images/volume-01/part-02/pcb-cleaning-brush.jpg)

### ১৫.২ Flux Residue কেন পরিষ্কার করবেন?

- PCB-এর Surface পরিষ্কার রাখতে।
- Inspection সহজ করতে।
- Contamination কমাতে।
- কিছু Flux-এর Corrosive বা Conductive Residue দূর করতে।
- Fine-Pitch IC-এর Pin পরিষ্কার রাখতে।

### ১৫.৩ Flux Removal-এর পদ্ধতি

1. Flux-এর Type শনাক্ত করুন।
2. Manufacturer-এর Cleaning Recommendation দেখুন।
3. উপযুক্ত Cleaning Agent নির্বাচন করুন।
4. PCB-এর নির্দিষ্ট অংশে Cleaning Agent ব্যবহার করুন।
5. উপযুক্ত Brush দিয়ে আলতোভাবে পরিষ্কার করুন।
6. Lint-Free Material দিয়ে Residue সরান।
7. সম্পূর্ণ শুকিয়ে নিন।

### ১৫.৪ No-Clean Flux কি পরিষ্কার করতে হয়?

No-Clean Flux-এর অর্থ হলো নির্দিষ্ট Process Condition-এ এর Residue রেখে দেওয়া যেতে পারে।

তবে:

- অতিরিক্ত Flux ব্যবহার করলে Residue জমতে পারে।
- High-Impedance Circuit-এ Residue সমস্যা তৈরি করতে পারে।
- Microscope Inspection-এর জন্য Cleaning প্রয়োজন হতে পারে।
- Flux Manufacturer-এর নির্দেশনা অনুসরণ করতে হবে।

### ১৫.৫ সাধারণ ভুল

সব Flux-এর জন্য একই Cleaning Method ব্যবহার করা।

Water-Soluble Flux-এর Residue নির্দিষ্ট পদ্ধতিতে পরিষ্কার করতে হয়। আবার কিছু No-Clean Flux `IPA` দিয়ে সহজে পরিষ্কার নাও হতে পারে। তাই Flux-এর Datasheet অনুযায়ী Cleaning করতে হবে।

## 16. PCB Corrosion Cleaning

### ১৬.১ PCB Corrosion কী?

**PCB Corrosion** হলো PCB-এর Copper Track, Pad, Connector অথবা Metal Surface-এ Chemical Reaction-এর কারণে ক্ষয় সৃষ্টি হওয়া।

ল্যাপটপ ও ডেস্কটপ মাদারবোর্ডে Liquid Damage-এর কারণে Corrosion দেখা যেতে পারে।

![গুরুতর Battery Leakage ও Liquid Damage Corrosion — IC Pin ও PCB Track-এ সবুজ/সাদা Oxidation](/images/volume-01/part-01/liquid-damage-corrosion.jpg)

### ১৬.২ Corrosion-এর কারণ

- পানি প্রবেশ করা।
- চা, কফি বা অন্যান্য Liquid Spill।
- Humidity।
- Battery Leakage।
- Chemical Contamination।
- দীর্ঘদিন ভেজা অবস্থায় থাকা।

### ১৬.৩ Corrosion-এর লক্ষণ

- Copper Track কালো বা সবুজ হয়ে যাওয়া।
- Connector Pin ক্ষয় হওয়া।
- Solder Joint দুর্বল হওয়া।
- Component-এর Terminal ক্ষতিগ্রস্ত হওয়া।
- PCB-এর ওপর সাদা বা সবুজ Residue।
- Track Open হয়ে যাওয়া।

### ১৬.৪ Corrosion Cleaning Procedure

**ধাপ ১: Power বিচ্ছিন্ন করুন**

Adapter ও Battery খুলে ফেলুন।

**ধাপ ২: Visual Inspection**

Microscope দিয়ে Corrosion-এর পরিমাণ ও অবস্থান শনাক্ত করুন।

**ধাপ ৩: Component Inspection**

Corrosion Component-এর নিচে প্রবেশ করেছে কি না দেখুন।

**ধাপ ৪: Cleaning Agent নির্বাচন**

Contamination-এর ধরন ও PCB Material অনুযায়ী উপযুক্ত Cleaning Agent নির্বাচন করুন।

**ধাপ ৫: Cleaning**

উপযুক্ত Brush ও Cleaning Agent ব্যবহার করে Corrosion ও Residue পরিষ্কার করুন।

**ধাপ ৬: Damage Inspection**

- Pad ক্ষতিগ্রস্ত কি না।
- Track বিচ্ছিন্ন কি না।
- Connector Pin ক্ষয় হয়েছে কি না।
- Via Damage হয়েছে কি না।

**ধাপ ৭: Electrical Testing**

Continuity ও Resistance পরীক্ষা করে Circuit-এর Connection যাচাই করুন।

### ১৬.৫ Corrosion-এর পর PCB Repair

যদি Copper Track ক্ষতিগ্রস্ত হয়, তাহলে শুধু Cleaning করলেই হবে না। প্রয়োজনে:

- Damaged Copper সরানো।
- নতুন Jumper Wire দেওয়া।
- Pad Repair করা।
- Connector পরিবর্তন করা।
- Protective Coating ব্যবহার করা।

### ১৬.৬ গুরুত্বপূর্ণ সতর্কতা

> **সতর্কতা:** Liquid Damage হওয়ার পর Motherboard-এ Power দেওয়া বিপজ্জনক হতে পারে। কারণ Liquid ও Contamination-এর কারণে Short Circuit এবং Electrochemical Corrosion চলতে পারে। প্রথমে Power বিচ্ছিন্ন করে সম্পূর্ণ Inspection ও Cleaning করতে হবে।

## 17. Basic Jumper Wire Repair

### ১৭.১ Jumper Wire Repair কী?

PCB-এর Copper Track বা Connection বিচ্ছিন্ন হয়ে গেলে একটি উপযুক্ত Wire ব্যবহার করে সেই Electrical Connection পুনরায় তৈরি করাকে **Jumper Wire Repair** বলা হয়।

![Basic Jumper Wire Repair Step-by-Step — Cut Track শনাক্ত, Copper Expose, Enamelled Wire ও UV Mask Protection](/images/volume-01/part-08/jumper-wire-pad-repair.svg)

### ১৭.২ Jumper Wire কেন প্রয়োজন হয়?

- PCB Track Cut।
- Corrosion Damage।
- Pad উঠে যাওয়া।
- Connector Track বিচ্ছিন্ন।
- Via Damage।
- Physical PCB Damage।

### ১৭.৩ Jumper Wire-এর ধরন

সাধারণত ব্যবহার হতে পারে:

- Enamelled Copper Wire
- Insulated Fine Wire
- Fine Jumper Wire
- Appropriate Gauge Copper Wire

Wire নির্বাচন করতে হবে Current Capacity, Signal Type এবং Physical Space অনুযায়ী।

### ১৭.৪ Jumper Wire Repair-এর Tools

- Microscope
- Fine Tweezers
- Soldering Iron
- Flux
- Jumper Wire
- `IPA`
- Multimeter
- UV Mask বা উপযুক্ত Protective Material

### ১৭.৫ Jumper Wire Repair Procedure

**ধাপ ১: Damaged Track শনাক্ত করুন**

Schematic বা Boardview ব্যবহার করে Track-এর দুই প্রান্ত শনাক্ত করুন।

**ধাপ ২: Connection বুঝুন**

কোন Signal বা Power Rail বিচ্ছিন্ন হয়েছে তা নিশ্চিত করুন।

**ধাপ ৩: Copper Surface প্রস্তুত করুন**

প্রয়োজন অনুযায়ী Damaged Area-এর Protective Coating সরিয়ে উপযুক্ত Copper Expose করুন।

**ধাপ ৪: Wire প্রস্তুত করুন**

প্রয়োজনীয় দৈর্ঘ্যের Jumper Wire কেটে নিন। Enamelled Wire হলে প্রান্তের Enamel যথাযথভাবে সরাতে হবে।

**ধাপ ৫: Wire Solder করুন**

Wire-এর এক প্রান্ত প্রথম Connection Point-এ এবং অন্য প্রান্ত দ্বিতীয় Point-এ Solder করুন।

**ধাপ ৬: Mechanical Stability**

Wire যেন নড়াচড়া না করে এবং আশপাশের Component-এর সঙ্গে Short না হয় তা নিশ্চিত করুন।

**ধাপ ৭: Electrical Testing**

Multimeter দিয়ে দুই প্রান্তের Continuity পরীক্ষা করুন। পাশের Signal বা Ground-এর সঙ্গে অনাকাঙ্ক্ষিত Short আছে কি না দেখুন।

**ধাপ ৮: Protection**

প্রয়োজন অনুযায়ী UV Mask বা উপযুক্ত Protective Coating ব্যবহার করুন।

### ১৭.৬ Jumper Wire নির্বাচন

| Circuit Type | বিবেচ্য বিষয় |
|---|---|
| Low-Current Signal | পাতলা Wire ব্যবহার হতে পারে |
| High-Current Power Rail | যথেষ্ট Current Capacity |
| High-Speed Signal | Impedance ও Signal Integrity |
| Ground Connection | Low Resistance ও Mechanical Strength |
| Clock Line | Signal Integrity ও Routing |

### ১৭.৭ Jumper Wire Repair-এর ভুল

- ভুল Track-এর সঙ্গে Connection করা।
- অতিরিক্ত লম্বা Wire ব্যবহার।
- খুব পাতলা Wire ব্যবহার।
- আশপাশের Pad-এর সঙ্গে Short তৈরি করা।
- Mechanical Protection না দেওয়া।
- High-Speed Signal-এ অনুপযুক্ত Jumper Routing।

> **বিশেষ সতর্কতা:** সব Track-এ সাধারণ Jumper Wire ব্যবহার করা যায় না। High-Speed Differential Pair, Controlled Impedance Signal এবং Sensitive RF Line-এর Repair-এর জন্য বিশেষ Design ও Technique প্রয়োজন।

## 18. Connector Replacement

### ১৮.১ Connector কী?

**Connector** হলো এমন একটি Electrical Component, যার মাধ্যমে PCB এবং অন্য Device বা Cable-এর মধ্যে সংযোগ তৈরি হয়।

Laptop Motherboard-এ বিভিন্ন ধরনের Connector থাকে।

![Laptop Motherboard Overview (MacBook Pro A1278) — Display, Battery, SATA, Fan, USB ও Keyboard Connector](/images/volume-01/part-08/laptop-motherboard-connectors.jpg)

![SMD DC Power Jack Connector — Laptop Charging Port ও Mechanical Anchor Tab](/images/volume-01/part-08/dc-jack-smd-connector.jpg)

![USB Type-C Connector Cross-Section — সূক্ষ্ম Signal Pin, Shell ও Internal Contact গঠন](/images/volume-01/part-08/usb-c-cross-section.jpg)

### ১৮.২ Motherboard-এ ব্যবহৃত Connector

- DC Jack Connector
- USB Connector
- USB Type-C Connector
- HDMI Connector
- Display Connector
- Keyboard Connector
- Touchpad Connector
- Battery Connector
- Fan Connector
- Speaker Connector
- SATA Connector

### ১৮.৩ Connector Fault-এর কারণ

- Physical Damage
- Broken Pin
- Corrosion
- Loose Solder Joint
- Broken PCB Pad
- Connector Housing Damage
- Improper Cable Insertion

### ১৮.৪ Connector Replacement-এর আগে

- Connector-এর Part Number যাচাই করুন।
- Pin Count মিলিয়ে নিন।
- Pitch ও Package মিলিয়ে নিন।
- Pinout যাচাই করুন।
- Mechanical Orientation দেখুন।
- Power ও Signal Pin শনাক্ত করুন।

### ১৮.৫ Connector Replacement Procedure

1. Motherboard থেকে Power বিচ্ছিন্ন করুন।
2. Connector-এর চারপাশ পরীক্ষা করুন।
3. Schematic বা Boardview দিয়ে Pin Connection বুঝুন।
4. Flux ব্যবহার করুন।
5. Connector-এর Pin ও Mechanical Anchor-এর Solder যথাযথভাবে গরম করুন।
6. Solder সম্পূর্ণ গললে Connector খুলুন।
7. Pad পরিষ্কার করুন।
8. PCB Pad ক্ষতিগ্রস্ত হয়েছে কি না পরীক্ষা করুন।
9. নতুন Connector সঠিক Position-এ বসান।
10. Mechanical Anchor ও Signal Pin Solder করুন।
11. Microscope দিয়ে Inspection করুন।
12. Continuity ও Short Test করুন।

### ১৮.৬ ZIF Connector কী?

`ZIF`-এর পূর্ণরূপ **Zero Insertion Force**।

এটি সাধারণত **Flat Flexible Cable (`FFC`)** বা **Flexible Printed Circuit (`FPC`)** সংযুক্ত করতে ব্যবহৃত হয়।

ZIF Connector-এর Lock Mechanism থাকে। Cable খুলতে বা লাগাতে হলে Lock সঠিকভাবে খুলতে ও বন্ধ করতে হয়।

![ZIF / FPC Ribbon Cable Connector — Lock Mechanism আলতোভাবে খুলে Flat Flex Cable খোলা ও লাগানোর নিয়ম](/images/volume-01/part-08/zif-fpc-connector-open.jpg)

### ১৮.৭ Connector Replacement-এর সময় ভুল

- Lock না খুলে Cable টেনে বের করা।
- Connector-এর Pin Damage করা।
- ভুল Orientation-এ বসানো।
- Mechanical Anchor Solder না করা।
- Pad Lift করে ফেলা।
- Fine-Pitch Pin-এর মধ্যে Solder Bridge তৈরি করা।

> **মনে রাখবেন:** অনেক সময় Connector নষ্ট হয় না; বরং Cable, Lock অথবা Connector-এর Solder Joint সমস্যা তৈরি করে। তাই পরিবর্তনের আগে সবকিছু পরীক্ষা করতে হবে।

## 19. Soldering Quality Inspection

### ১৯.১ Soldering Quality Inspection কী?

**Soldering Quality Inspection** হলো Solder Joint, Component Position, PCB Pad এবং Electrical Connection পরীক্ষা করে কাজের মান যাচাই করার প্রক্রিয়া।

![Stereo Microscope Inspection Setup — PCB Holder-এ আটকানো Laptop Motherboard-এর Solder Joint পরীক্ষা](/images/volume-01/part-03/microscope-smd-inspection.jpg)

একজন দক্ষ Technician-এর কাজ শুধু Component বসানো নয়; Component বসানোর পর Joint ঠিক হয়েছে কি না তা নিশ্চিত করাও জরুরি।

### ১৯.২ Visual Inspection

Microscope বা Magnifying Glass ব্যবহার করে পরীক্ষা করুন:

- Component সঠিকভাবে বসেছে কি না।
- Solder Joint সঠিক হয়েছে কি না।
- Solder Bridge আছে কি না।
- Pad Lift হয়েছে কি না।
- Component-এর Orientation ঠিক আছে কি না।
- অতিরিক্ত Flux Residue আছে কি না।

### ১৯.৩ ভালো Solder Joint-এর বৈশিষ্ট্য

- ভালো Wetting।
- Pad ও Terminal-এর সঙ্গে দৃঢ় Connection।
- কোনো Crack নেই।
- পাশের Pad-এর সঙ্গে Short নেই।
- Component সঠিক Position-এ আছে।
- Solder-এর পরিমাণ উপযুক্ত।

### ১৯.৪ Bad Solder Joint-এর ধরন

![Cracked Cold Solder Joint — Magnifying Lens-এ ক্ষতিগ্রস্ত ও ফাটা Solder Joint শনাক্তকরণ](/images/volume-01/part-08/broken-solder-joint.jpg)

![Cracked Solder Ring Close-Up (J404) — Thermal Cycling বা Mechanical Stress-এ তৈরি Ring Crack](/images/volume-01/part-08/cracked-solder-joint-closeup.jpg)

![Cold Solder Joint Macro — অপর্যাপ্ত Heating বা Wetting-এ তৈরি দুর্বল Joint](/images/volume-01/part-03/cold-solder-joint.jpg)

- **Cold Solder Joint:** পর্যাপ্ত Heating বা Wetting না হওয়ার কারণে দুর্বল Joint তৈরি হয়।
- **Solder Bridge:** পাশাপাশি থাকা দুইটি Pad অনাকাঙ্ক্ষিতভাবে যুক্ত হয়ে যায়।
- **Insufficient Solder:** Joint-এ পর্যাপ্ত Solder না থাকার কারণে Connection দুর্বল হতে পারে।
- **Excessive Solder:** অতিরিক্ত Solder-এর কারণে Short বা Inspection সমস্যা তৈরি হতে পারে।
- **Lifted Pad:** অতিরিক্ত Heat বা Mechanical Force-এর কারণে PCB Pad উঠে যায়।
- **Cracked Joint:** Mechanical Stress বা Thermal Cycling-এর কারণে Joint-এ Crack তৈরি হয়।

### ১৯.৫ Electrical Inspection

Visual Inspection-এর পর Electrical Test করতে হবে:

- Continuity Test
- Resistance Test
- Diode Test
- Voltage Test
- Short Circuit Test

কোন Test প্রয়োজন হবে তা Component ও Circuit-এর ধরন অনুযায়ী নির্ধারণ করতে হবে।

### ১৯.৬ Functional Testing

শেষে Motherboard-এর Function পরীক্ষা করতে হবে।

যেমন:

- Power On হচ্ছে কি না।
- Charging হচ্ছে কি না।
- USB কাজ করছে কি না।
- Display Output আসছে কি না।
- Keyboard ও Touchpad কাজ করছে কি না।
- Fan Control স্বাভাবিক কি না।
- সংশ্লিষ্ট Power Rail সঠিক আছে কি না।

### ১৯.৭ Soldering Quality Checklist

| নং | Inspection Point | যাচাই |
|---|---|---|
| ১ | Component Position | সঠিক |
| ২ | Component Orientation | সঠিক |
| ৩ | Solder Joint | ভালো |
| ৪ | Solder Bridge | নেই |
| ৫ | Pad Damage | নেই |
| ৬ | Excess Solder | নেই |
| ৭ | Flux Residue | পরিষ্কার |
| ৮ | Continuity | সঠিক |
| ৯ | Short Circuit | নেই |
| ১০ | Functional Test | সফল |

## Part 08-এর Practical Laboratory Work

এই Part ভালোভাবে শেখার জন্য নিচের Practical Task-গুলো হাতে-কলমে করতে হবে।

| নং | Practical Task | শেখার বিষয় |
|---|---|---|
| ১ | Through-Hole Soldering Practice | Basic Soldering |
| ২ | SMD Soldering Practice | Surface Mount Soldering |
| ৩ | Leaded ও Lead-Free Solder তুলনা | Solder Alloy |
| ৪ | বিভিন্ন Flux ব্যবহার | Flux Selection |
| ৫ | Solder Paste প্রয়োগ | Paste Application |
| ৬ | Solder Wire দিয়ে Joint তৈরি | Hand Soldering |
| ৭ | Soldering Iron Tip পরিবর্তন ও Maintenance | Tool Operation |
| ৮ | Hot Air Station পরিচালনা | Hot Air Rework |
| ৯ | SMD Resistor Replacement | Component Replacement |
| ১০ | Ceramic Capacitor Replacement | Capacitor Rework |
| ১১ | Diode Replacement | Polarity ও Rework |
| ১২ | MOSFET Replacement | Power Component Rework |
| ১৩ | Solder Bridge Removal | Solder Wick |
| ১৪ | PCB Pad Cleaning | Pad Preparation |
| ১৫ | PCB Cleaning | PCB Maintenance |
| ১৬ | Flux Residue Removal | PCB Cleaning |
| ১৭ | Corroded PCB Cleaning | Liquid Damage Repair |
| ১৮ | Jumper Wire Repair | PCB Track Repair |
| ১৯ | Connector Replacement | Connector Rework |
| ২০ | Solder Joint Inspection | Quality Control |

## গুরুত্বপূর্ণ প্রশ্ন ও উত্তর

**১. Soldering কী?**

> **উত্তর:** Solder গলিয়ে দুইটি বা একাধিক Metal Surface-এর মধ্যে Electrical ও Mechanical Connection তৈরির প্রক্রিয়া।

**২. Leaded Solder-এর একটি পরিচিত Alloy কী?**

> **উত্তর:** `Sn63/Pb37`।

**৩. Lead-Free Solder-এর একটি পরিচিত Alloy কী?**

> **উত্তর:** `SAC305`।

**৪. Flux-এর কাজ কী?**

> **উত্তর:** Oxidation কমানো এবং Solder-এর Wetting উন্নত করতে সাহায্য করা।

**৫. Solder Paste কী দিয়ে তৈরি?**

> **উত্তর:** Solder Alloy Powder ও Flux Medium দিয়ে।

**৬. Solder Wire-এর কাজ কী?**

> **উত্তর:** Soldering Iron ব্যবহার করে PCB Pad ও Component Terminal-এর মধ্যে Connection তৈরি করা।

**৭. Soldering Iron-এর Temperature কত হওয়া উচিত?**

> **উত্তর:** এটি Solder Alloy, Tip, PCB ও Component-এর ওপর নির্ভর করে। নির্দিষ্ট কাজ অনুযায়ী Temperature নির্বাচন করতে হয়।

**৮. Hot Air Station-এর কাজ কী?**

> **উত্তর:** গরম বাতাস ব্যবহার করে SMD Component খোলা ও বসানো।

**৯. Solder Bridge কী?**

> **উত্তর:** পাশাপাশি থাকা দুইটি বা একাধিক Pad-এর মধ্যে অনাকাঙ্ক্ষিত Solder Connection।

**১০. Solder Wick কী কাজে লাগে?**

> **উত্তর:** PCB থেকে অতিরিক্ত Solder সরাতে।

**১১. Pad Lift কী?**

> **উত্তর:** অতিরিক্ত Heat বা Mechanical Force-এর কারণে PCB-এর Copper Pad উঠে যাওয়া।

**১২. IPA-এর পূর্ণরূপ কী?**

> **উত্তর:** Isopropyl Alcohol।

**১৩. No-Clean Flux মানে কি কখনো পরিষ্কার করতে হয় না?**

> **উত্তর:** না। পরিস্থিতি ও Manufacturer-এর নির্দেশনা অনুযায়ী পরিষ্কার করার প্রয়োজন হতে পারে।

**১৪. Jumper Wire Repair কেন করা হয়?**

> **উত্তর:** PCB Track বা Electrical Connection বিচ্ছিন্ন হলে পুনরায় Connection তৈরি করতে।

**১৫. Connector পরিবর্তনের আগে কী যাচাই করতে হয়?**

> **উত্তর:** Pin Count, Pitch, Pinout, Orientation, Package ও Electrical Specification।

**১৬. MOSFET পরিবর্তনের আগে কী যাচাই করতে হবে?**

> **উত্তর:** N-Channel/P-Channel, Pinout, Voltage Rating, Current Rating, `RDS(on)`, Gate Characteristics এবং Package।

**১৭. Solder Joint Inspection কেন গুরুত্বপূর্ণ?**

> **উত্তর:** দুর্বল Joint, Solder Bridge, Pad Damage ও Electrical Connection-এর সমস্যা শনাক্ত করতে।

## Part 08 শেষে আপনার শেখার লক্ষ্য

এই Part সম্পন্ন করার পর আপনার নিচের Practical Skill অর্জন করা উচিত:

- [ ] Soldering-এর মৌলিক নিয়ম বুঝতে পারা।
- [ ] Leaded ও Lead-Free Solder-এর পার্থক্য জানা।
- [ ] বিভিন্ন Flux ও Solder Paste ব্যবহার করতে পারা।
- [ ] সঠিক Solder Wire নির্বাচন করতে পারা।
- [ ] Soldering Iron সঠিকভাবে পরিচালনা ও Maintenance করতে পারা।
- [ ] Hot Air Station-এর Temperature ও Airflow নিয়ন্ত্রণ করতে পারা।
- [ ] SMD Resistor ও Capacitor পরিবর্তন করতে পারা।
- [ ] Diode ও MOSFET Replacement করতে পারা।
- [ ] Solder Bridge নিরাপদে দূর করতে পারা।
- [ ] PCB Pad পরিষ্কার করতে পারা।
- [ ] PCB ও Flux Residue পরিষ্কার করতে পারা।
- [ ] Corrosion শনাক্ত ও পরিষ্কার করতে পারা।
- [ ] Basic Jumper Wire Repair করতে পারা।
- [ ] বিভিন্ন Connector পরিবর্তন করতে পারা।
- [ ] Microscope দিয়ে Solder Joint Inspection করতে পারা।
- [ ] Component Replacement-এর পর Electrical ও Functional Test করতে পারা।

## Volume 01-এর সমাপ্তি

আপনার **Volume 01**-এর আটটি Part এখন সম্পূর্ণ হলো।

| Part | বিষয় |
|---|---|
| [Part 01](/docs/1/1) | Introduction to Computer Hardware Repairing |
| [Part 02](/docs/1/2) | Complete Repairing Tools & Equipment |
| [Part 03](/docs/1/3) | Tools Operation, Selection & Maintenance |
| [Part 04](/docs/1/4) | Basic Electricity & Electronics |
| [Part 05](/docs/1/5) | Electronic Components - Identification & Working Principles |
| [Part 06](/docs/1/6) | Component Testing & Identification |
| [Part 07](/docs/1/7) | Basic Digital Electronics for Repairing |
| [Part 08](/docs/1/8) | Soldering & Basic PCB Repairing |

> **শেষ পরামর্শ:** Volume 01-এর বিষয়গুলো পড়ার পাশাপাশি বাস্তবে একটি পুরোনো ও অপ্রয়োজনীয় Motherboard নিয়ে অনুশীলন করুন। বিশেষ করে SMD Component খোলা, নতুন Component বসানো, Pad Cleaning, Solder Bridge Removal এবং Jumper Wire Repair - এই পাঁচটি কাজে ভালো দক্ষতা অর্জন করুন। এগুলো পরবর্তী Chip-Level Repairing শেখার জন্য অত্যন্ত গুরুত্বপূর্ণ ভিত্তি।

> **Part 08 সম্পন্ন - Soldering & Basic PCB Repairing | Volume 01 সম্পন্ন**
