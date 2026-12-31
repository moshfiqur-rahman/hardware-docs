> **Volume 01:** Basic Electronics, Tools & Repairing Fundamentals | **Level:** Beginner to Intermediate | **Topic:** Basic Electricity & Electronics

**বেসিক ইলেকট্রিসিটি ও ইলেকট্রনিক্স**

এই Part-এ আমরা বিদ্যুতের একদম মৌলিক বিষয়গুলো থেকে শুরু করে Laptop Motherboard-এ বিদ্যুৎ কীভাবে কাজ করে, কীভাবে বিভিন্ন Electrical Measurement করতে হয় এবং কীভাবে Voltage, Current, Resistance ও Power-এর সম্পর্ক বুঝতে হয় - সেগুলো বিস্তারিত শিখব।

ল্যাপটপ বা ডেস্কটপ মাদারবোর্ড রিপেয়ারিংয়ের ক্ষেত্রে শুধু Multimeter চালাতে জানলেই হয় না। কোন লাইনে কত Voltage থাকার কথা, Current কীভাবে প্রবাহিত হচ্ছে, কোথায় Resistance অস্বাভাবিক, কোন জায়গায় Short Circuit হয়েছে - এসব বুঝতে হলে Electricity-এর মৌলিক ধারণা পরিষ্কার থাকা জরুরি।

এই Part শেষ করার পর একজন শিক্ষার্থী Electrical Fundamentals বুঝে পরবর্তী Electronics ও Component Testing-এর বিষয়গুলো শেখার জন্য প্রস্তুত হবে।

## 01. Electricity কী?

### ১.১ Electricity-এর পরিচয়

Electricity বা বিদ্যুৎ হলো বৈদ্যুতিক চার্জের উপস্থিতি এবং এর চলাচল বা পারস্পরিক ক্রিয়ার সঙ্গে সম্পর্কিত একটি প্রাকৃতিক ঘটনা।

সহজভাবে বললে, কোনো পরিবাহকের (Conductor) মধ্যে Electric Charge-এর চলাচলকে আমরা সাধারণভাবে বিদ্যুৎ প্রবাহ হিসেবে বুঝি।

আমাদের চারপাশের বিভিন্ন ইলেকট্রনিক ডিভাইস বিদ্যুতের সাহায্যে কাজ করে। যেমন:

- Laptop
- Desktop Computer
- Mobile Phone
- Television
- Router
- Charger
- Monitor
- Motherboard

### ১.২ Electric Charge কী?

Electric Charge হলো পদার্থের একটি মৌলিক বৈশিষ্ট্য, যার কারণে বৈদ্যুতিক আকর্ষণ ও বিকর্ষণ সৃষ্টি হয়।

Electric Charge প্রধানত দুই ধরনের:

- **Positive Charge (+)**
- **Negative Charge (-)**

পরমাণুর (Atom) মধ্যে তিন ধরনের প্রধান কণা থাকে:

![পরমাণুর গঠন - Nucleus-এ Proton (+) ও Neutron (0) এবং বাইরে Electron (−)](/images/volume-01/part-04/atom-charge-structure.svg)

| কণার নাম | চার্জ | অবস্থান |
|---|---|---|
| Proton | Positive (+) | Nucleus |
| Electron | Negative (-) | Nucleus-এর বাইরে |
| Neutron | Neutral | Nucleus |

Electron-এর চলাচল ও Electric Charge-এর পার্থক্য বিদ্যুৎ প্রবাহ বোঝার ক্ষেত্রে গুরুত্বপূর্ণ।

### ১.৩ Electricity কীভাবে তৈরি হয়?

বিদ্যুৎ বিভিন্ন পদ্ধতিতে উৎপন্ন করা যায়।

1. **Chemical Reaction**

   Battery-এর ভিতরে রাসায়নিক বিক্রিয়ার মাধ্যমে Electrical Potential Difference তৈরি হয়।

   উদাহরণ:

   - Laptop Battery
   - Mobile Battery
   - AA Battery

2. **Electromagnetic Induction**

   চৌম্বক ক্ষেত্রের পরিবর্তনের মাধ্যমে বিদ্যুৎ উৎপন্ন করা যায়।

   উদাহরণ:

   - Generator
   - Power Station

3. **Solar Energy**

   Solar Panel সূর্যের আলোকে Electrical Energy-তে রূপান্তর করে।

4. **Static Electricity**

   দুটি বস্তু ঘর্ষণের ফলে একটি বস্তুতে অতিরিক্ত চার্জ জমা হতে পারে।

   উদাহরণ:

   - চুলে চিরুনি ঘষলে কাগজের ছোট টুকরা আকৃষ্ট হওয়া।
   - শরীরে Static Charge জমে কোনো ধাতব বস্তু স্পর্শ করলে ছোট Spark অনুভব করা।

### ১.৪ Electricity-এর গুরুত্বপূর্ণ ধরন

প্রাথমিকভাবে বিদ্যুৎকে দুইভাবে বোঝা যায়:

- **Static Electricity:** কোনো বস্তুর পৃষ্ঠে Electric Charge জমে থাকা।
- **Current Electricity:** Electric Charge-এর প্রবাহের মাধ্যমে বিদ্যুৎ প্রবাহ সৃষ্টি হওয়া।

Computer Hardware Repairing-এ আমরা মূলত **Current Electricity** নিয়ে কাজ করব। পাশাপাশি Static Electricity থেকে Motherboard ও অন্যান্য Sensitive Component-কে সুরক্ষিত রাখতেও শিখতে হবে।

### ১.৫ Computer Hardware-এ Electricity-এর গুরুত্ব

একটি Laptop Motherboard-এ বিভিন্ন Voltage Rail থাকে। প্রতিটি Rail নির্দিষ্ট Component বা Circuit-কে বিদ্যুৎ সরবরাহ করে।

যেমন:

- `19V` Input Rail
- `5V` Rail
- `3.3V` Rail
- `1.8V` Rail
- CPU Core Voltage
- RAM Voltage

এখানে প্রতিটি Voltage-এর কাজ আলাদা।

উদাহরণস্বরূপ, Laptop-এর DC Jack দিয়ে Adapter থেকে বিদ্যুৎ Motherboard-এ প্রবেশ করে। এরপর Power Management Circuit প্রয়োজন অনুযায়ী বিভিন্ন Voltage তৈরি করে বিভিন্ন Component-এ সরবরাহ করে।

### ১.৬ Practical Example

ধরা যাক, একটি Laptop একেবারেই Power On হচ্ছে না। সম্ভাব্য সমস্যাগুলো হতে পারে:

- Adapter থেকে বিদ্যুৎ আসছে না।
- DC Jack নষ্ট।
- Input Fuse Open।
- MOSFET নষ্ট।
- Input Voltage Motherboard-এ পৌঁছাচ্ছে না।
- কোনো Voltage Rail Short হয়ে আছে।

এই সমস্যাগুলো খুঁজে বের করতে Electricity-এর মৌলিক ধারণা প্রয়োজন।

> **মনে রাখবেন:** বিদ্যুৎ শুধু Voltage নয়। Voltage, Current, Resistance এবং Power - সবকিছুর সম্মিলিত সম্পর্ক বুঝতে হবে।

## 02. Voltage কী?

### ২.১ Voltage-এর সংজ্ঞা

Voltage বা বৈদ্যুতিক বিভব পার্থক্য (Potential Difference) হলো দুটি বিন্দুর মধ্যে প্রতি একক Electric Charge স্থানান্তরের জন্য প্রয়োজনীয় শক্তির পরিমাণ।

সহজভাবে বললে, কোনো Electrical Circuit-এর দুটি পয়েন্টের মধ্যে বৈদ্যুতিক Potential-এর পার্থক্যকে Voltage বলা হয়।

- **Voltage-এর প্রতীক:** `V`
- **Voltage-এর একক:** `Volt (V)`
- **Voltage পরিমাপ করার যন্ত্র:** Voltmeter অথবা Digital Multimeter (DMM)

### ২.২ Voltage কীভাবে কাজ করে?

Voltage-কে অনেক সময় পানির চাপের সঙ্গে তুলনা করা হয়।

- পানির চাপ = **Voltage**
- পানির প্রবাহ = **Current**
- পাইপের বাধা = **Resistance**

![পানির চাপের তুলনায় Voltage (V), Current (I) ও Resistance (R)-এর সম্পর্ক](/images/volume-01/part-04/voltage-water-analogy.svg)

পানির চাপ যত বেশি হবে, অন্যান্য বিষয় অপরিবর্তিত থাকলে পানির প্রবাহ তত বাড়তে পারে। একইভাবে একটি Circuit-এ Resistance অপরিবর্তিত থাকলে Voltage বাড়লে Current-ও বাড়ে। এটি **Ohm's Law** দিয়ে ব্যাখ্যা করা যায়।

### ২.৩ Voltage-এর প্রকারভেদ

Voltage প্রধানত দুই ধরনের:

#### A. DC Voltage

DC-এর পূর্ণরূপ **Direct Current**।

DC Circuit-এ সাধারণত নির্দিষ্ট Polarity থাকে। অর্থাৎ Positive এবং Negative Terminal চিহ্নিত করা যায়।

উদাহরণ:

- `1.5V` Battery
- `3.7V` Lithium Battery
- `12V` DC Adapter
- `19V` Laptop Adapter

#### B. AC Voltage

AC-এর পূর্ণরূপ **Alternating Current**।

AC Voltage সময়ের সঙ্গে তার মান ও Polarity পরিবর্তন করে।

উদাহরণ:

- বাসাবাড়ির বিদ্যুৎ সরবরাহ
- AC Generator Output
- বিদ্যুৎ বিতরণ ব্যবস্থা

### ২.৪ Voltage কীভাবে পরিমাপ করবেন?

![Digital Multimeter দিয়ে Battery-এর DC Voltage পরিমাপের সঠিক Probe সংযোগ ও Mode](/images/volume-01/part-04/multimeter-dc-voltage-measure.jpg)

Digital Multimeter দিয়ে DC Voltage পরিমাপ করার নিয়ম:

1. Multimeter-এর Black Probe `COM` Port-এ লাগান।
2. Red Probe `V/Ω` Port-এ লাগান।
3. Multimeter-কে DC Voltage Mode-এ রাখুন।
4. প্রয়োজন অনুযায়ী Range নির্বাচন করুন, যদি Meter Manual Range হয়।
5. Black Probe Negative বা Reference Point-এ ধরুন।
6. Red Probe Positive বা যে পয়েন্টের Voltage মাপবেন সেখানে ধরুন।
7. Display-তে Voltage Reading দেখুন।

> **উদাহরণ:** একটি Laptop Adapter-এর Output `19V` হওয়ার কথা। Multimeter দিয়ে মাপার পর যদি `19.2V` পাওয়া যায়, তাহলে Adapter-এর Output Voltage প্রায় `19V`। তবে শুধু Voltage পাওয়া গেলেই Adapter ভালো - এমন সিদ্ধান্ত নেওয়া যাবে না। Load-এর অধীনে Voltage স্থিতিশীল আছে কি না, সেটিও গুরুত্বপূর্ণ।

### ২.৫ Voltage-এর Prefix

| একক | প্রতীক | মান |
|---|---|---|
| Kilovolt | `kV` | `1000V` |
| Volt | `V` | `1V` |
| Millivolt | `mV` | `0.001V` |
| Microvolt | `µV` | `0.000001V` |

উদাহরণ:

```text
1V = 1000mV
3.3V = 3300mV
```

### ২.৬ Motherboard-এ Voltage কোথায় ব্যবহার হয়?

| Voltage | সম্ভাব্য ব্যবহার |
|---|---|
| `19V` | Laptop Adapter Input |
| `12V` | Fan বা অন্যান্য Circuit |
| `5V` | USB ও বিভিন্ন Controller Circuit |
| `3.3V` | Logic ও Standby Circuit |
| `1.8V` | বিভিন্ন Digital IC |
| `1.2V` | নির্দিষ্ট RAM বা Logic Rail |
| CPU Core Voltage | Processor Core |

> **নোট:** এগুলো সাধারণ উদাহরণ। Motherboard Model, Platform এবং Circuit Design অনুযায়ী Voltage ভিন্ন হতে পারে।

### ২.৭ Voltage সম্পর্কিত Common Mistakes

- Multimeter ভুল Mode-এ রাখা।
- Probe ভুল Port-এ লাগানো।
- DC Circuit-এ AC Mode ব্যবহার করা।
- Ground Reference ঠিক না করে Measurement করা।
- Voltage Reading-কে সবসময় Circuit Healthy মনে করা।
- Live Circuit-এ Resistance Mode ব্যবহার করা।

> **বিশেষ সতর্কতা:** Live Circuit-এ Resistance বা Continuity Measurement করবেন না। এতে Meter ক্ষতিগ্রস্ত হতে পারে এবং ভুল Reading পাওয়া যায়।

## 03. Current কী?

### ৩.১ Current-এর সংজ্ঞা

Electric Current বা বৈদ্যুতিক প্রবাহ হলো কোনো নির্দিষ্ট সময়ের মধ্যে একটি বিন্দু দিয়ে যে পরিমাণ Electric Charge প্রবাহিত হয়।

সহজভাবে বললে, Circuit-এর মধ্যে Electric Charge কত দ্রুত প্রবাহিত হচ্ছে, সেটিই Current।

- **Current-এর প্রতীক:** `I`
- **Current-এর একক:** `Ampere (A)`
- **Current পরিমাপ করার যন্ত্র:** Ammeter, Digital Multimeter, Clamp Meter

### ৩.২ Current কীভাবে প্রবাহিত হয়?

একটি Closed Electrical Circuit তৈরি হলে Voltage-এর কারণে Charge Movement হতে পারে।

উদাহরণ: Battery-এর Positive Terminal থেকে একটি Load-এর মধ্য দিয়ে Circuit সম্পন্ন হয়ে Negative Terminal-এ ফিরে যাওয়ার পথ তৈরি হলে Current প্রবাহিত হতে পারে।

এখানে দুটি ধারণা জানা জরুরি:

- **Conventional Current Flow:** প্রচলিতভাবে Current-কে Positive থেকে Negative দিকে প্রবাহিত হিসেবে দেখানো হয়।
- **Electron Flow:** ধাতব Conductor-এ Electron-এর প্রকৃত Drift Direction সাধারণত Negative থেকে Positive দিকে।

Circuit Diagram ও Electronics Engineering-এ **Conventional Current Direction** বেশি ব্যবহৃত হয়।

![Conventional Current Flow (+ থেকে −) ও Electron Flow (− থেকে +)-এর তুলনা](/images/volume-01/part-04/conventional-vs-electron-flow.svg)

### ৩.৩ Current-এর প্রকারভেদ

#### A. Direct Current (DC)

যে Current-এর Direction একদিকে থাকে, তাকে DC Current বলা হয়।

উদাহরণ:

- Battery
- Laptop Motherboard
- DC Power Supply

#### B. Alternating Current (AC)

যে Current-এর Direction সময়ের সঙ্গে পরিবর্তিত হয়, তাকে AC Current বলা হয়।

উদাহরণ:

- বাসাবাড়ির AC Supply
- AC Generator

### ৩.৪ Current-এর একক

| একক | প্রতীক | সম্পর্ক |
|---|---|---|
| Ampere | `A` | `1A` |
| Milliampere | `mA` | `0.001A` |
| Microampere | `µA` | `0.000001A` |

```text
1A = 1000mA
1mA = 1000µA
```

### ৩.৫ Current কীভাবে পরিমাপ করবেন?

![Digital Multimeter-কে Circuit-এর সঙ্গে Series-এ সংযুক্ত করে Current পরিমাপ (ও Parallel সংযোগের সতর্কতা)](/images/volume-01/part-04/multimeter-series-current.svg)

Digital Multimeter দিয়ে Current পরিমাপ করতে হলে Meter-কে Circuit-এর সঙ্গে **Series**-এ যুক্ত করতে হয়।

প্রক্রিয়া:

1. Circuit-এর Power বন্ধ করুন।
2. Multimeter-এর Black Probe `COM` Port-এ রাখুন।
3. Red Probe প্রয়োজন অনুযায়ী `mA` অথবা `A` Port-এ লাগান।
4. Multimeter-কে উপযুক্ত Current Mode-এ রাখুন।
5. Circuit-এর একটি সংযোগ বিচ্ছিন্ন করুন।
6. Multimeter-কে সেই Circuit-এর সঙ্গে Series-এ সংযুক্ত করুন।
7. নিরাপদভাবে Power দিন এবং Reading পর্যবেক্ষণ করুন।

> **গুরুত্বপূর্ণ:** Current Measurement-এর সময় Multimeter-কে কখনো সরাসরি Battery বা Power Supply-এর Positive ও Negative Terminal-এর মধ্যে **Parallel**-এ লাগাবেন না। এতে Short Circuit হতে পারে এবং Meter বা Power Source ক্ষতিগ্রস্ত হতে পারে।

### ৩.৬ Laptop Repairing-এ Current Measurement

Laptop Repairing-এ DC Power Supply দিয়ে Current Consumption পর্যবেক্ষণ করা গুরুত্বপূর্ণ।

উদাহরণস্বরূপ, একটি Laptop Motherboard DC Power Supply-এর মাধ্যমে সঠিক Input Voltage পেয়ে সংযুক্ত হলে বিভিন্ন অবস্থায় Current Consumption পরিবর্তিত হতে পারে:

- Motherboard Standby অবস্থায়।
- Power Button Press করার সময়।
- CPU ও RAM Initialize হওয়ার সময়।
- BIOS POST হওয়ার সময়।
- Operating System Boot হওয়ার সময়।

Current Consumption দেখে প্রাথমিক ধারণা পাওয়া যায় Circuit-এর কোন পর্যায়ে সমস্যা হতে পারে। তবে শুধু Current Reading দিয়ে নির্দিষ্ট IC বা Component নষ্ট বলে নিশ্চিত হওয়া যায় না।

### ৩.৭ Current সম্পর্কিত গুরুত্বপূর্ণ বিষয়

- Current সবসময় Circuit-এর Load ও Voltage-এর ওপর নির্ভর করে।
- Circuit-এর Resistance বেড়ে গেলে একই Voltage-এ Current কমতে পারে।
- Short Circuit হলে Current অস্বাভাবিকভাবে বেড়ে যেতে পারে।
- Power Supply-এর **Current Limit** হলো সর্বোচ্চ অনুমোদিত Current-এর সীমা; এটি সবসময় Circuit-এর প্রকৃত Current Consumption নয়।

## 04. Resistance কী?

### ৪.১ Resistance-এর সংজ্ঞা

Resistance বা বৈদ্যুতিক রোধ হলো কোনো Electrical Component বা Material-এর এমন একটি বৈশিষ্ট্য, যা Electric Current-এর প্রবাহকে বাধা দেয়।

- **Resistance-এর প্রতীক:** `R`
- **Resistance-এর একক:** `Ohm (Ω)`
- **Resistance পরিমাপ করার যন্ত্র:** Ohmmeter অথবা Digital Multimeter

### ৪.২ Resistance কীভাবে কাজ করে?

একটি Electrical Circuit-এর মধ্যে Current প্রবাহিত হওয়ার সময় বিভিন্ন Component ও Material-এর কারণে বাধা সৃষ্টি হয়। এই বাধার পরিমাণকে Resistance বলা হয়।

> **উদাহরণ:** একটি Resistor-এর Resistance `100Ω`। একই Voltage প্রয়োগ করলে `100Ω` Resistor-এর মধ্য দিয়ে যে Current প্রবাহিত হবে, তা `10Ω` Resistor-এর তুলনায় কম হবে।

### ৪.৩ Resistance-এর একক

| একক | প্রতীক | মান |
|---|---|---|
| Mega Ohm | `MΩ` | `1,000,000Ω` |
| Kilo Ohm | `kΩ` | `1000Ω` |
| Ohm | `Ω` | `1Ω` |
| Milli Ohm | `mΩ` | `0.001Ω` |

```text
1kΩ = 1000Ω
1MΩ = 1,000,000Ω
```

### ৪.৪ Resistance কী কী বিষয়ের ওপর নির্ভর করে?

Resistance প্রধানত চারটি বিষয়ের ওপর নির্ভর করে:

- Material-এর ধরন।
- Conductor-এর দৈর্ঘ্য।
- Cross-sectional Area।
- Temperature।

Resistance-এর সূত্র:

```text
R = ρ × (L / A)
```

এখানে:

- `R` = Resistance
- `ρ` = Resistivity
- `L` = Conductor-এর দৈর্ঘ্য
- `A` = Cross-sectional Area

অর্থাৎ:

- দৈর্ঘ্য বাড়লে Resistance বাড়ে।
- Cross-sectional Area বাড়লে Resistance কমে।
- Material পরিবর্তিত হলে Resistance পরিবর্তিত হয়।
- Temperature পরিবর্তিত হলেও Resistance পরিবর্তিত হতে পারে।

### ৪.৫ Resistance কীভাবে মাপবেন?

![Digital Multimeter Resistance Mode-এ Resistor পরিমাপ (1.098 kΩ)](/images/volume-01/part-04/multimeter-resistance-measure.jpg)

1. Circuit-এর Power বন্ধ করুন।
2. প্রয়োজন হলে Battery বা Adapter Disconnect করুন।
3. Capacitor-এর মধ্যে Stored Charge নিরাপদভাবে Discharge হয়েছে কি না নিশ্চিত করুন।
4. Multimeter-কে Resistance Mode-এ রাখুন।
5. Probe দুটি Component-এর দুই পাশে ধরুন।
6. Display-তে Resistance Reading দেখুন।

> **সতর্কতা:** In-circuit Resistance Measurement-এ Parallel Path-এর কারণে Reading পরিবর্তিত হতে পারে। কোনো Component-এর প্রকৃত Resistance নিশ্চিত করতে প্রয়োজন অনুযায়ী Circuit থেকে একটি প্রান্ত বিচ্ছিন্ন করে Measurement করতে হয়।

### ৪.৬ Laptop Motherboard-এ Resistance

Motherboard-এর বিভিন্ন Voltage Rail-এ Ground-এর তুলনায় Resistance মাপা হয়। যেমন:

- `19V` Input Rail to Ground
- `5V` Rail to Ground
- `3.3V` Rail to Ground
- CPU Core Rail to Ground

যদি কোনো Rail-এ অস্বাভাবিক Low Resistance পাওয়া যায়, তাহলে Short Circuit বা স্বাভাবিক Low-Impedance Load - দুটোর যেকোনো একটি হতে পারে। বিশেষ করে CPU Core ও অন্যান্য Low-Voltage High-Current Rail-এ Low Resistance স্বাভাবিকও হতে পারে।

> **মনে রাখবেন:** শুধু Resistance কম দেখেই Short Circuit নিশ্চিত করা যাবে না।

### ৪.৭ Resistance ও Current-এর সম্পর্ক

Ohm's Law অনুযায়ী:

```text
I = V / R
```

অর্থাৎ একই Voltage-এ Resistance বাড়লে Current কমে যায় এবং Resistance কমলে Current বাড়ে।

## 05. Power কী?

### ৫.১ Power-এর সংজ্ঞা

Electrical Power হলো কোনো Electrical Circuit কত দ্রুত Electrical Energy ব্যবহার বা স্থানান্তর করছে তার পরিমাপ।

সহজভাবে বললে, একটি Electrical Device প্রতি সেকেন্ডে কত পরিমাণ Electrical Energy ব্যবহার করছে, সেটি Power দিয়ে বোঝানো হয়।

- **Power-এর প্রতীক:** `P`
- **Power-এর একক:** `Watt (W)`

### ৫.২ Power-এর সূত্র

DC Circuit-এর ক্ষেত্রে:

```text
P = V × I
```

এখানে:

- `P` = Power
- `V` = Voltage
- `I` = Current

**উদাহরণ:** একটি Laptop Adapter-এর Output হলো Voltage = `19V` এবং Current Rating = `3.42A`। তাহলে Adapter-এর Nominal Maximum Output Power:

```text
P = 19 × 3.42
P = 64.98W ≈ 65W
```

> **মনে রাখবেন:** Adapter-এর `65W` হলো তার সর্বোচ্চ নির্ধারিত Output Capacity। Laptop সবসময় `65W` ব্যবহার করবে - এমন নয়।

### ৫.৩ Power-এর অন্যান্য সূত্র

Ohm's Law ব্যবহার করে আরও দুটি সূত্র পাওয়া যায়:

```text
P = I² × R
P = V² / R
```

এই তিনটি সূত্রই বিভিন্ন Electrical Calculation-এ ব্যবহার হয়।

### ৫.৪ Laptop Adapter-এর Power Calculation

ধরা যাক, একটি Laptop Adapter-এর Specification:

- Output: `19V`
- Current: `4.74A`

তাহলে:

```text
P = 19 × 4.74
P = 90.06W ≈ 90W
```

অর্থাৎ Adapter-এর Output Capacity প্রায় `90W`।

![Laptop-এর বাস্তব Input Specification Label - +19V DC, 3.42A, 65W](/images/volume-01/part-04/laptop-adapter-label.jpg)

### ৫.৫ Power ও Energy-এর পার্থক্য

Power এবং Energy এক জিনিস নয়।

- **Power** হলো Energy ব্যবহারের হার। একক: `Watt (W)`।
- **Energy** হলো মোট ব্যবহৃত বা স্থানান্তরিত শক্তি। Electrical Energy-এর একটি প্রচলিত একক: `Kilowatt-hour (kWh)`।

**উদাহরণ:** `100W`-এর একটি Device যদি `10` ঘণ্টা চলে:

```text
Energy = 100W × 10h
Energy = 1000Wh = 1kWh
```

### ৫.৬ AC Power-এর Basic ধারণা

AC Circuit-এ Power হিসাব করার সময় **Power Factor** গুরুত্বপূর্ণ। Single-phase AC-এর ক্ষেত্রে:

```text
P = V × I × PF
```

এখানে `PF` = Power Factor। শুধু `Voltage × Current` করলে **Apparent Power (VA)** পাওয়া যায়; Power Factor বিবেচনায় **Real Power (W)** পাওয়া যায়।

## 06. AC ও DC-এর পার্থক্য

### ৬.১ AC কী?

AC-এর পূর্ণরূপ **Alternating Current**।

AC হলো এমন Electrical Current, যার Direction সময়ের সঙ্গে পরিবর্তিত হয়। AC Supply-তে Voltage-ও সময়ের সঙ্গে পরিবর্তিত হয়। বাসাবাড়ির বিদ্যুৎ সরবরাহ AC-এর একটি পরিচিত উদাহরণ।

### ৬.২ DC কী?

DC-এর পূর্ণরূপ **Direct Current**।

DC হলো এমন Current, যার Direction একদিকে থাকে। Battery এবং অধিকাংশ Laptop Motherboard-এর Internal Power Rail DC-তে কাজ করে।

### ৬.৩ AC ও DC-এর পার্থক্য

![AC (Alternating Current) ও DC (Direct Current) Waveform-এর তুলনামূলক চিত্র](/images/volume-01/part-04/ac-vs-dc-waveform.svg)

| বিষয় | AC | DC |
|---|---|---|
| পূর্ণরূপ | Alternating Current | Direct Current |
| Direction | পরিবর্তিত হয় | একদিকে থাকে |
| Voltage | সময়ের সঙ্গে পরিবর্তিত হয় | সাধারণত নির্দিষ্ট থাকে |
| Frequency | সাধারণত নির্দিষ্ট Frequency থাকে | Steady DC-এর Frequency শূন্য |
| Source | Grid, Generator | Battery, DC Supply |
| ব্যবহার | AC Power Distribution | Electronics Circuit |

### ৬.৪ AC থেকে DC কীভাবে তৈরি হয়?

![Laptop AC-DC Switching Power Adapter-এর Internal Stage Block Diagram](/images/volume-01/part-04/ac-dc-adapter-block-diagram.svg)

Laptop Adapter-এর কাজের একটি গুরুত্বপূর্ণ অংশ হলো AC থেকে DC তৈরি করা। সাধারণভাবে Switching Power Adapter-এর ভিতরে কয়েকটি গুরুত্বপূর্ণ Stage থাকে:

1. AC Input
2. Input Protection ও Filtering
3. Rectification
4. High-Voltage DC Bus
5. Switching Circuit
6. Transformer বা Isolation Stage
7. Secondary Rectification
8. Output Filtering ও Regulation

এরপর Adapter নির্দিষ্ট DC Output প্রদান করে।

> **বিশেষ সতর্কতা:** Adapter-এর Primary Side-এ বিপজ্জনক High Voltage থাকতে পারে। অভিজ্ঞতা ও যথাযথ Safety Equipment ছাড়া Adapter খুলে Live Measurement করবেন না।

### ৬.৫ Laptop Repairing-এ AC ও DC

- Laptop Adapter-এর Input Side-এ **AC Supply** থাকে।
- Adapter-এর Output Side-এ **DC Supply** থাকে।
- এই DC Voltage Laptop-এর Motherboard-এ প্রবেশ করে এবং Motherboard-এর বিভিন্ন Power Circuit প্রয়োজনীয় Voltage তৈরি করে।

## 07. Ohm's Law

### ৭.১ Ohm's Law কী?

Ohm's Law হলো Electricity-এর একটি মৌলিক নিয়ম, যা Voltage, Current এবং Resistance-এর মধ্যে সম্পর্ক ব্যাখ্যা করে। জার্মান পদার্থবিজ্ঞানী **Georg Simon Ohm** এই সম্পর্ক প্রতিষ্ঠা করেন।

Ohm's Law অনুযায়ী, নির্দিষ্ট তাপমাত্রা ও অন্যান্য ভৌত অবস্থা অপরিবর্তিত থাকলে কোনো Ohmic Conductor-এর মধ্য দিয়ে প্রবাহিত Current তার দুই প্রান্তের Voltage-এর সমানুপাতিক এবং Resistance-এর ব্যস্তানুপাতিক।

```text
V = I × R
```

এখানে:

- `V` = Voltage
- `I` = Current
- `R` = Resistance

### ৭.২ Ohm's Law-এর তিনটি সূত্র

- **Voltage বের করার সূত্র:** `V = I × R`
- **Current বের করার সূত্র:** `I = V / R`
- **Resistance বের করার সূত্র:** `R = V / I`

### ৭.৩ Practical Calculation

ধরা যাক, একটি Circuit-এ Voltage = `12V` এবং Resistance = `6Ω`। Current কত হবে?

```text
I = V / R
I = 12 / 6
I = 2A
```

অর্থাৎ Circuit-এ `2A` Current প্রবাহিত হবে।

### ৭.৪ আরেকটি উদাহরণ

একটি Resistor-এর মধ্যে Current = `0.5A` এবং Resistance = `20Ω`। Voltage কত?

```text
V = I × R
V = 0.5 × 20
V = 10V
```

### ৭.৫ Ohm's Law Triangle

![Ohm's Law Triangle - V, I ও R-এর সম্পর্ক](/images/volume-01/part-04/ohms-law-triangle.svg)

এই Triangle ব্যবহার করে খুব সহজেই তিনটি সূত্র মনে রাখা যায়:

- `V` বের করতে `I × R`
- `I` বের করতে `V ÷ R`
- `R` বের করতে `V ÷ I`

### ৭.৬ Hardware Repairing-এ Ohm's Law

ধরা যাক, একটি Motherboard-এর নির্দিষ্ট Circuit-এ `5V` Supply রয়েছে এবং Load-এর Equivalent Resistance `10Ω`। তাহলে:

```text
I = 5 / 10
I = 0.5A
```

অর্থাৎ আদর্শ সরল Circuit হিসেবে `0.5A` Current প্রবাহিত হওয়ার কথা।

> **মনে রাখবেন:** বাস্তব Motherboard-এ IC, MOSFET, Capacitor ও অন্যান্য Component-এর আচরণ জটিল। তাই Ohm's Law দিয়ে সব Semiconductor Circuit-এর Current সরাসরি নির্ধারণ করা যায় না।

## 08. Watt's Law

### ৮.১ Watt's Law কী?

Watt's Law হলো Electrical Power নির্ণয়ের নিয়ম। এর মাধ্যমে Voltage এবং Current ব্যবহার করে একটি Circuit-এর Power হিসাব করা যায়।

```text
P = V × I
```

এখানে:

- `P` = Power
- `V` = Voltage
- `I` = Current

### ৮.২ Watt's Law-এর সূত্র

```text
P = V × I
V = P / I
I = P / V
```

Ohm's Law-এর সাহায্যে:

```text
P = I² × R
P = V² / R
```

![Ohm's Law ও Watt's Law-এর সম্পূর্ণ ১২টি সূত্রের চার্ট (P, V, I ও R)](/images/volume-01/part-04/watts-ohms-law-wheel.svg)

### ৮.৩ Practical Example

একটি Laptop Adapter-এ Voltage = `19V` এবং Current = `3.42A` হলে Power:

```text
P = 19 × 3.42
P = 64.98W ≈ 65W
```

অর্থাৎ Adapter-এর Power প্রায় `65W`।

### ৮.৪ Resistor-এর Power Rating

একটি Resistor-এর Resistance ছাড়াও **Power Rating** থাকে। যেমন:

- `0.125W`
- `0.25W`
- `0.5W`
- `1W`
- `2W`

![বিভিন্ন Power Rating-এর Carbon ও Ceramic Resistor-এর আকারের তুলনা (1/8W থেকে 20W)](/images/volume-01/part-04/resistor-power-ratings.jpg)

একটি Resistor-এ নির্ধারিত Power Rating-এর চেয়ে বেশি Power Dissipation হলে সেটি অতিরিক্ত গরম হয়ে নষ্ট হতে পারে।

**উদাহরণ:** একটি `100Ω` Resistor-এর দুই পাশে `10V` প্রয়োগ করা হলো:

```text
P = V² / R
P = 10² / 100
P = 1W
```

এক্ষেত্রে `0.25W` Resistor ব্যবহার করলে সেটি অতিরিক্ত গরম হওয়ার ঝুঁকি থাকবে।

### ৮.৫ Hardware Repairing-এ Watt's Law

Watt's Law ব্যবহার করে:

- Adapter Power যাচাই।
- Resistor-এর Power Dissipation হিসাব।
- Circuit-এর Power Consumption বোঝা।
- DC Power Supply-এর Output Capacity নির্ণয়।
- বিভিন্ন Electrical Component-এর Power Requirement বোঝা যায়।

## 09. Series Circuit

### ৯.১ Series Circuit কী?

যে Electrical Circuit-এ একাধিক Component একটির পর একটি এমনভাবে যুক্ত থাকে যে তাদের মধ্য দিয়ে একই Current প্রবাহিত হয়, তাকে **Series Circuit** বলা হয়।

![Series Circuit Diagram - একাধিক Component এক লাইনে যুক্ত](/images/volume-01/part-04/series-circuit-diagram.svg)

### ৯.২ Series Circuit-এর বৈশিষ্ট্য

- সব Component-এর মধ্য দিয়ে একই Current প্রবাহিত হয়।
- মোট Resistance হলো প্রতিটি Resistance-এর যোগফল।
- Source Voltage বিভিন্ন Component-এর মধ্যে ভাগ হয়ে যায়।
- একটি Component Open হলে সম্পূর্ণ Series Path-এ Current বন্ধ হয়ে যায়।

### ৯.৩ Series Resistance-এর সূত্র

```text
R_T = R₁ + R₂ + R₃
```

**উদাহরণ:** `R₁ = 10Ω`, `R₂ = 20Ω`, `R₃ = 30Ω` হলে:

```text
R_T = 10 + 20 + 30
R_T = 60Ω
```

### ৯.৪ Series Circuit-এ Voltage Division

ধরা যাক:

- Supply = `12V`
- `R₁ = 10Ω`
- `R₂ = 20Ω`

```text
Total Resistance: R_T = 10 + 20 = 30Ω
Current: I = 12 / 30 = 0.4A
R₁-এর Voltage Drop: V₁ = 0.4 × 10 = 4V
R₂-এর Voltage Drop: V₂ = 0.4 × 20 = 8V
মোট Voltage: V_T = 4 + 8 = 12V
```

### ৯.৫ Practical Application

Series Connection দেখা যায়:

- কিছু LED Circuit।
- Voltage Divider Circuit।
- Current Limiting Circuit।
- কিছু Protection Circuit।

Laptop Motherboard-এ নির্দিষ্ট Resistor Network বা Voltage Divider Circuit-এ Series Connection ব্যবহার করা হয়।

## 10. Parallel Circuit

### ১০.১ Parallel Circuit কী?

যে Circuit-এ একাধিক Component একই দুটি Electrical Node-এর মধ্যে সংযুক্ত থাকে, তাকে **Parallel Circuit** বলা হয়।

![Parallel Circuit Diagram - একাধিক Component একই দুটি Node-এ যুক্ত](/images/volume-01/part-04/parallel-circuit-diagram.svg)

### ১০.২ Parallel Circuit-এর বৈশিষ্ট্য

- প্রতিটি Branch-এর Voltage একই।
- Total Current বিভিন্ন Branch-এ ভাগ হয়।
- Equivalent Resistance সাধারণত প্রতিটি পৃথক Resistance-এর চেয়ে কম হয়।
- একটি Branch Open হলে অন্য Branch সচল থাকতে পারে।

### ১০.৩ Parallel Resistance-এর সূত্র

দুটি Resistor-এর ক্ষেত্রে:

```text
R_T = (R₁ × R₂) / (R₁ + R₂)
```

একাধিক Resistor-এর ক্ষেত্রে:

```text
1 / R_T = 1/R₁ + 1/R₂ + 1/R₃
```

### ১০.৪ Practical Example

ধরা যাক, `R₁ = 10Ω` এবং `R₂ = 10Ω`। তাহলে:

```text
R_T = (10 × 10) / (10 + 10)
R_T = 100 / 20
R_T = 5Ω
```

অর্থাৎ Parallel Connection-এ Total Resistance `5Ω` হবে।

### ১০.৫ Motherboard-এ Parallel Connection

Motherboard-এর বিভিন্ন Circuit-এ Parallel Connection দেখা যায়। যেমন:

- একাধিক Capacitor একই Voltage Rail-এ যুক্ত।
- একাধিক Decoupling Capacitor।
- Parallel MOSFET Configuration।
- Power Rail-এর বিভিন্ন Load।

> **মনে রাখবেন:** একটি Rail-এ একাধিক Component Parallel-এ যুক্ত থাকলে কোনো একটি Component Short হলেও পুরো Rail-এ Short-এর লক্ষণ দেখা যেতে পারে।

## 11. Series-Parallel Circuit

### ১১.১ Series-Parallel Circuit কী?

যে Electrical Circuit-এ Series এবং Parallel - দুই ধরনের Connection একসঙ্গে থাকে, তাকে **Series-Parallel Circuit** বলা হয়। এ ধরনের Circuit বাস্তব Electronics Design-এ খুব সাধারণ।

![Series-Parallel Combination Circuit Diagram](/images/volume-01/part-04/series-parallel-circuit.svg)

### ১১.২ Circuit কীভাবে কাজ করে?

ধরা যাক, `R₁` একটি Resistor এবং `R₂` ও `R₃` Parallel-এ যুক্ত। `R₁`-এর সঙ্গে `R₂` ও `R₃`-এর Parallel Combination Series-এ রয়েছে।

এ ক্ষেত্রে প্রথমে `R₂` এবং `R₃`-এর Equivalent Resistance বের করতে হবে, তারপর সেটিকে `R₁`-এর সঙ্গে যোগ করতে হবে।

### ১১.৩ Practical Calculation

ধরা যাক, `R₁ = 10Ω`, `R₂ = 20Ω` এবং `R₃ = 20Ω`।

প্রথমে `R₂` ও `R₃` Parallel:

```text
R₂₃ = (20 × 20) / (20 + 20)
R₂₃ = 400 / 40 = 10Ω
```

এখন `R₁`-এর সঙ্গে Series:

```text
R_T = 10 + 10
R_T = 20Ω
```

### ১১.৪ Hardware Repairing-এ ব্যবহার

Series-Parallel Circuit দেখা যায়:

- Resistor Network।
- Power Distribution।
- Battery Configuration।
- Voltage Divider।
- কিছু Protection ও Filtering Circuit।

Motherboard-এর Circuit Diagram বিশ্লেষণ করার সময় Series-Parallel Connection বোঝা অত্যন্ত গুরুত্বপূর্ণ।

## 12. Open Circuit ও Short Circuit

এই দুটি বিষয় Hardware Repairing-এর সবচেয়ে গুরুত্বপূর্ণ Basic Concept-এর মধ্যে পড়ে।

### ১২.১ Open Circuit কী?

Open Circuit হলো এমন অবস্থা যেখানে Electrical Path বিচ্ছিন্ন হয়ে যায় এবং স্বাভাবিকভাবে Circuit-এর মধ্য দিয়ে Current প্রবাহিত হতে পারে না। সহজভাবে বললে, Circuit-এর কোনো একটি জায়গায় সংযোগ বিচ্ছিন্ন হয়ে গেলে Open Circuit তৈরি হয়।

![Open Circuit Diagram - বিচ্ছিন্ন Electrical Path](/images/volume-01/part-04/open-circuit-diagram.svg)

**Open Circuit-এর কারণ:**

- Wire ছিঁড়ে যাওয়া।
- Fuse নষ্ট হয়ে Open হওয়া।
- PCB Track কেটে যাওয়া।
- Solder Joint ভেঙে যাওয়া।
- Connector বিচ্ছিন্ন হওয়া।
- Component-এর Internal Connection নষ্ট হওয়া।

**Open Circuit-এর লক্ষণ:**

- Device Power On না হওয়া।
- নির্দিষ্ট Voltage পরবর্তী Stage-এ না পৌঁছানো।
- Continuity না পাওয়া।
- Circuit-এর কোনো অংশ কাজ না করা।

**Open Circuit কীভাবে পরীক্ষা করবেন?**

1. Power Disconnect করুন।
2. Multimeter Continuity Mode-এ রাখুন।
3. Circuit Path-এর দুই প্রান্তে Probe ধরুন।
4. Continuity ও Resistance Reading দেখুন।

সাধারণভাবে Open Path-এ Continuity পাওয়া যায় না এবং Meter `OL` দেখাতে পারে। তবে Circuit-এর Parallel Path থাকলে In-circuit Measurement বিভ্রান্তিকর হতে পারে।

### ১২.২ Short Circuit কী?

Short Circuit হলো এমন একটি অস্বাভাবিক Electrical Connection, যেখানে দুটি ভিন্ন Potential-এর মধ্যে খুব কম Resistance-এর অনাকাঙ্ক্ষিত পথ তৈরি হয়। এর ফলে অতিরিক্ত Current প্রবাহিত হওয়ার ঝুঁকি তৈরি হয়।

![Short Circuit Diagram - Low-Resistance অনাকাঙ্ক্ষিত Path](/images/volume-01/part-04/short-circuit-diagram.svg)

**Short Circuit-এর কারণ:**

- Capacitor Short।
- MOSFET Short।
- IC Internal Short।
- PCB Track-এর মধ্যে Solder Bridge।
- Liquid Damage বা Corrosion।
- Component Damage।
- ভুল Soldering।

**Short Circuit-এর লক্ষণ:**

- Power Supply Current Limit-এ চলে যাওয়া।
- Voltage Rail নিচে নেমে যাওয়া।
- Fuse Open হয়ে যাওয়া।
- Component অতিরিক্ত গরম হওয়া।
- Motherboard Power On না হওয়া।

**Short Circuit কীভাবে পরীক্ষা করবেন?**

1. Adapter ও Battery Disconnect করুন।
2. Motherboard-এর Capacitor Discharge-এর বিষয়টি নিশ্চিত করুন।
3. Multimeter Continuity Mode-এ রাখুন।
4. সন্দেহজনক Voltage Rail ও Ground-এর মধ্যে Measurement করুন।
5. Resistance Mode-এ Reading যাচাই করুন।
6. প্রয়োজন হলে Circuit Diagram ও Boardview অনুসরণ করুন।

> **অত্যন্ত গুরুত্বপূর্ণ:** Continuity Beep হলেই Short Circuit নিশ্চিত নয়। Capacitor Charge হওয়া, Parallel Path এবং Low-Impedance Rail-এর কারণে Beep হতে পারে।

### ১২.৩ Open Circuit ও Short Circuit-এর পার্থক্য

| বিষয় | Open Circuit | Short Circuit |
|---|---|---|
| Connection | বিচ্ছিন্ন | অনাকাঙ্ক্ষিত সংযোগ |
| Current | সাধারণত প্রবাহিত হয় না | অস্বাভাবিকভাবে বেড়ে যেতে পারে |
| Resistance | অত্যন্ত বেশি বা `OL` | খুব কম |
| প্রধান সমস্যা | Current Path নেই | Current Path-এ অস্বাভাবিক কম বাধা |
| উদাহরণ | Broken Track | Shorted Capacitor |

## 13. Ground ও Common Ground

### ১৩.১ Ground কী?

Ground হলো Electrical Circuit-এর একটি Reference Point, যেটিকে Voltage Measurement ও Circuit Operation-এর জন্য নির্দিষ্ট Reference হিসেবে ব্যবহার করা হয়।

অনেক DC Electronics Circuit-এ Ground-কে `0V` Reference হিসেবে ধরা হয়। তবে সব Ground পৃথিবীর সঙ্গে সরাসরি সংযুক্ত থাকে না।

### ১৩.২ Ground-এর ধরন

1. **Circuit Ground:** কোনো Electronic Circuit-এর Reference Point।
2. **Chassis Ground:** কোনো Device-এর Metal Body বা Chassis-এর সঙ্গে যুক্ত Ground।
3. **Earth Ground:** Electrical Safety-এর জন্য পৃথিবীর সঙ্গে সংযুক্ত Grounding System।
4. **Signal Ground:** Electronic Signal-এর Reference Return Path।
5. **Power Ground:** Power Circuit-এর Current Return Path।

### ১৩.৩ Common Ground কী?

যখন একটি Circuit-এর একাধিক অংশ একই Reference Ground ব্যবহার করে, তখন সেই Ground-কে **Common Ground** বলা হয়। উদাহরণস্বরূপ, একটি Motherboard-এর বিভিন্ন IC ও Voltage Regulator একই Ground Reference ব্যবহার করতে পারে।

### ১৩.৪ Motherboard-এ Ground কোথায় পাবেন?

![Laptop Motherboard-এর Ground Plane, Screw Hole Ring, USB Shield ও Common Ground Point সমূহ](/images/volume-01/part-04/motherboard-ground-points.jpg)

- Ground Plane।
- Shielding Area।
- Metal Chassis Connection।
- DC Jack-এর Ground Terminal।
- Battery Ground।
- USB Connector-এর Ground Pin।

> **সতর্কতা:** Connector-এর প্রতিটি Metal Part Ground হবে - এমন ধরে নেওয়া যাবে না। Circuit Design অনুযায়ী যাচাই করতে হবে।

### ১৩.৫ Multimeter দিয়ে Ground শনাক্ত করা

1. Motherboard-এর Power Disconnect করুন।
2. Multimeter Continuity Mode-এ রাখুন।
3. একটি Probe পরিচিত Ground Point-এ ধরুন।
4. অন্য Probe দিয়ে সন্দেহজনক Point পরীক্ষা করুন।
5. Reading পর্যবেক্ষণ করুন।

Continuity পাওয়া গেলে দুটি Point-এর মধ্যে Electrical Connection থাকার সম্ভাবনা থাকে। তবে এটি সবসময় সরাসরি Ground Connection প্রমাণ করে না; Circuit Path বিবেচনা করতে হবে।

### ১৩.৬ Ground কেন গুরুত্বপূর্ণ?

- Voltage Measurement-এর Reference হিসেবে।
- Current Return Path হিসেবে।
- Signal Integrity বজায় রাখতে।
- Electrical Noise কমাতে।
- Protection ও Safety System-এ।

## 14. Positive ও Negative Voltage

### ১৪.১ Positive Voltage কী?

কোনো নির্দিষ্ট Reference Point-এর তুলনায় যে Point-এর Electrical Potential বেশি, সেটিকে Positive Voltage হিসেবে প্রকাশ করা হয়।

উদাহরণ: যদি Ground Reference `0V` হয় এবং কোনো Point-এ `+5V` পাওয়া যায়, তাহলে সেই Point Ground-এর তুলনায় `5V` Positive।

### ১৪.২ Negative Voltage কী?

কোনো নির্দিষ্ট Reference Point-এর তুলনায় যে Point-এর Electrical Potential কম, সেটিকে Negative Voltage হিসেবে প্রকাশ করা হয়।

উদাহরণ: Ground `0V` এবং অন্য Point-এ `-5V` পাওয়া গেলে সেটি Ground-এর তুলনায় `5V` Negative।

### ১৪.৩ Positive ও Negative Voltage-এর উদাহরণ

| Reference | Measurement Point | Reading |
|---|---|---|
| Ground | Positive Rail | `+5V` |
| Ground | Negative Rail | `-5V` |
| Ground | Ground | `0V` |

![Ground (0V) Reference-এর সাপেক্ষে Positive (+5V) ও Negative (−5V) Voltage](/images/volume-01/part-04/positive-negative-voltage.svg)

### ১৪.৪ Negative Voltage কীভাবে তৈরি হয়?

Negative Voltage তৈরি করার জন্য বিভিন্ন Circuit ব্যবহার করা হয়। যেমন:

- Charge Pump Circuit।
- Inverting DC-DC Converter।
- Switching Regulator।
- Operational Amplifier Power Supply Circuit।

### ১৪.৫ Hardware Repairing-এ ব্যবহার

Laptop Motherboard-এর কিছু নির্দিষ্ট Analog বা Special Circuit-এ Negative Voltage থাকতে পারে। তবে সাধারণ Laptop Power Rail-এর অধিকাংশই Positive DC Rail।

> **মনে রাখবেন:** Negative Voltage না থাকলেই কোনো Motherboard নষ্ট - এমন নয়। প্রথমে Schematic বা Boardview দেখে বুঝতে হবে ওই Circuit-এ Negative Voltage প্রয়োজন কি না।

## 15. Electrical Polarity

### ১৫.১ Polarity কী?

Electrical Polarity হলো কোনো Electrical Source বা Component-এর Positive এবং Negative Terminal-এর অবস্থান বা সম্পর্ক। সহজভাবে বললে, কোনো Component-এর কোন পাশে Positive এবং কোন পাশে Negative সংযোগ দিতে হবে, সেটিই Polarity।

### ১৫.২ Polarity-এর গুরুত্ব

কিছু Component নির্দিষ্ট Polarity অনুযায়ী কাজ করে। যেমন:

- Electrolytic Capacitor
- Diode
- LED
- Battery
- DC Adapter
- কিছু IC ও Power Connector

ভুল Polarity-তে সংযোগ দিলে Component নষ্ট হতে পারে।

### ১৫.৩ Positive ও Negative Terminal

সাধারণভাবে:

- **Positive Terminal:** `+`
- **Negative Terminal:** `-`

DC Power Source-এর ক্ষেত্রে এই চিহ্নগুলো গুরুত্বপূর্ণ।

### ১৫.৪ Reverse Polarity কী?

যখন কোনো Component বা Circuit-এ Positive ও Negative সংযোগ উল্টোভাবে দেওয়া হয়, তখন তাকে **Reverse Polarity** বলা হয়।

> **উদাহরণ:** একটি DC Adapter-এর **Center Positive** হওয়ার কথা। কিন্তু ভুল Adapter দিয়ে **Center Negative** Voltage সরবরাহ করা হলে Reverse Polarity সমস্যা তৈরি হতে পারে।

### ১৫.৫ Reverse Polarity-এর ক্ষতি

- Protection Diode নষ্ট হতে পারে।
- MOSFET Damage হতে পারে।
- IC নষ্ট হতে পারে।
- Capacitor Damage হতে পারে।
- Fuse Open হতে পারে।
- Motherboard সম্পূর্ণ অকার্যকর হতে পারে।

### ১৫.৬ Polarity কীভাবে যাচাই করবেন?

![DC Power Adapter-এর Center Positive ও Center Negative Polarity Diagram](/images/volume-01/part-04/dc-polarity-diagram.svg)

1. Adapter-এর Label পরীক্ষা করুন।
2. Connector-এর Polarity Diagram দেখুন।
3. Multimeter DC Voltage Mode-এ রাখুন।
4. সঠিক Probe Position ব্যবহার করে Output যাচাই করুন।
5. Motherboard-এর Input Polarity-এর সঙ্গে মিলিয়ে নিন।

## 16. Frequency ও Signal

### ১৬.১ Frequency কী?

Frequency হলো কোনো Periodic Signal এক সেকেন্ডে কতবার একটি সম্পূর্ণ Cycle সম্পন্ন করে তার পরিমাপ।

- **Frequency-এর প্রতীক:** `f`
- **একক:** `Hertz (Hz)`

### ১৬.২ Frequency-এর একক

| একক | মান |
|---|---|
| `Hz` | `1` Cycle per second |
| `kHz` | `1,000 Hz` |
| `MHz` | `1,000,000 Hz` |
| `GHz` | `1,000,000,000 Hz` |

উদাহরণ: একটি Signal-এর Frequency `1000Hz` হলে সেটি প্রতি সেকেন্ডে `1000`টি Cycle সম্পন্ন করে।

### ১৬.৩ Time Period কী?

একটি সম্পূর্ণ Cycle সম্পন্ন করতে যে সময় লাগে, তাকে **Time Period** বলা হয়।

- **প্রতীক:** `T`

```text
T = 1 / f
f = 1 / T
```

**উদাহরণ:** যদি Frequency `1000Hz` হয়:

```text
T = 1 / 1000
T = 0.001s = 1ms
```

### ১৬.৪ Signal কী?

Signal হলো এমন একটি Electrical বা Electromagnetic পরিবর্তনশীল মান, যার মাধ্যমে তথ্য বা নির্দেশনা বহন করা হয়। Electronics Circuit-এ বিভিন্ন ধরনের Signal ব্যবহৃত হয়:

- Analog Signal
- Digital Signal
- Clock Signal
- Data Signal
- PWM Signal
- Control Signal

### ১৬.৫ Analog Signal

Analog Signal সময়ের সঙ্গে Continuousভাবে পরিবর্তিত হয়।

উদাহরণ: Audio Signal, Temperature Sensor Output, Analog Voltage Signal।

### ১৬.৬ Digital Signal

Digital Signal সাধারণত নির্দিষ্ট Logic Level ব্যবহার করে তথ্য প্রকাশ করে - সাধারণভাবে **Logic 0** এবং **Logic 1**।

উদাহরণ: Digital Communication, Processor Logic, Memory Data Bus।

![Analog Signal (Continuous Wave) ও Digital Signal (Logic 0/1 Square Pulse)-এর তুলনা](/images/volume-01/part-04/analog-vs-digital-signal.svg)

### ১৬.৭ Clock Signal

Clock Signal Digital Circuit-এর বিভিন্ন Operation Synchronize করতে ব্যবহৃত হয়। Processor, Memory এবং বিভিন্ন Controller Circuit-এ Clock গুরুত্বপূর্ণ।

### ১৬.৮ Motherboard-এ Signal

Motherboard-এ বিভিন্ন Signal থাকে:

- Clock
- Reset
- Enable
- Data
- Control
- Power Good
- Communication Signal

এসব Signal ঠিকভাবে কাজ না করলে Laptop Boot না হওয়া, RAM Detect না হওয়া, Display না আসা বা বিভিন্ন Controller কাজ না করার মতো সমস্যা দেখা দিতে পারে।

### ১৬.৯ Frequency কীভাবে মাপবেন?

![Digital Storage Oscilloscope (Rigol DS1052E) দিয়ে Sine Wave ও FFT Frequency বিশ্লেষণ](/images/volume-01/part-04/oscilloscope-frequency-measure.jpg)

Frequency Measurement-এর জন্য ব্যবহার করা যায়:

- Frequency-capable Digital Multimeter।
- Oscilloscope।
- Logic Analyzer (Digital Signal-এর ক্ষেত্রে)।

> **মনে রাখবেন:** সাধারণ Multimeter দিয়ে সব ধরনের High-Speed Signal সঠিকভাবে মাপা যায় না।

## 17. Capacitance ও Inductance-এর Basic ধারণা

### ১৭.১ Capacitance কী?

Capacitance হলো কোনো Capacitor-এর Electric Charge সঞ্চয় করার ক্ষমতার পরিমাপ।

- **Capacitance-এর প্রতীক:** `C`
- **একক:** `Farad (F)`
- Capacitance Measurement-এর জন্য Capacitance Meter বা Digital Multimeter-এর Capacitance Mode ব্যবহার করা যায়।

### ১৭.২ Capacitor কীভাবে কাজ করে?

![Capacitor-এর গঠন - দুটি Conductive Plate ও Dielectric Layer](/images/volume-01/part-04/capacitor-structure.svg)

Capacitor সাধারণত দুটি Conductive Plate এবং তাদের মাঝখানে একটি Insulating Material বা **Dielectric** দিয়ে তৈরি হয়। যখন Capacitor-এর দুই প্রান্তে Voltage প্রয়োগ করা হয়, তখন এর মধ্যে Electric Field তৈরি হয় এবং Energy সঞ্চিত হয়।

### ১৭.৩ Capacitance-এর একক

| একক | প্রতীক |
|---|---|
| Farad | `F` |
| Microfarad | `µF` |
| Nanofarad | `nF` |
| Picofarad | `pF` |

```text
1F = 1,000,000µF
1µF = 1,000nF
1nF = 1,000pF
```

### ১৭.৪ Motherboard-এ Capacitor-এর কাজ

- Voltage Filtering।
- Noise Reduction।
- Decoupling।
- Power Rail Stabilization।
- Energy Storage।
- Signal Coupling।

### ১৭.৫ Inductance কী?

Inductance হলো কোনো Coil বা Inductor-এর এমন বৈশিষ্ট্য, যার কারণে Current পরিবর্তিত হলে Magnetic Field-এর মাধ্যমে পরিবর্তনের বিরোধিতা করার Voltage তৈরি হয়।

- **Inductance-এর প্রতীক:** `L`
- **একক:** `Henry (H)`

### ১৭.৬ Inductor কীভাবে কাজ করে?

![Inductor Coil ও Current প্রবাহের ফলে সৃষ্ট Magnetic Field](/images/volume-01/part-04/inductor-magnetic-field.svg)

Inductor সাধারণত তার পেঁচিয়ে Coil তৈরি করে বানানো হয়। এর মধ্য দিয়ে Current প্রবাহিত হলে Magnetic Field তৈরি হয়। Current পরিবর্তিত হলে Magnetic Field-ও পরিবর্তিত হয় এবং Inductor-এ Induced Voltage তৈরি হয়।

### ১৭.৭ Inductance-এর একক

| একক | প্রতীক |
|---|---|
| Henry | `H` |
| Millihenry | `mH` |
| Microhenry | `µH` |
| Nanohenry | `nH` |

### ১৭.৮ Motherboard-এ Inductor-এর ব্যবহার

- DC-DC Converter।
- Buck Converter।
- Boost Converter।
- CPU Power Circuit।
- GPU Power Circuit।
- Voltage Regulation Circuit।

![Ferrite Core-এর ওপর পেঁচানো বাস্তব Toroidal Inductor Coil](/images/volume-01/part-04/inductor-ferrite-coil.jpg)

### ১৭.৯ Capacitor ও Inductor-এর পার্থক্য

| বিষয় | Capacitor | Inductor |
|---|---|---|
| Energy Storage | Electric Field | Magnetic Field |
| প্রতীক | `C` | `L` |
| একক | Farad (`F`) | Henry (`H`) |
| মূল বৈশিষ্ট্য | Voltage পরিবর্তনের বিরোধিতা | Current পরিবর্তনের বিরোধিতা |
| ব্যবহার | Filtering, Decoupling | Power Conversion, Filtering |

### ১৭.১০ Practical Example

Laptop Motherboard-এর একটি **Buck Converter Circuit**-এ Inductor ও Capacitor একসঙ্গে কাজ করে। Inductor Switching Energy Transfer ও Current Smoothing-এ সাহায্য করে। Capacitor Output Voltage-এর Ripple কমাতে এবং সাময়িক Energy সরবরাহ করতে সাহায্য করে।

## 18. Conductors, Insulators ও Semiconductors

### ১৮.১ Conductor কী?

যে Material-এর মধ্য দিয়ে Electric Current তুলনামূলক সহজে প্রবাহিত হতে পারে, তাকে **Conductor** বলা হয়।

উদাহরণ: Copper, Aluminium, Silver, Gold।

### ১৮.২ Conductor-এর ব্যবহার

Computer Hardware-এ Conductor ব্যবহার করা হয়:

- PCB Copper Track।
- Electrical Wire।
- Connector Pin।
- Power Cable।
- Component Terminal।

Copper PCB Track-এর মাধ্যমে Motherboard-এর বিভিন্ন Component-এর মধ্যে Electrical Connection তৈরি হয়।

### ১৮.৩ Insulator কী?

যে Material-এর মধ্য দিয়ে স্বাভাবিক অবস্থায় Electric Current সহজে প্রবাহিত হতে পারে না, তাকে **Insulator** বলা হয়।

উদাহরণ: Rubber, Plastic, Glass, Ceramic, Mica।

### ১৮.৪ Insulator-এর ব্যবহার

- Wire-এর Outer Cover।
- Electrical Protection।
- PCB Layer Separation।
- Component Insulation।
- Heat-resistant Electrical Isolation।

### ১৮.৫ Semiconductor কী?

Semiconductor হলো এমন Material, যার Electrical Conductivity সাধারণত Conductor ও Insulator-এর মাঝামাঝি এবং বিভিন্ন পদ্ধতিতে নিয়ন্ত্রণ করা যায়।

উদাহরণ: Silicon, Germanium, Gallium Arsenide।

Computer Electronics-এর অধিকাংশ গুরুত্বপূর্ণ Semiconductor Component **Silicon** দিয়ে তৈরি।

![Semiconductor Microchip তৈরিতে ব্যবহৃত Silicon Wafer](/images/volume-01/part-04/silicon-wafer-semiconductor.jpg)

### ১৮.৬ Semiconductor কেন গুরুত্বপূর্ণ?

Semiconductor-এর Electrical Behaviour নিয়ন্ত্রণ করে বিভিন্ন Electronic Component তৈরি করা যায়। যেমন:

- Diode
- Transistor
- MOSFET
- Integrated Circuit
- Microprocessor
- Memory Chip

### ১৮.৭ Doping কী?

বিশুদ্ধ Semiconductor-এর Electrical Property পরিবর্তনের জন্য নিয়ন্ত্রিতভাবে অন্য কিছু Element যুক্ত করার প্রক্রিয়াকে **Doping** বলা হয়।

Doping-এর মাধ্যমে দুই ধরনের Semiconductor তৈরি করা যায়:

- **N-Type Semiconductor:** যেখানে Electron প্রধান Charge Carrier হিসেবে কাজ করে।
- **P-Type Semiconductor:** যেখানে Hole প্রধান Charge Carrier হিসেবে কাজ করে।

### ১৮.৮ P-Type ও N-Type Semiconductor

| বিষয় | P-Type | N-Type |
|---|---|---|
| প্রধান Carrier | Hole | Electron |
| Doping | Acceptor | Donor |
| উদাহরণ | Silicon + Boron | Silicon + Phosphorus |

### ১৮.৯ Motherboard-এ Semiconductor-এর ব্যবহার

![Laptop Motherboard-এর Semiconductor IC - Winbond 25Q32BVSIG BIOS Flash ও পার্শ্ববর্তী SMD Component](/images/volume-01/part-04/motherboard-semiconductor-ics.jpg)

Motherboard-এর গুরুত্বপূর্ণ Semiconductor Component সমূহ:

- CPU
- GPU
- RAM
- BIOS Flash IC
- MOSFET
- Power Controller IC
- Embedded Controller

## 19. Electrical Measurement

### ১৯.১ Electrical Measurement কী?

Electrical Measurement হলো কোনো Electrical Circuit বা Component-এর বিভিন্ন বৈদ্যুতিক বৈশিষ্ট্য পরিমাপ করার প্রক্রিয়া। Hardware Repairing-এ Electrical Measurement ছাড়া সঠিকভাবে Fault Diagnosis করা প্রায় অসম্ভব।

### ১৯.২ Electrical Measurement-এর গুরুত্বপূর্ণ Parameter

| Parameter | Unit | Measuring Instrument |
|---|---|---|
| Voltage | Volt (`V`) | Voltmeter / DMM |
| Current | Ampere (`A`) | Ammeter / DMM |
| Resistance | Ohm (`Ω`) | Ohmmeter / DMM |
| Continuity | Beep / Resistance | DMM |
| Capacitance | Farad (`F`) | Capacitance Meter / DMM |
| Frequency | Hertz (`Hz`) | Frequency Meter / DMM |
| Inductance | Henry (`H`) | LCR Meter |
| Waveform | বিভিন্ন | Oscilloscope |

### ১৯.৩ Digital Multimeter-এর ব্যবহার

![Digital Multimeter (Fluke 87)-এর প্রধান Measurement Mode ও Port সমূহ (A, mA/µA, COM, VΩ)](/images/volume-01/part-04/dmm-modes-ports-overview.jpg)

Digital Multimeter হলো Hardware Repairing-এর সবচেয়ে গুরুত্বপূর্ণ Measurement Tool-গুলোর একটি। এটি দিয়ে সাধারণত পরিমাপ করা যায়:

- DC Voltage
- AC Voltage
- Resistance
- Continuity
- Diode Test
- Current
- Capacitance
- Frequency
- Temperature (Meter-এ সুবিধা থাকলে)

### ১৯.৪ Voltage Measurement

Voltage Measurement করার সময় Multimeter সাধারণত Circuit-এর দুই Point-এর মধ্যে **Parallel**-এ সংযুক্ত হয়।

1. Meter-এর সঠিক Port নিশ্চিত করুন।
2. DC বা AC Mode নির্বাচন করুন।
3. Black Probe Reference Point-এ ধরুন।
4. Red Probe Measurement Point-এ ধরুন।
5. Reading পর্যবেক্ষণ করুন।

### ১৯.৫ Current Measurement

Current Measurement করতে Multimeter-কে Circuit-এর সঙ্গে **Series**-এ যুক্ত করতে হয়। Current Measurement-এর সময় Meter-এর Maximum Current Rating, Fuse এবং Probe Port যাচাই করতে হবে।

### ১৯.৬ Resistance Measurement

Resistance Measurement করার আগে Circuit Power Off করতে হবে। তারপর:

1. Meter Resistance Mode-এ রাখুন।
2. দুই Probe Component-এর দুই প্রান্তে ধরুন।
3. Reading দেখুন।
4. প্রয়োজন হলে Component বিচ্ছিন্ন করে আবার মাপুন।

### ১৯.৭ Continuity Measurement

Continuity Mode দিয়ে দুটি Point-এর মধ্যে Electrical Connection আছে কি না প্রাথমিকভাবে পরীক্ষা করা হয়। যেমন: PCB Track, Fuse, Wire, Connector, Solder Joint।

> **মনে রাখবেন:** Continuity Beep-এর অর্থ Meter-এর নির্ধারিত Threshold-এর মধ্যে Low Resistance পাওয়া যাচ্ছে। এটি শূন্য Resistance-এর নিশ্চয়তা নয়।

### ১৯.৮ Diode Measurement

Diode Mode দিয়ে Diode-এর Forward ও Reverse Behaviour পরীক্ষা করা যায়। সাধারণ Silicon Diode-এর Forward Voltage Drop অনেক ক্ষেত্রে প্রায় `0.5V-0.7V` হতে পারে। তবে Diode-এর ধরন, Test Current এবং Circuit Condition অনুযায়ী Reading ভিন্ন হয়।

![Digital Multimeter Diode Mode-এ Silicon Diode-এর Forward Voltage Drop (0.496V) পরিমাপ](/images/volume-01/part-04/diode-test-multimeter.jpg)

### ১৯.৯ Laptop Motherboard-এ Measurement-এর ধাপ

ধরা যাক, একটি Laptop Power On হচ্ছে না। প্রাথমিক Diagnosis-এ:

1. **Step 01:** Adapter Output Voltage পরীক্ষা।
2. **Step 02:** DC Jack-এ Input Voltage পরীক্ষা।
3. **Step 03:** Input Fuse-এর Continuity পরীক্ষা।
4. **Step 04:** Input MOSFET-এর দুই পাশে Voltage পরীক্ষা।
5. **Step 05:** Standby Voltage Rail পরীক্ষা।
6. **Step 06:** Power Button Signal পরীক্ষা।
7. **Step 07:** প্রয়োজন অনুযায়ী সংশ্লিষ্ট Power Rail-এর Resistance to Ground পরীক্ষা।
8. **Step 08:** Schematic ও Boardview ব্যবহার করে Signal এবং Power Sequence বিশ্লেষণ।

প্রতিটি Measurement-এর আগে সংশ্লিষ্ট Circuit-এর Expected Value জানা জরুরি।

### ১৯.১০ Measurement-এর সময় Common Mistakes

- ভুল Meter Mode নির্বাচন।
- ভুল Probe Port ব্যবহার।
- Live Circuit-এ Resistance Measurement।
- Current Mode-এ সরাসরি Power Source-এর দুই Terminal যুক্ত করা।
- Probe Slip করে পাশের Pin Short করা।
- Ground Reference ভুল নির্বাচন।
- Meter-এর Maximum Rating অতিক্রম করা।
- Component-এর Datasheet বা Circuit Reference না দেখা।

## 20. Laptop Motherboard-এ Electricity-এর ব্যবহার

এটি এই Part-এর সবচেয়ে গুরুত্বপূর্ণ Practical Topic। কারণ আগের ১৯টি Topic-এর ধারণা বাস্তবে একটি Laptop Motherboard-এ কীভাবে কাজ করে, সেটি এখানে বোঝা যাবে।

### ২০.১ Laptop Motherboard কীভাবে বিদ্যুৎ গ্রহণ করে?

![Laptop Motherboard Power Input Flow - Adapter থেকে CPU ও RAM পর্যন্ত](/images/volume-01/part-04/laptop-power-flow-diagram.svg)

Laptop Motherboard সাধারণত Adapter অথবা Battery থেকে DC Power গ্রহণ করে। একটি সাধারণ Laptop Power Flow:

1. AC Power Adapter-এ প্রবেশ করে।
2. Adapter AC থেকে DC তৈরি করে।
3. DC Output Laptop-এর DC Jack-এ আসে।
4. Input Protection Circuit Voltage যাচাই ও নিয়ন্ত্রণ করে।
5. Input MOSFET ও সংশ্লিষ্ট Circuit-এর মাধ্যমে Power Distribution হয়।
6. Charger IC ও Power Management Circuit বিভিন্ন Power Stage নিয়ন্ত্রণ করে।
7. বিভিন্ন Voltage Regulator প্রয়োজনীয় Voltage Rail তৈরি করে।
8. CPU, RAM, Storage এবং অন্যান্য Component বিদ্যুৎ পায়।

বাস্তব Board Design অনুযায়ী Power Path ভিন্ন হতে পারে।

### ২০.২ Laptop Motherboard-এর প্রধান Voltage Rail

| Voltage Rail | সম্ভাব্য কাজ |
|---|---|
| Adapter Input | প্রধান DC Input |
| `3.3V` Always | Standby ও Logic Circuit |
| `5V` Always | Standby ও বিভিন্ন Controller |
| `3.3V` | বিভিন্ন Digital IC |
| `5V` | USB ও অন্যান্য Circuit |
| `1.8V` | Logic ও Interface Circuit |
| RAM Voltage | Memory Operation |
| CPU Core | Processor Core |
| GPU Core | Graphics Processor |

> **নোট:** এখানে Always Voltage বলতে সাধারণত নির্দিষ্ট Power State-এ উপস্থিত থাকা Voltage বোঝায়। প্রতিটি Board-এ একই Rail বা একই Power Sequence থাকবে না।

### ২০.৩ Power Rail কী?

Motherboard-এর নির্দিষ্ট Voltage ও Power Distribution Path-কে **Power Rail** বলা হয়।

Schematic-এ ব্যবহৃত সম্ভাব্য Rail Name:

- `+3VALW`
- `+5VALW`
- `+3VS`
- `+5VS`
- `VCORE`
- `VCCSA`
- `DDR_VDD`

Manufacturer ও Platform অনুযায়ী নাম পরিবর্তিত হতে পারে।

### ২০.৪ Voltage Regulator কী?

Voltage Regulator হলো এমন একটি Circuit, যা Input Voltage থেকে প্রয়োজন অনুযায়ী নির্দিষ্ট Output Voltage তৈরি বা নিয়ন্ত্রণ করে। Laptop Motherboard-এ বিভিন্ন ধরনের Voltage Regulator থাকে:

- Linear Regulator (LDO)
- Buck Converter
- Boost Converter
- Buck-Boost Converter

### ২০.৫ Buck Converter

![Buck Converter Circuit-এর মূল অংশ - MOSFET, Inductor, Capacitor ও Controller IC](/images/volume-01/part-04/buck-converter-diagram.svg)

![Motherboard-এর বাস্তব VRM (Buck Converter) সেকশন - MOSFET, R15 Inductor, Solid Capacitor ও PWM Controller IC](/images/volume-01/part-04/motherboard-vrm-coils-caps.jpg)

Buck Converter হলো একটি DC-DC Converter, যা তুলনামূলক বেশি Input Voltage থেকে কম Output Voltage তৈরি করে। উদাহরণ: `19V` Input থেকে `5V` Output তৈরি করা।

**Buck Converter-এর প্রধান Component:**

- Switching MOSFET
- Inductor
- Capacitor
- Controller IC
- Feedback Circuit

### ২০.৬ Boost Converter

Boost Converter হলো এমন DC-DC Converter, যা কম Input Voltage থেকে বেশি Output Voltage তৈরি করে। উদাহরণ: `3.7V` Battery থেকে প্রয়োজন অনুযায়ী বেশি Voltage তৈরি করা।

**Boost Converter-এ সাধারণত থাকে:**

- Inductor
- Switching MOSFET
- Diode বা Synchronous Switching Stage
- Capacitor
- Controller IC

### ২০.৭ Laptop Motherboard-এ Power Sequence

Laptop Power On হওয়ার সময় বিভিন্ন Circuit নির্দিষ্ট Sequence অনুযায়ী সক্রিয় হয়। সাধারণভাবে:

1. Adapter Input উপস্থিত হয়।
2. Always বা Standby Power Rail তৈরি হয়।
3. Embedded Controller (EC) প্রয়োজনীয় Standby Power পায়।
4. Power Button Press Signal শনাক্ত হয়।
5. Power Management Circuit প্রয়োজনীয় Enable Signal পায়।
6. বিভিন্ন Secondary Voltage Rail চালু হয়।
7. CPU ও অন্যান্য Platform Component Initialize হয়।
8. BIOS/UEFI Execution শুরু হয়।
9. POST Process সম্পন্ন হলে Display ও Boot Process এগিয়ে যায়।

এটি একটি সাধারণ ধারণা। নির্দিষ্ট Laptop Platform-এর Power Sequence আলাদা হতে পারে।

![Laptop Motherboard-এর সাধারণ Power-On Sequence (Adapter Input থেকে POST ও Display পর্যন্ত)](/images/volume-01/part-04/laptop-power-sequence.svg)

### ২০.৮ Laptop Power না হলে কীভাবে Electrical Diagnosis করবেন?

1. **Step 01 - Adapter পরীক্ষা:** Adapter-এর Output Voltage সঠিক আছে কি না Multimeter দিয়ে পরীক্ষা করুন।
2. **Step 02 - DC Jack পরীক্ষা:** Adapter-এর Voltage Motherboard-এর Input পর্যন্ত পৌঁছাচ্ছে কি না যাচাই করুন।
3. **Step 03 - Input Fuse পরীক্ষা:** Fuse Open হয়ে গেছে কি না Continuity Mode দিয়ে পরীক্ষা করুন।
4. **Step 04 - Input MOSFET পরীক্ষা:** Schematic অনুযায়ী MOSFET-এর Gate, Source ও Drain-এর Voltage পরীক্ষা করুন।
5. **Step 05 - Standby Rail পরীক্ষা:** Motherboard-এর Always Voltage Rail উপস্থিত আছে কি না পরীক্ষা করুন।
6. **Step 06 - Power Button Signal পরীক্ষা:** Power Button Press করলে সংশ্লিষ্ট Signal পরিবর্তিত হচ্ছে কি না পরীক্ষা করুন।
7. **Step 07 - Secondary Voltage পরীক্ষা:** Power Sequence অনুযায়ী প্রয়োজনীয় Voltage Rail তৈরি হচ্ছে কি না দেখুন।
8. **Step 08 - Fault Diagnosis:** যে Rail বা Circuit-এ সমস্যা পাওয়া যাচ্ছে, সেই Circuit-এর Resistance, Voltage, Continuity, Signal ও Component Condition পরীক্ষা করুন।

> **সতর্কতা:** কোনো Voltage Rail-এ Short সন্দেহ হলে অজানা Voltage Inject করবেন না। আগে Rail-এর Expected Voltage, Circuit Design, Component Rating এবং নিরাপদ Current Limit বুঝতে হবে।

### ২০.৯ Motherboard Repairing-এ Electrical Measurement-এর বাস্তব উদাহরণ

ধরা যাক, একটি Motherboard-এ Adapter Input `19V` পাওয়া যাচ্ছে, কিন্তু `3.3V` Standby Rail পাওয়া যাচ্ছে না। সম্ভাব্য কারণ:

- `3.3V` Regulator-এর Input নেই।
- Regulator IC নষ্ট।
- Enable Signal নেই।
- Regulator Output Short।
- সংশ্লিষ্ট MOSFET বা Component নষ্ট।
- Power Sequence-এর আগের কোনো Stage কাজ করছে না।

এক্ষেত্রে শুধু Regulator IC পরিবর্তন করলে সমস্যার সমাধান নাও হতে পারে। প্রথমে Input, Enable, Output এবং সংশ্লিষ্ট Rail-এর Resistance পরীক্ষা করতে হবে।

### ২০.১০ Electricity বুঝে Repairing করার গুরুত্ব

একজন Hardware Technician-এর জন্য নিচের প্রশ্নগুলোর উত্তর পরিষ্কার থাকা জরুরি:

- Voltage কোথা থেকে আসছে?
- Current কোন পথে প্রবাহিত হচ্ছে?
- Resistance কেন পরিবর্তিত হচ্ছে?
- Power কত ব্যবহার হচ্ছে?
- Ground কোথায়?
- কোন Rail Short হয়েছে?
- কোন Circuit Open হয়েছে?
- কোন Signal অনুপস্থিত?
- Power Sequence কোথায় আটকে যাচ্ছে?

এই প্রশ্নগুলোর উত্তর খুঁজে বের করার ভিত্তি হলো Basic Electricity।

## Part 04: Practical Lab Work

এই Part-এর বিষয়গুলো শুধু পড়লেই হবে না। বাস্তবে Multimeter দিয়ে Measurement করে দেখতে হবে।

### Practical Task 01: Battery Voltage Measurement

**উদ্দেশ্য:** DC Voltage Measurement শেখা।

- একটি পরিচিত ভালো Battery নিন।
- Multimeter DC Voltage Mode-এ রাখুন।
- সঠিক Polarity অনুসরণ করে Voltage মাপুন।
- Reading লিখে রাখুন।

### Practical Task 02: Resistor Measurement

**উদ্দেশ্য:** Resistance Measurement শেখা।

- কয়েকটি আলাদা Resistor সংগ্রহ করুন।
- Resistor-এর Marking বা Colour Code দেখুন।
- Multimeter দিয়ে Resistance মাপুন।
- Expected Value-এর সঙ্গে Reading তুলনা করুন।

### Practical Task 03: Series Circuit তৈরি

**উদ্দেশ্য:** Series Connection বোঝা।

- দুটি Resistor নিন।
- Series-এ সংযুক্ত করুন।
- Total Resistance হিসাব করুন।
- Multimeter দিয়ে Resistance মাপুন।
- Calculated ও Measured Value তুলনা করুন।

![Breadboard-এ দুটি Resistor Series-এ সংযুক্ত করে Practical Lab পরীক্ষা](/images/volume-01/part-04/breadboard-resistors-lab.jpg)

### Practical Task 04: Parallel Circuit তৈরি

**উদ্দেশ্য:** Parallel Connection বোঝা।

- দুটি Resistor নিন।
- Parallel-এ সংযুক্ত করুন।
- Equivalent Resistance হিসাব করুন।
- Multimeter দিয়ে মাপুন।
- ফলাফল তুলনা করুন।

### Practical Task 05: Ohm's Law Verification

**উদ্দেশ্য:** Ohm's Law বাস্তবে যাচাই করা।

- একটি Low-Voltage DC Power Source নিন।
- উপযুক্ত Resistor ব্যবহার করুন।
- Voltage মাপুন।
- উপযুক্ত নিরাপদ পদ্ধতিতে Current মাপুন।
- Ohm's Law দিয়ে Current হিসাব করুন।
- Measured ও Calculated Result তুলনা করুন।

### Practical Task 06: Continuity Test

**উদ্দেশ্য:** Open ও Connected Path চেনা।

- একটি Wire নিন।
- দুই প্রান্তে Continuity পরীক্ষা করুন।
- Wire বিচ্ছিন্ন অবস্থায় Reading দেখুন।
- একটি Fuse-এর Continuity পরীক্ষা করুন।

### Practical Task 07: Capacitor Identification

**উদ্দেশ্য:** Capacitor-এর Basic Identification।

- বিভিন্ন Capacitor সংগ্রহ করুন।
- তাদের Value ও Polarity শনাক্ত করুন।
- উপযুক্ত Meter দিয়ে Capacitance মাপুন।
- Reading তুলনা করুন।

### Practical Task 08: Motherboard Ground Identification

**উদ্দেশ্য:** Motherboard-এ Ground Point চেনা।

- একটি সম্পূর্ণ Power-Disconnected Motherboard নিন।
- পরিচিত Ground Point শনাক্ত করুন।
- Multimeter Continuity Mode-এ রাখুন।
- বিভিন্ন Ground Point পরীক্ষা করুন।

## Part 04: গুরুত্বপূর্ণ Formula Sheet

| বিষয় | Formula |
|---|---|
| Ohm's Law | `V = I × R` |
| Current | `I = V / R` |
| Resistance | `R = V / I` |
| DC Power | `P = V × I` |
| Power | `P = I² × R` |
| Power | `P = V² / R` |
| Series Resistance | `R_T = R₁ + R₂ + ...` |
| Parallel Resistance | `1/R_T = 1/R₁ + 1/R₂ + ...` |
| Frequency | `f = 1 / T` |
| Time Period | `T = 1 / f` |
| Conductor Resistance | `R = ρ × (L / A)` |

## Part 04: Short Questions & Answers

1. **Electricity কী?**
   Electric Charge-এর উপস্থিতি ও চলাচলের সঙ্গে সম্পর্কিত প্রাকৃতিক ঘটনাকে Electricity বলা হয়।

2. **Voltage কী?**
   দুটি Point-এর মধ্যে বৈদ্যুতিক Potential Difference-কে Voltage বলা হয়।

3. **Voltage-এর একক কী?**
   Volt (`V`)।

4. **Current কী?**
   প্রতি একক সময়ে কোনো Point দিয়ে Electric Charge প্রবাহের হারকে Current বলা হয়।

5. **Current-এর একক কী?**
   Ampere (`A`)।

6. **Resistance কী?**
   Electric Current-এর প্রবাহে বাধা দেওয়ার বৈশিষ্ট্যকে Resistance বলা হয়।

7. **Resistance-এর একক কী?**
   Ohm (`Ω`)।

8. **Power কী?**
   Electrical Energy ব্যবহারের বা স্থানান্তরের হারকে Power বলা হয়।

9. **Power-এর একক কী?**
   Watt (`W`)।

10. **Ohm's Law কী?**
    নির্দিষ্ট শর্তে Voltage, Current ও Resistance-এর সম্পর্ক: `V = I × R`।

11. **AC-এর পূর্ণরূপ কী?**
    Alternating Current।

12. **DC-এর পূর্ণরূপ কী?**
    Direct Current।

13. **Series Circuit-এ কোন Parameter একই থাকে?**
    Current।

14. **Parallel Circuit-এ কোন Parameter একই থাকে?**
    Voltage।

15. **Open Circuit কী?**
    যে Circuit-এর Electrical Path বিচ্ছিন্ন থাকে।

16. **Short Circuit কী?**
    দুটি ভিন্ন Potential-এর মধ্যে অনাকাঙ্ক্ষিত Low-Resistance Path তৈরি হওয়া।

17. **Ground কী?**
    Circuit-এর একটি Reference Point বা Return Path।

18. **Frequency-এর একক কী?**
    Hertz (`Hz`)।

19. **Capacitance-এর একক কী?**
    Farad (`F`)।

20. **Inductance-এর একক কী?**
    Henry (`H`)।

## Part 04: MCQ Examination

নিজেকে যাচাই করুন (১৫টি প্রশ্ন):

**১. Voltage-এর একক কোনটি?**

- A. Ampere
- B. Volt
- C. Ohm
- D. Watt

> **সঠিক উত্তর:** B. Volt

**২. Current-এর প্রতীক কোনটি?**

- A. V
- B. R
- C. I
- D. P

> **সঠিক উত্তর:** C. I

**৩. Resistance-এর একক কী?**

- A. Farad
- B. Henry
- C. Ohm
- D. Hertz

> **সঠিক উত্তর:** C. Ohm

**৪. Ohm's Law-এর সঠিক সূত্র কোনটি?**

- A. `V = I × R`
- B. `P = V × I`
- C. `R = P × I`
- D. `I = V × R`

> **সঠিক উত্তর:** A. `V = I × R`

**৫. DC-এর পূর্ণরূপ কী?**

- A. Direct Current
- B. Digital Current
- C. Double Current
- D. Dynamic Current

> **সঠিক উত্তর:** A. Direct Current

**৬. Series Circuit-এ কোনটি একই থাকে?**

- A. Voltage
- B. Current
- C. Resistance
- D. Power

> **সঠিক উত্তর:** B. Current

**৭. Parallel Circuit-এ কোনটি একই থাকে?**

- A. Current
- B. Resistance
- C. Voltage
- D. Power

> **সঠিক উত্তর:** C. Voltage

**৮. Power-এর SI Unit কোনটি?**

- A. Volt
- B. Ampere
- C. Watt
- D. Ohm

> **সঠিক উত্তর:** C. Watt

**৯. Frequency-এর একক কোনটি?**

- A. Henry
- B. Hertz
- C. Farad
- D. Ohm

> **সঠিক উত্তর:** B. Hertz

**১০. Capacitance-এর একক কোনটি?**

- A. Farad
- B. Watt
- C. Volt
- D. Ampere

> **সঠিক উত্তর:** A. Farad

**১১. Inductance-এর একক কোনটি?**

- A. Ohm
- B. Henry
- C. Hertz
- D. Watt

> **সঠিক উত্তর:** B. Henry

**১২. Open Circuit হলে সাধারণত কী ঘটে?**

- A. Current Path বিচ্ছিন্ন হয়
- B. Resistance শূন্য হয়
- C. Voltage সবসময় বেড়ে যায়
- D. Frequency শূন্য হয়

> **সঠিক উত্তর:** A. Current Path বিচ্ছিন্ন হয়

**১৩. DC Circuit-এ Power-এর সূত্র কোনটি?**

- A. `P = V × I`
- B. `P = V + I`
- C. `P = V / I`
- D. `P = R / I`

> **সঠিক উত্তর:** A. `P = V × I`

**১৪. Motherboard-এর Power Rail-এ Low Resistance পাওয়া গেলে কী করা উচিত?**

- A. সরাসরি Short নিশ্চিত করা
- B. সরাসরি Voltage Inject করা
- C. Circuit Context অনুযায়ী যাচাই করা
- D. সব Capacitor খুলে ফেলা

> **সঠিক উত্তর:** C. Circuit Context অনুযায়ী যাচাই করা

**১৫. Current Measurement-এর সময় Multimeter কীভাবে যুক্ত করতে হয়?**

- A. Parallel
- B. Series
- C. Ground-এর সঙ্গে শুধু
- D. যেকোনোভাবে

> **সঠিক উত্তর:** B. Series

## Part 04: Final Learning Checklist

এই Part শেষ করার পর শিক্ষার্থী নিচের বিষয়গুলো বুঝতে ও করতে পারবে:

- [ ] Electricity ও Electric Charge-এর Basic ধারণা ব্যাখ্যা করতে পারবে।
- [ ] Voltage, Current, Resistance ও Power-এর পার্থক্য বুঝতে পারবে।
- [ ] AC ও DC শনাক্ত করতে পারবে।
- [ ] Ohm's Law ও Watt's Law দিয়ে Calculation করতে পারবে।
- [ ] Series ও Parallel Circuit বিশ্লেষণ করতে পারবে।
- [ ] Open Circuit ও Short Circuit-এর পার্থক্য বুঝতে পারবে।
- [ ] Ground ও Common Ground শনাক্ত করতে পারবে।
- [ ] Positive ও Negative Voltage বুঝতে পারবে।
- [ ] Electrical Polarity যাচাই করতে পারবে।
- [ ] Frequency ও Signal-এর Basic ধারণা বুঝতে পারবে।
- [ ] Capacitance ও Inductance-এর কাজ ব্যাখ্যা করতে পারবে।
- [ ] Conductor, Insulator ও Semiconductor-এর পার্থক্য বুঝতে পারবে।
- [ ] Multimeter দিয়ে Basic Electrical Measurement করতে পারবে।
- [ ] Laptop Motherboard-এর Power Flow সম্পর্কে ধারণা পাবে।
- [ ] Power Rail ও Voltage Regulator-এর Basic Function বুঝতে পারবে।

> **Part 04-এর মূল শিক্ষা:** Laptop বা Desktop Motherboard Repairing করতে হলে প্রথমে Electricity-এর আচরণ বুঝতে হবে। Voltage কোথা থেকে আসছে, Current কীভাবে প্রবাহিত হচ্ছে, Resistance কোথায় পরিবর্তিত হচ্ছে এবং Power কীভাবে ব্যবহৃত হচ্ছে - এসব বুঝতে পারলে Fault Diagnosis অনেক বেশি যুক্তিসংগত ও নির্ভুল হবে।

> **Part 04 সম্পন্ন - Basic Electricity & Electronics**
