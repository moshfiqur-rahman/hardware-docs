> **Volume 01:** Basic Electronics, Tools & Repairing Fundamentals | **Level:** Beginner to Intermediate | **Topic:** Electronic Components - Identification & Working Principles

**ইলেকট্রনিক কম্পোনেন্ট শনাক্তকরণ ও কার্যপ্রণালি**

Electronic Component হলো একটি Electronic Circuit-এর মূল building block। একটি Laptop বা Desktop Motherboard-এ শত শত থেকে হাজার হাজার ছোট-বড় Electronic Component থাকে। প্রতিটি Component-এর নির্দিষ্ট কাজ রয়েছে। কোনো Component Voltage নিয়ন্ত্রণ করে, কোনোটি Current প্রবাহে বাধা দেয়, কোনোটি Energy Store করে, আবার কোনোটি Switching ও Signal Processing-এর কাজ করে।

একজন Chip-Level Technician-এর জন্য শুধু Component-এর নাম জানা যথেষ্ট নয়। তাকে জানতে হবে:

- Component দেখতে কেমন?
- PCB-তে কীভাবে শনাক্ত করতে হয়?
- Component-এর Symbol কী?
- Component-এর Pin বা Terminal কোনগুলো?
- Component কীভাবে কাজ করে?
- Motherboard-এ কোথায় ব্যবহার হয়?
- Component নষ্ট হলে কী ধরনের সমস্যা হয়?
- Multimeter দিয়ে কীভাবে প্রাথমিকভাবে পরীক্ষা করতে হয়?
- কোন অবস্থায় Datasheet ও Schematic অনুসরণ করতে হয়?

এই Part-এ মোট ৩২টি Electronic Component নিয়ে আলোচনা করা হবে। এগুলোকে দুইটি প্রধান ভাগে ভাগ করা হয়েছে।

### Part 05-এর বিষয়বস্তু

| ক্রম | বিভাগ | বিষয়বস্তু |
|---|---|---|
| `01-13` | **Passive Components** | Resistor, Capacitor, Inductor, Transformer, Fuse এবং অন্যান্য Passive Component। |
| `14-32` | **Active Components** | Diode, Transistor, MOSFET, IC, Controller এবং বিভিন্ন Semiconductor Component। |

## Section A: Passive Components

**Passive Component কী?**

Passive Component হলো এমন Electronic Component, যা সাধারণভাবে নিজে থেকে Signal Amplification বা Active Gain তৈরি করে না। এগুলো Energy Store, Transfer, Filter, Limit বা Dissipate করতে পারে।

Passive Component-এর সাধারণ উদাহরণ:

- Resistor
- Capacitor
- Inductor
- Transformer
- Fuse
- Thermistor

এখন প্রতিটি Component বিস্তারিতভাবে আলোচনা করা যাক।

## 01. Resistor

![Carbon Film Resistor-এর প্রস্থচ্ছেদ (Cross-Section) ও Colour Band গঠন](/images/volume-01/part-05/resistor-overview.jpg)

### ১.১ Resistor কী?

Resistor হলো একটি Passive Electronic Component, যা Electrical Circuit-এ Current প্রবাহ নিয়ন্ত্রণ বা সীমিত করতে ব্যবহৃত হয়।

Resistor-এর প্রধান কাজ হলো নির্দিষ্ট পরিমাণ Electrical Resistance তৈরি করা।

- **Resistor-এর Symbol:** `R`
- **Resistance-এর একক:** `Ohm (Ω)`

### ১.২ Resistor কীভাবে কাজ করে?

কোনো Resistor-এর দুই প্রান্তে Voltage প্রয়োগ করলে এর মধ্য দিয়ে Current প্রবাহিত হয়। Resistor-এর Resistance অনুযায়ী Current-এর পরিমাণ নির্ধারিত হয়।

Ohm's Law:

```text
I = V / R
```

অর্থাৎ Resistance বেশি হলে একই Voltage-এ Current কম প্রবাহিত হবে।

Resistor-এর মধ্য দিয়ে প্রবাহিত Electrical Energy সাধারণত Heat হিসেবে Dissipate হয়।

### ১.৩ Resistor-এর প্রকারভেদ

Resistor বিভিন্ন ধরনের হয়ে থাকে।

**Fixed Resistor:**

- Carbon Film Resistor
- Metal Film Resistor
- Metal Oxide Resistor
- Thick Film Resistor
- Thin Film Resistor
- Wirewound Resistor

**Variable Resistor:**

- Potentiometer
- Rheostat
- Trimmer Resistor

**Special Resistor:**

- Current Sense Resistor
- Thermistor
- Photoresistor বা LDR

### ১.৪ SMD Resistor কী?

SMD-এর পূর্ণরূপ **Surface Mount Device**। SMD Resistor সরাসরি PCB-এর Surface-এ Solder করা হয়।

Laptop Motherboard-এ সাধারণত ছোট আকারের SMD Resistor ব্যবহার করা হয়। এগুলোর গায়ে কখনো Value লেখা থাকে, আবার অনেক ছোট Resistor-এ কোনো Marking থাকে না।

![PCB-তে সোল্ডার করা বিভিন্ন মানের SMD Resistor (Marking Code-সহ)](/images/volume-01/part-05/smd-resistors-pcb.jpg)

### ১.৫ Resistor-এর Identification

![4-Band Resistor Colour Code ও SMD Marking উদাহরণ (102, 103, 472, 1001)](/images/volume-01/part-05/resistor-color-code-smd.svg)

Resistor শনাক্ত করার কয়েকটি পদ্ধতি রয়েছে।

1. **Colour Code**

   Through-hole Resistor-এর গায়ে বিভিন্ন রঙের Band থাকে। প্রতিটি Band নির্দিষ্ট Number, Multiplier বা Tolerance নির্দেশ করে।

2. **SMD Marking**

   কিছু SMD Resistor-এ তিন বা চার Digit-এর Code থাকে।

   উদাহরণ:

   - `102` = `1kΩ`
   - `103` = `10kΩ`
   - `472` = `4.7kΩ`
   - `1001` = `1kΩ`

   তবে সব SMD Resistor-এ এই Marking System থাকে না।

3. **Multimeter**

   Resistor-এর দুই Terminal-এ Probe ধরে Resistance Measurement করা যায়।

### ১.৬ Resistor-এর গুরুত্বপূর্ণ Specification

| Parameter | অর্থ |
|---|---|
| Resistance | কত Ohm |
| Tolerance | নির্ধারিত মান থেকে গ্রহণযোগ্য বিচ্যুতি |
| Power Rating | সর্বোচ্চ নির্ধারিত Power Dissipation |
| Temperature Coefficient | তাপমাত্রার কারণে Resistance পরিবর্তন |
| Package Size | Physical Size |

### ১.৭ Motherboard-এ Resistor-এর কাজ

- Current Limiting
- Voltage Divider
- Pull-up ও Pull-down
- Signal Conditioning
- Feedback Circuit
- Current Sensing
- Gate Control
- Protection Circuit

### ১.৮ Resistor নষ্ট হলে কী সমস্যা হয়?

- Open Circuit
- Resistance Value পরিবর্তন
- PCB Track বা Circuit-এর নির্দিষ্ট Signal বিচ্ছিন্ন হওয়া
- ভুল Voltage তৈরি হওয়া
- IC-এর Input বা Output Signal অস্বাভাবিক হওয়া

### ১.৯ Resistor কীভাবে পরীক্ষা করবেন?

1. Motherboard-এর Power Disconnect করুন।
2. Capacitor-এর Stored Charge নিরাপদভাবে Discharge হয়েছে কি না নিশ্চিত করুন।
3. Multimeter Resistance Mode-এ রাখুন।
4. Resistor-এর দুই পাশে Probe ধরুন।
5. Reading পর্যবেক্ষণ করুন।
6. Schematic বা Component Marking-এর সঙ্গে তুলনা করুন।

> **গুরুত্বপূর্ণ:** In-circuit অবস্থায় Parallel Path-এর কারণে Resistance Reading পরিবর্তিত হতে পারে। সঠিক Value নিশ্চিত করতে প্রয়োজন হলে Resistor-এর একটি প্রান্ত Circuit থেকে বিচ্ছিন্ন করে মাপতে হবে।

## 02. Capacitor

![বিভিন্ন মানের Capacitor (Siemens 40µF ও 100µF)](/images/volume-01/part-05/capacitor-overview.jpg)

### ২.১ Capacitor কী?

Capacitor হলো একটি Passive Electronic Component, যা Electric Field-এর মাধ্যমে Electrical Energy Store করে।

Capacitor-এর প্রধান কাজ:

- Energy Storage
- Voltage Filtering
- Noise Reduction
- Decoupling
- Signal Coupling

**প্রতীক ও একক:**

- **Capacitance-এর প্রতীক:** `C`
- **একক:** `Farad (F)`

### ২.২ Capacitor কীভাবে তৈরি হয়?

একটি সাধারণ Capacitor-এর ভিতরে থাকে:

- দুটি Conductive Plate।
- Plate-এর মাঝখানে Dielectric Material।

Dielectric হলো একটি Insulating Material। যখন Capacitor-এর দুই প্রান্তে Voltage প্রয়োগ করা হয়, তখন Plate দুটির মধ্যে Electric Field তৈরি হয় এবং Energy Store হয়।

### ২.৩ Capacitor-এর প্রকারভেদ

- Ceramic Capacitor
- Electrolytic Capacitor
- Tantalum Capacitor
- Polymer Capacitor
- Film Capacitor
- Mica Capacitor
- Supercapacitor

### ২.৪ Capacitor-এর গুরুত্বপূর্ণ Specification

| Parameter | অর্থ |
|---|---|
| Capacitance | কত Charge Store করতে পারে |
| Voltage Rating | নির্ধারিত সর্বোচ্চ Working Voltage |
| Tolerance | Capacitance-এর গ্রহণযোগ্য বিচ্যুতি |
| ESR | Equivalent Series Resistance |
| Leakage Current | Dielectric দিয়ে অনাকাঙ্ক্ষিত Current |
| Temperature Rating | কাজের অনুমোদিত তাপমাত্রা |

### ২.৫ Capacitor-এর Polarity

![Capacitor-এর Polarity Marking ও Schematic Symbol - Ceramic, Electrolytic, Tantalum ও Polymer](/images/volume-01/part-05/capacitor-polarity-types.svg)

Capacitor দুই ধরনের হতে পারে।

**Polarized Capacitor:**

এগুলোর Positive এবং Negative Terminal থাকে।

উদাহরণ:

- Electrolytic Capacitor
- অনেক Tantalum Capacitor

**Non-polarized Capacitor:**

এগুলোর নির্দিষ্ট Positive বা Negative Terminal থাকে না।

উদাহরণ:

- সাধারণ Ceramic Capacitor
- Film Capacitor

### ২.৬ Motherboard-এ Capacitor-এর কাজ

- CPU Power Rail Filtering
- RAM Power Filtering
- GPU Power Filtering
- Input Voltage Stabilization
- Noise Reduction
- Decoupling
- Switching Regulator Output Filtering

### ২.৭ Capacitor নষ্ট হলে কী সমস্যা হয়?

- Power Rail Short Circuit।
- Voltage Ripple বেড়ে যাওয়া।
- System Instability।
- Laptop Boot না হওয়া।
- Random Shutdown।
- Component অতিরিক্ত গরম হওয়া।

### ২.৮ Capacitor কীভাবে পরীক্ষা করবেন?

**প্রাথমিক পরীক্ষা:**

1. Power Disconnect করুন।
2. Capacitor-এর Stored Charge নিরাপদভাবে Discharge করুন।
3. Multimeter Capacitance Mode-এ রাখুন।
4. Capacitor-এর দুই Terminal-এ Probe ধরুন।
5. Reading পর্যবেক্ষণ করুন।

**Short Test:**

Continuity বা Resistance Mode দিয়ে Short-এর প্রাথমিক ধারণা পাওয়া যায়। তবে Capacitor চার্জ হওয়ার কারণে Reading পরিবর্তিত হতে পারে। Motherboard-এর Parallel Circuit-ও Reading-কে প্রভাবিত করতে পারে।

**ESR Test:**

ESR Meter দিয়ে Capacitor-এর Equivalent Series Resistance পরীক্ষা করা যায়।

## 03. Ceramic Capacitor

![SMD Multilayer Ceramic Capacitor (MLCC) - Carrier Tape-এ সংরক্ষিত](/images/volume-01/part-05/ceramic-capacitor-mlcc.jpg)

### ৩.১ Ceramic Capacitor কী?

Ceramic Capacitor হলো এমন একটি Capacitor, যেখানে Ceramic Material Dielectric হিসেবে ব্যবহৃত হয়। এটি সাধারণত ছোট আকারের হয় এবং Motherboard-এর বিভিন্ন জায়গায় ব্যাপকভাবে ব্যবহার করা হয়।

### ৩.২ Ceramic Capacitor কীভাবে কাজ করে?

Ceramic Dielectric-এর দুই পাশে Conductive Electrode থাকে। Voltage প্রয়োগ করলে Electric Field তৈরি হয় এবং Capacitor Energy Store করে। এটি দ্রুত Charging ও Discharging করতে পারে।

### ৩.৩ Ceramic Capacitor-এর প্রকারভেদ

সাধারণভাবে Ceramic Capacitor-কে Dielectric Characteristic অনুযায়ী ভাগ করা হয়।

**Class 1:**

- `C0G/NP0`
- Temperature Stability ভালো।
- Capacitance তুলনামূলক স্থিতিশীল।
- Precision Circuit-এ ব্যবহৃত হয়।

**Class 2:**

- `X7R`
- `X5R`
- `Y5V`
- এগুলোতে তুলনামূলক বেশি Capacitance পাওয়া যায়, তবে Temperature ও DC Bias-এর কারণে Capacitance পরিবর্তিত হতে পারে।

### ৩.৪ MLCC কী?

MLCC-এর পূর্ণরূপ **Multilayer Ceramic Capacitor**। এটি একাধিক Ceramic Dielectric Layer এবং Conductive Electrode দিয়ে তৈরি।

Laptop Motherboard-এ সবচেয়ে বেশি দেখা যায় এমন Capacitor-এর মধ্যে MLCC অন্যতম।

### ৩.৫ Ceramic Capacitor-এর Identification

- সাধারণত ছোট Rectangular SMD Package।
- রং সাধারণত Brown, Beige বা Light Grey।
- অধিকাংশ ক্ষেত্রে কোনো Marking থাকে না।
- Value জানতে Schematic, BOM বা Boardview প্রয়োজন হতে পারে।

### ৩.৬ Motherboard-এ ব্যবহার

- CPU Decoupling
- RAM Decoupling
- Power Rail Filtering
- High-Frequency Noise Reduction
- IC-এর কাছাকাছি Local Energy Storage

### ৩.৭ Ceramic Capacitor নষ্ট হলে

- Internal Short
- Crack
- Capacitance কমে যাওয়া
- Leakage
- Mechanical Damage

সবচেয়ে গুরুত্বপূর্ণ সমস্যা হলো MLCC Short হয়ে গেলে কোনো Power Rail Ground-এর সঙ্গে Short হতে পারে।

### ৩.৮ কীভাবে পরীক্ষা করবেন?

1. Board Power Disconnect করুন।
2. সন্দেহজনক Capacitor-এর দুই পাশে Resistance পরীক্ষা করুন।
3. একই Rail-এর অন্যান্য Capacitor-এর সঙ্গে Reading তুলনা করুন।
4. প্রয়োজনে Capacitor খুলে আলাদাভাবে পরীক্ষা করুন।
5. Capacitance ও Insulation Behaviour যাচাই করুন।

> **সতর্কতা:** CPU Core-এর মতো Low-Impedance Rail-এ Capacitor-এর পাশে Low Resistance পাওয়া গেলেই Capacitor Short হয়েছে বলা যাবে না।

## 04. Electrolytic Capacitor

![উচ্চ Capacitance যুক্ত Electrolytic Capacitor (6800µF 40V)](/images/volume-01/part-05/electrolytic-capacitor.jpg)

### ৪.১ Electrolytic Capacitor কী?

Electrolytic Capacitor হলো একটি Polarized Capacitor, যেখানে Electrolyte ব্যবহৃত হয় এবং সাধারণত তুলনামূলক বেশি Capacitance পাওয়া যায়। এগুলো সাধারণত Cylindrical Shape-এর হয়।

### ৪.২ কীভাবে কাজ করে?

Electrolytic Capacitor-এর মধ্যে একটি পাতলা Oxide Layer Dielectric হিসেবে কাজ করে। Electrolyte ও Electrode-এর মাধ্যমে এটি Capacitance তৈরি করে।

### ৪.৩ Electrolytic Capacitor-এর বৈশিষ্ট্য

- উচ্চ Capacitance পাওয়া যায়।
- সাধারণত Polarized।
- ESR গুরুত্বপূর্ণ Parameter।
- নির্দিষ্ট Voltage Rating থাকে।
- Temperature Rating থাকে।
- বয়স ও তাপমাত্রার কারণে Performance কমতে পারে।

### ৪.৪ Identification

Electrolytic Capacitor-এর গায়ে সাধারণত লেখা থাকে:

- Capacitance
- Voltage Rating
- Temperature Rating
- Manufacturer
- Series Number

উদাহরণ:

```text
1000µF 25V
```

এর অর্থ:

- Capacitance = `1000µF`
- Voltage Rating = `25V`

### ৪.৫ Motherboard ও Power Supply-তে ব্যবহার

- Input Filtering
- Output Filtering
- Bulk Energy Storage
- Ripple Reduction
- Power Supply Stabilization

### ৪.৬ নষ্ট হলে কী সমস্যা হয়?

![নষ্ট/ফুলে যাওয়া Electrolytic Capacitor (Swollen/Bulging Top ও High ESR Failure)](/images/volume-01/part-05/electrolytic-swollen-fault.jpg)

- Capacitor ফুলে যাওয়া।
- Electrolyte Leakage।
- ESR বেড়ে যাওয়া।
- Capacitance কমে যাওয়া।
- Power Supply Instability।
- Random Restart।
- Ripple Voltage বেড়ে যাওয়া।

### ৪.৭ পরীক্ষা করার পদ্ধতি

- Visual Inspection
- Capacitance Measurement
- ESR Measurement
- Leakage Test

শুধু বাইরে থেকে Capacitor ভালো দেখালেই এটি ভালো - এমন নিশ্চয়তা নেই।

> **সতর্কতা:** Polarized Capacitor উল্টো Polarity-তে বসালে অতিরিক্ত গরম, Leakage বা বিস্ফোরণের ঝুঁকি তৈরি হতে পারে।

## 05. Tantalum Capacitor

![10µF 16V SMD 1210 Tantalum Capacitor ও Polarity Marking](/images/volume-01/part-05/tantalum-capacitor-smd.jpg)

### ৫.১ Tantalum Capacitor কী?

Tantalum Capacitor হলো একটি Polarized Capacitor, যেখানে Tantalum Material ব্যবহার করে Capacitance তৈরি করা হয়। এটি ছোট আকারে তুলনামূলক বেশি Capacitance দিতে পারে।

### ৫.২ কীভাবে কাজ করে?

Tantalum Capacitor-এর মধ্যে Tantalum Anode এবং একটি অত্যন্ত পাতলা Tantalum Oxide Dielectric Layer থাকে। এই Dielectric Layer-এর মাধ্যমে Charge Store হয়।

### ৫.৩ Tantalum Capacitor-এর বৈশিষ্ট্য

- ছোট আকার।
- উচ্চ Capacitance Density।
- Stable Electrical Characteristics।
- নির্দিষ্ট Polarity।
- নির্দিষ্ট Voltage Rating।
- Surge Current ও Overvoltage-এর প্রতি সংবেদনশীল হতে পারে।

### ৫.৪ Identification

Tantalum Capacitor সাধারণত:

- Yellow
- Black
- Brown
- Molded SMD Package

আকারে পাওয়া যায়। কিছু Package-এ Polarity Marking থাকে।

### ৫.৫ Motherboard-এ ব্যবহার

- Power Rail Filtering
- Bulk Decoupling
- Voltage Stabilization
- DC Power Circuit

### ৫.৬ নষ্ট হলে কী সমস্যা হয়?

- Short Circuit
- Leakage
- Open Circuit
- অতিরিক্ত গরম হওয়া
- Power Rail Down

### ৫.৭ পরীক্ষা করার পদ্ধতি

1. Power Disconnect করুন।
2. Polarity শনাক্ত করুন।
3. Resistance ও Short Test করুন।
4. Capacitance মাপুন।
5. প্রয়োজন হলে Component বিচ্ছিন্ন করে পরীক্ষা করুন।

> **গুরুত্বপূর্ণ:** Tantalum Capacitor Replace করার সময় Capacitance, Voltage Rating, Polarity, ESR এবং Surge Requirement বিবেচনা করতে হবে।

## 06. Polymer Capacitor

![Solid Conductive Polymer Tantalum Capacitor-এর Cross-Section গঠন](/images/volume-01/part-05/polymer-capacitor.jpg)

### ৬.১ Polymer Capacitor কী?

Polymer Capacitor হলো এমন এক ধরনের Capacitor, যেখানে Solid Conductive Polymer Electrolyte হিসেবে ব্যবহৃত হয়। এগুলো সাধারণত Power Supply ও High-Performance Electronic Circuit-এ ব্যবহার করা হয়।

### ৬.২ কীভাবে কাজ করে?

অন্যান্য Capacitor-এর মতো এটিও Electric Field-এর মাধ্যমে Energy Store করে। তবে Conductive Polymer ব্যবহারের কারণে অনেক ক্ষেত্রে ESR কম হয় এবং High-Frequency Performance ভালো পাওয়া যায়।

### ৬.৩ বৈশিষ্ট্য

- Low ESR।
- ভালো Ripple Current Handling।
- তুলনামূলক ভালো Thermal Performance।
- দীর্ঘমেয়াদি স্থিতিশীলতা।
- নির্দিষ্ট Voltage Rating।
- Polarized ও Non-polarized বিভিন্ন Design পাওয়া যায়।

### ৬.৪ Identification

- Cylindrical SMD Package।
- ছোট Metal Can।
- Flat বা Molded Package।
- Manufacturer ও Series অনুযায়ী বিভিন্ন Shape।

### ৬.৫ Motherboard-এ ব্যবহার

- CPU VRM Output।
- GPU Power Circuit।
- High-Current Power Rail।
- DC-DC Converter Output।
- Voltage Filtering।

### ৬.৬ নষ্ট হলে

- Short Circuit।
- Capacitance Degradation।
- Leakage।
- ESR পরিবর্তন।
- Power Rail Instability।

### ৬.৭ পরীক্ষা

- Capacitance Meter
- ESR Meter
- Resistance Measurement
- Visual Inspection

Replacement-এর সময় শুধু Capacitance ও Voltage মিললেই হবে না। ESR, Ripple Current, Polarity ও Physical Compatibility-ও দেখতে হবে।

## 07. Inductor

![PCB-তে ব্যবহৃত Ferrite Core Inductor / Choke (Philips 3H1 RM Cores)](/images/volume-01/part-05/inductor-power-choke.jpg)

### ৭.১ Inductor কী?

Inductor হলো একটি Passive Electronic Component, যা Magnetic Field-এর মাধ্যমে Energy Store করে। Inductor সাধারণত Coil বা তার পেঁচিয়ে তৈরি করা হয়।

- **Inductance-এর প্রতীক:** `L`
- **একক:** `Henry (H)`

### ৭.২ কীভাবে কাজ করে?

Inductor-এর মধ্য দিয়ে Current প্রবাহিত হলে Magnetic Field তৈরি হয়। Current পরিবর্তিত হলে Magnetic Field পরিবর্তিত হয় এবং Inductor-এ এমন Voltage তৈরি হয়, যা Current-এর পরিবর্তনকে বাধা দেয়।

Inductor-এর মৌলিক সম্পর্ক:

```text
V_L = L × (di / dt)
```

### ৭.৩ Inductor-এর প্রকারভেদ

- Air Core Inductor
- Iron Core Inductor
- Ferrite Core Inductor
- Power Inductor
- Shielded Inductor
- Unshielded Inductor
- SMD Inductor

### ৭.৪ Identification

Motherboard-এ Inductor সাধারণত:

- বড় Square বা Rectangular Shape।
- কালো, ধূসর বা বিভিন্ন রঙের Molded Body।
- কিছু Inductor-এ Marking থাকে।
- Schematic-এ সাধারণত `L` Prefix দিয়ে চিহ্নিত হয়।

উদাহরণ:

- `L1`
- `L2`
- `PL301`

Reference Designator Manufacturer অনুযায়ী ভিন্ন হতে পারে।

### ৭.৫ Motherboard-এ Inductor-এর ব্যবহার

- CPU VRM
- GPU VRM
- Buck Converter
- Boost Converter
- DC-DC Converter
- Power Filtering

### ৭.৬ Inductor নষ্ট হলে কী সমস্যা হয়?

- Winding Open
- Internal Short
- Inductance পরিবর্তন
- Core Damage
- অতিরিক্ত গরম হওয়া

### ৭.৭ Inductor কীভাবে পরীক্ষা করবেন?

1. Power Disconnect করুন।
2. Multimeter Continuity Mode-এ রাখুন।
3. Inductor-এর দুই Terminal পরীক্ষা করুন।
4. Open Circuit আছে কি না দেখুন।
5. প্রয়োজন হলে LCR Meter দিয়ে Inductance মাপুন।

> **গুরুত্বপূর্ণ:** Inductor-এর দুই প্রান্তে Low Resistance পাওয়া সাধারণত স্বাভাবিক হতে পারে। তাই শুধু Beep শুনে Inductor Short বলা যাবে না।

## 08. Ferrite Bead

![High-Frequency EMI Suppression Filter ও Ferrite Component (250V 2A)](/images/volume-01/part-05/ferrite-bead-smd.jpg)

### ৮.১ Ferrite Bead কী?

Ferrite Bead হলো একটি Passive Component, যা Electronic Circuit-এ High-Frequency Noise ও Electromagnetic Interference (EMI) কমাতে ব্যবহার করা হয়। এটি দেখতে অনেকটা ছোট SMD Resistor-এর মতো।

### ৮.২ কীভাবে কাজ করে?

Ferrite Bead-এর Ferrite Material High-Frequency Signal-এর জন্য Frequency-dependent Impedance তৈরি করে। এটি High-Frequency Noise-এর কিছু অংশ Heat হিসেবে Dissipate করতে পারে। DC বা Low-Frequency Signal সাধারণত তুলনামূলক সহজে পার হতে পারে।

### ৮.৩ Ferrite Bead-এর কাজ

- EMI Reduction
- High-Frequency Noise Suppression
- Power Rail Filtering
- Signal Line Noise Control

### ৮.৪ Motherboard-এ ব্যবহার

- USB Power Line
- Display Signal Circuit
- Audio Circuit
- Communication Line
- Power Input Filtering

### ৮.৫ Ferrite Bead নষ্ট হলে

- Open Circuit
- Physical Crack
- অতিরিক্ত গরম হওয়া
- Noise Filtering Performance কমে যাওয়া

### ৮.৬ পরীক্ষা করার পদ্ধতি

1. Power Disconnect করুন।
2. Continuity Test করুন।
3. Resistance Reading দেখুন।
4. Circuit Design অনুযায়ী সন্দেহজনক Reading যাচাই করুন।

Ferrite Bead-এর DC Resistance অনেক সময় খুব কম থাকে। তাই Low Resistance দেখেই এটিকে Short বলা যাবে না।

## 09. Transformer

![PC Power Supply-এর High-Frequency Ferrite Core SMPS Transformer](/images/volume-01/part-05/transformer-smps.jpg)

### ৯.১ Transformer কী?

Transformer হলো একটি Passive Electrical Component, যা Electromagnetic Induction-এর মাধ্যমে এক Circuit থেকে অন্য Circuit-এ Electrical Energy Transfer করে। এটি সাধারণত AC বা পরিবর্তনশীল Magnetic Flux-এর মাধ্যমে কাজ করে।

### ৯.২ Transformer-এর গঠন

একটি সাধারণ Transformer-এর প্রধান অংশ:

- Primary Winding
- Secondary Winding
- Magnetic Core
- Insulation

### ৯.৩ কীভাবে কাজ করে?

Primary Winding-এ পরিবর্তনশীল Current প্রবাহিত হলে Magnetic Core-এ পরিবর্তনশীল Magnetic Flux তৈরি হয়। এই Magnetic Flux Secondary Winding-এ Voltage Induce করে।

### ৯.৪ Transformer-এর প্রকারভেদ

- Step-up Transformer
- Step-down Transformer
- Isolation Transformer
- High-Frequency Transformer
- Current Transformer
- Pulse Transformer

### ৯.৫ Turns Ratio

![Transformer-এর Primary/Secondary Winding, Magnetic Core ও Turns Ratio ডায়াগ্রাম](/images/volume-01/part-05/transformer-turns-ratio.svg)

Transformer-এর Voltage Ratio সাধারণভাবে Winding Turns-এর অনুপাতের ওপর নির্ভর করে।

Ideal Transformer-এর ক্ষেত্রে:

```text
V_P / V_S = N_P / N_S
```

এখানে:

- `V_P` = Primary Voltage
- `V_S` = Secondary Voltage
- `N_P` = Primary Turns
- `N_S` = Secondary Turns

### ৯.৬ Laptop Adapter-এ Transformer

Laptop Adapter-এর Switching Power Supply-তে High-Frequency Transformer ব্যবহার করা হয়।

এর কাজ:

- Energy Transfer
- Voltage Conversion
- Primary ও Secondary-এর মধ্যে Isolation

### ৯.৭ Transformer নষ্ট হলে

- Primary Winding Open।
- Secondary Winding Open।
- Winding Short।
- Insulation Breakdown।
- অতিরিক্ত গরম হওয়া।

### ৯.৮ পরীক্ষা

- Visual Inspection
- Winding Continuity
- Winding Resistance
- Inductance Measurement
- Insulation Test

> **সতর্কতা:** Switching Adapter-এর Transformer Primary Side-এর সঙ্গে কাজ করার সময় High Voltage-এর ঝুঁকি থাকে। অভিজ্ঞতা ও উপযুক্ত Isolation/Safety ব্যবস্থা ছাড়া Live Measurement করবেন না।

## 10. Crystal Oscillator

![40 MHz HCMOS SMD Crystal Oscillator Package](/images/volume-01/part-05/crystal-oscillator-smd.jpg)

### ১০.১ Crystal Oscillator কী?

Crystal Oscillator হলো এমন একটি Electronic Component বা Oscillator System, যা নির্দিষ্ট Frequency-এর Periodic Signal তৈরি করতে ব্যবহৃত হয়। অনেক Crystal Resonator-এর ভিতরে Quartz Crystal থাকে।

### ১০.২ কীভাবে কাজ করে?

Quartz Crystal-এর Piezoelectric Effect ব্যবহার করে নির্দিষ্ট Frequency-তে Resonance তৈরি করা যায়। Oscillator Circuit এই Resonance ব্যবহার করে Clock Signal তৈরি করে।

### ১০.৩ Crystal ও Crystal Oscillator-এর পার্থক্য

**Crystal Resonator:**

এটি নিজে থেকে সম্পূর্ণ Clock Signal তৈরি করে না। External Oscillator Circuit প্রয়োজন হয়।

**Crystal Oscillator Module:**

এতে Crystal এবং প্রয়োজনীয় Oscillator Circuit একসঙ্গে থাকতে পারে। এটি সরাসরি Clock Output দিতে পারে।

### ১০.৪ Frequency

![32.768 kHz Quartz Crystal Resonator (RTC Clock-এর জন্য ব্যবহৃত)](/images/volume-01/part-05/rtc-crystal-32khz.jpg)

সাধারণ Crystal Frequency-এর উদাহরণ:

- `32.768 kHz`
- `12 MHz`
- `24 MHz`
- `25 MHz`
- `40 MHz`

সব Motherboard-এ একই Frequency ব্যবহার হয় না।

### ১০.৫ Motherboard-এ ব্যবহার

- Real-Time Clock (RTC)
- Embedded Controller
- Clock Generator
- Communication Circuit
- Processor ও Platform Timing

### ১০.৬ নষ্ট হলে কী সমস্যা হয়?

- Clock Signal না আসা।
- System Boot না হওয়া।
- RTC সমস্যা।
- Communication সমস্যা।
- নির্দিষ্ট Controller Initialize না হওয়া।

### ১০.৭ কীভাবে পরীক্ষা করবেন?

- Multimeter দিয়ে শুধু DC Voltage পরীক্ষা করলে Oscillation নিশ্চিত হয় না।
- Oscilloscope দিয়ে Frequency ও Waveform পরীক্ষা করা যায়।
- Circuit Diagram অনুযায়ী Oscillator-এর Supply ও Enable Signal পরীক্ষা করতে হয়।

> **সতর্কতা:** Oscillator-এর Output Pin-এ ভুল Probe Loading দিলে Oscillation বন্ধ হয়ে যেতে পারে। High-Impedance Probe ব্যবহার এবং সঠিক Measurement Technique গুরুত্বপূর্ণ।

## 11. Fuse

![Power Supply Board-এ ব্যবহৃত Overcurrent Protection Fuse (250V, 7A)](/images/volume-01/part-05/fuse-electronics.jpg)

### ১১.১ Fuse কী?

Fuse হলো একটি Electrical Protection Component, যা অতিরিক্ত Current প্রবাহের কারণে নির্দিষ্ট শর্তে Circuit বিচ্ছিন্ন করে দেয়। Fuse-এর প্রধান কাজ হলো Circuit ও অন্যান্য Component-কে Overcurrent-এর ক্ষতি থেকে রক্ষা করা।

### ১১.২ কীভাবে কাজ করে?

Fuse-এর ভিতরে একটি নির্দিষ্ট Current-Carrying Element থাকে। অতিরিক্ত Current প্রবাহিত হলে Element অতিরিক্ত গরম হয়ে Melt করতে পারে এবং Electrical Path বিচ্ছিন্ন হয়।

### ১১.৩ Fuse-এর প্রকারভেদ

- Fast-Acting Fuse
- Slow-Blow Fuse
- Glass Fuse
- Ceramic Fuse
- SMD Fuse
- Resettable PTC Fuse

### ১১.৪ Fuse-এর গুরুত্বপূর্ণ Specification

- Current Rating
- Voltage Rating
- Breaking Capacity
- Response Time
- Package Size

### ১১.৫ Motherboard-এ Fuse-এর ব্যবহার

- DC Input Protection
- Battery Protection
- USB Power Protection
- Display Backlight Circuit
- Peripheral Power Line

### ১১.৬ Fuse নষ্ট হলে কী সমস্যা হয়?

Fuse Open হয়ে গেলে তার পরবর্তী Circuit-এ Power পৌঁছাবে না।

**উদাহরণ:** Laptop-এর DC Input Fuse Open হলে Adapter Voltage Fuse-এর Input Side-এ পাওয়া যেতে পারে, কিন্তু Output Side-এ পাওয়া যাবে না।

### ১১.৭ Fuse কীভাবে পরীক্ষা করবেন?

1. Power Disconnect করুন।
2. Multimeter Continuity Mode-এ রাখুন।
3. Fuse-এর দুই Terminal-এ Probe ধরুন।
4. Continuity ও Resistance Reading দেখুন।

সাধারণ Fuse ভালো থাকলে Low Resistance পাওয়া যায়।

### ১১.৮ Fuse Replace করার নিয়ম

Fuse Replace করার সময় অবশ্যই:

- একই বা অনুমোদিত Current Rating।
- সঠিক Voltage Rating।
- সঠিক Fuse Type।
- উপযুক্ত Breaking Capacity।
- সঠিক Package।

ব্যবহার করতে হবে।

> **সতর্কতা:** কখনো Fuse-এর জায়গায় Wire বা Solder Bridge দিয়ে স্থায়ীভাবে Bypass করবেন না। Fuse Open হওয়ার মূল কারণ খুঁজে বের করতে হবে।

## 12. Thermistor

![NTC Thermistor (Negative Temperature Coefficient Resistor)](/images/volume-01/part-05/thermistor-ntc.jpg)

### ১২.১ Thermistor কী?

Thermistor হলো এমন একটি Temperature-Sensitive Resistor, যার Resistance তাপমাত্রা পরিবর্তনের সঙ্গে পরিবর্তিত হয়। Thermistor শব্দটি এসেছে: **Thermal + Resistor**।

### ১২.২ Thermistor-এর প্রকারভেদ

![NTC ও PTC Thermistor-এর Resistance বনাম Temperature Characteristic Curve](/images/volume-01/part-05/thermistor-ntc-ptc-curve.svg)

প্রধানত দুই ধরনের:

**NTC Thermistor:**

NTC-এর পূর্ণরূপ **Negative Temperature Coefficient**। Temperature বাড়লে Resistance কমে যায়।

**PTC Thermistor:**

PTC-এর পূর্ণরূপ **Positive Temperature Coefficient**। Temperature বাড়লে Resistance বাড়ে।

### ১২.৩ NTC কীভাবে কাজ করে?

NTC Thermistor-এর Temperature বাড়লে এর Resistance কমে যায়। এটি Temperature Sensing এবং Inrush Current Limiting-এ ব্যবহার করা হয়।

### ১২.৪ PTC কীভাবে কাজ করে?

PTC Thermistor-এর Temperature বাড়লে Resistance বেড়ে যায়। এটি নির্দিষ্ট Protection ও Temperature Sensing Circuit-এ ব্যবহার করা যায়।

### ১২.৫ Motherboard-এ ব্যবহার

- Temperature Monitoring
- Battery Temperature Sensing
- Charger Circuit
- Thermal Protection
- Inrush Current Limiting (নির্দিষ্ট NTC Design)

### ১২.৬ Thermistor নষ্ট হলে কী সমস্যা হয়?

- ভুল Temperature Reading।
- Charging বন্ধ হয়ে যাওয়া।
- Thermal Protection ভুলভাবে সক্রিয় হওয়া।
- Battery Temperature Error।
- Device অতিরিক্ত গরম হওয়া বা ভুলভাবে Shutdown হওয়া।

### ১২.৭ পরীক্ষা করার পদ্ধতি

1. Thermistor-এর Resistance মাপুন।
2. Datasheet অনুযায়ী Reference Temperature-এর Value মিলিয়ে দেখুন।
3. নিয়ন্ত্রিতভাবে তাপমাত্রা পরিবর্তন করুন।
4. Resistance পরিবর্তন পর্যবেক্ষণ করুন।

NTC হলে Temperature বাড়ার সঙ্গে Resistance কমবে। PTC হলে Temperature বাড়ার সঙ্গে Resistance বাড়বে।

> **সতর্কতা:** Thermistor পরীক্ষা করার সময় সরাসরি আগুন বা অতিরিক্ত Heat ব্যবহার করবেন না।

## 13. Current Sense Resistor

![SMD Current Sense / Shunt Resistors (Low-Resistance Metal Element)](/images/volume-01/part-05/current-sense-shunt.jpg)

### ১৩.১ Current Sense Resistor কী?

Current Sense Resistor হলো খুব কম Resistance-এর একটি বিশেষ Resistor, যা Circuit-এর মধ্য দিয়ে প্রবাহিত Current পরিমাপ বা Monitor করতে ব্যবহার করা হয়। একে **Shunt Resistor**-ও বলা হয়।

### ১৩.২ কীভাবে কাজ করে?

Current Sense Resistor-এর মধ্য দিয়ে Current প্রবাহিত হলে এর দুই প্রান্তে একটি ছোট Voltage Drop তৈরি হয়।

Ohm's Law:

```text
V = I × R
```

এখান থেকে:

```text
I = V / R
```

অর্থাৎ Resistor-এর Resistance এবং Voltage Drop জানা থাকলে Current হিসাব করা যায়।

### ১৩.৩ Practical Example

![Current Sense Shunt Resistor (R010) Voltage Drop ও Current পরিমাপ ডায়াগ্রাম](/images/volume-01/part-05/current-sense-shunt.svg)

ধরা যাক:

- Resistance = `0.01Ω`
- Voltage Drop = `0.02V`

তাহলে:

```text
I = 0.02 / 0.01
I = 2A
```

অর্থাৎ Circuit-এর মধ্য দিয়ে `2A` Current প্রবাহিত হচ্ছে।

### ১৩.৪ Identification

Current Sense Resistor সাধারণত:

- বড় SMD Package।
- Low Resistance Value।
- Metal Element।
- কখনো `R001`, `R005`, `R010` ধরনের Marking।

উদাহরণ:

- `R001` = `0.001Ω`
- `R005` = `0.005Ω`
- `R010` = `0.010Ω`

তবে Manufacturer-এর Marking Convention যাচাই করতে হবে।

### ১৩.৫ Motherboard-এ ব্যবহার

- Battery Charging Current Measurement
- Adapter Current Monitoring
- CPU/GPU Power Monitoring
- Overcurrent Protection
- Power Management Circuit

### ১৩.৬ নষ্ট হলে কী সমস্যা হয়?

- ভুল Current Reading।
- Charging সমস্যা।
- Power Management Error।
- Overcurrent Protection ভুলভাবে কাজ করা।
- Open হলে Power Path বিচ্ছিন্ন হওয়া।

### ১৩.৭ পরীক্ষা করার পদ্ধতি

- Visual Inspection।
- Continuity Test।
- Four-Wire/Kelvin Measurement।
- Voltage Drop Measurement।

> **বিশেষ বিষয়:** Current Sense Resistor-এর Resistance খুব কম হওয়ায় সাধারণ Multimeter দিয়ে সঠিকভাবে মাপা কঠিন হতে পারে। Precision Measurement-এর জন্য Kelvin বা Four-Wire Method ব্যবহার করা হয়।

## Section B: Active Components

**Active Component কী?**

Active Component হলো এমন Electronic Component, যা Circuit-এর মধ্যে Signal Control, Switching, Amplification, Regulation বা Logic Operation-এর কাজ করতে পারে। অনেক Active Component Semiconductor Material দিয়ে তৈরি।

উদাহরণ:

- Diode
- Transistor
- MOSFET
- Voltage Regulator
- IC
- Controller

এখন প্রতিটি Component আলোচনা করা যাক।

## 14. Diode

![1N4007 Silicon PN Junction Diode (DO-41 Package ও Cathode Band)](/images/volume-01/part-05/diode-pn-1n4007.jpg)

### ১৪.১ Diode কী?

Diode হলো একটি Semiconductor Component, যা নির্দিষ্ট শর্তে Current-কে প্রধানত একদিকে প্রবাহিত হতে দেয় এবং বিপরীত দিকে বাধা দেয়।

Diode-এর দুটি Terminal:

- **Anode**
- **Cathode**

### ১৪.২ Diode কীভাবে কাজ করে?

সাধারণ PN Junction Diode-এর মধ্যে P-Type ও N-Type Semiconductor যুক্ত থাকে।

- **Forward Bias:** Anode-কে Cathode-এর তুলনায় বেশি Positive Voltage দিলে নির্দিষ্ট শর্তে Diode Conduct করতে শুরু করে।
- **Reverse Bias:** Cathode-কে Anode-এর তুলনায় বেশি Positive রাখলে সাধারণত Diode Current প্রবাহে বাধা দেয়।

### ১৪.৩ Diode-এর Symbol

![বিভিন্ন Semiconductor Diode-এর Symbol ও কাজ - PN, Zener, Schottky, TVS ও LED](/images/volume-01/part-05/diode-types-symbols.svg)

Diode-এর Symbol Circuit Diagram-এ Anode ও Cathode নির্দেশ করে। Cathode Side সাধারণত Symbol-এর Bar দিয়ে চিহ্নিত করা হয়।

### ১৪.৪ Diode-এর প্রকারভেদ

- PN Junction Diode
- Zener Diode
- Schottky Diode
- TVS Diode
- LED
- Fast Recovery Diode
- Switching Diode

### ১৪.৫ Motherboard-এ Diode-এর ব্যবহার

- Reverse Polarity Protection
- Voltage Clamping
- Signal Rectification
- ESD Protection
- Switching Circuit
- Power Protection

### ১৪.৬ Diode নষ্ট হলে

- Short Circuit
- Open Circuit
- Reverse Leakage
- Forward Voltage পরিবর্তন

### ১৪.৭ Diode কীভাবে পরীক্ষা করবেন?

1. Power Disconnect করুন।
2. Multimeter Diode Mode-এ রাখুন।
3. Red Probe Anode-এ ধরুন।
4. Black Probe Cathode-এ ধরুন।
5. Forward Voltage Reading দেখুন।
6. Probe উল্টো করে Reverse Reading দেখুন।

সাধারণ Silicon Diode-এর Forward Voltage অনেক ক্ষেত্রে `0.5V-0.7V` হতে পারে। তবে Diode Type ও Measurement Condition অনুযায়ী Reading ভিন্ন হয়।

## 15. Zener Diode

![1N829 Glass Package Zener Diode (6.2V, 500mW)](/images/volume-01/part-05/zener-diode-glass.jpg)

### ১৫.১ Zener Diode কী?

Zener Diode হলো একটি বিশেষ Semiconductor Diode, যা নির্দিষ্ট Reverse Voltage-এর কাছাকাছি Breakdown Region-এ কাজ করার জন্য তৈরি করা হয়। এটি Voltage Regulation বা Voltage Reference Circuit-এ ব্যবহার করা হয়।

### ১৫.২ কীভাবে কাজ করে?

Zener Diode Reverse Bias অবস্থায় নির্দিষ্ট Breakdown Voltage-এ পৌঁছালে উল্লেখযোগ্য Reverse Current প্রবাহিত হতে পারে। উপযুক্ত Current Limiting Circuit থাকলে এর দুই প্রান্তে Voltage প্রায় নির্দিষ্ট মানে রাখা যায়।

### ১৫.৩ Zener Voltage কী?

Zener Diode-এর নির্দিষ্ট Breakdown Voltage-কে **Zener Voltage** বলা হয়।

উদাহরণ:

- `3.3V`
- `5.1V`
- `12V`

### ১৫.৪ Motherboard-এ ব্যবহার

- Voltage Reference
- Voltage Protection
- Signal Clamping
- Input Protection
- Control Circuit

### ১৫.৫ নষ্ট হলে

- Short Circuit
- Open Circuit
- ভুল Clamping Voltage
- Leakage Current বেড়ে যাওয়া

### ১৫.৬ পরীক্ষা

Multimeter Diode Mode দিয়ে প্রাথমিক Junction Behaviour পরীক্ষা করা যায়। তবে Zener Voltage নিশ্চিতভাবে পরীক্ষা করতে উপযুক্ত Current Limiting Resistor ও Controlled DC Supply প্রয়োজন।

## 16. Schottky Diode

![Schottky Power Diode (1N5822)-এর অভ্যন্তরীণ Cross-Section গঠন](/images/volume-01/part-05/schottky-diode.jpg)

### ১৬.১ Schottky Diode কী?

Schottky Diode হলো একটি Semiconductor Diode, যা Metal-Semiconductor Junction ব্যবহার করে তৈরি করা হয়। এটি সাধারণ PN Junction Diode-এর তুলনায় অনেক ক্ষেত্রে কম Forward Voltage Drop এবং দ্রুত Switching বৈশিষ্ট্য প্রদান করে।

### ১৬.২ কীভাবে কাজ করে?

Schottky Diode-এর মধ্যে Metal ও Semiconductor-এর Junction তৈরি হয়। Forward Bias অবস্থায় এটি Conduct করে। Reverse Bias অবস্থায় Current প্রবাহ সীমিত করে, তবে কিছু ক্ষেত্রে Reverse Leakage তুলনামূলক বেশি হতে পারে।

### ১৬.৩ বৈশিষ্ট্য

- Low Forward Voltage Drop।
- Fast Switching।
- High-Frequency Circuit-এ উপযোগী।
- Reverse Leakage গুরুত্বপূর্ণ।
- Voltage Rating বিবেচনা করা প্রয়োজন।

### ১৬.৪ Motherboard-এ ব্যবহার

- DC-DC Converter
- Power Rectification
- Reverse Current Blocking
- Switching Power Supply

### ১৬.৫ নষ্ট হলে

- Short Circuit
- Open Circuit
- Reverse Leakage
- Power Rail সমস্যা

### ১৬.৬ পরীক্ষা

Multimeter Diode Mode দিয়ে Forward ও Reverse Reading পরীক্ষা করুন। সাধারণ Silicon Diode-এর তুলনায় Schottky Diode-এর Forward Voltage অনেক ক্ষেত্রে কম হয়। তবে সঠিক ফলাফলের জন্য Datasheet দেখতে হবে।

## 17. TVS Diode

![1.5KE Series Transient Voltage Suppressor (TVS) Diodes](/images/volume-01/part-05/tvs-diode.jpg)

### ১৭.১ TVS Diode কী?

TVS-এর পূর্ণরূপ **Transient Voltage Suppressor**। TVS Diode হলো একটি Protection Component, যা Voltage Spike বা Transient Overvoltage থেকে Circuit-কে সুরক্ষা দিতে ব্যবহার করা হয়।

### ১৭.২ কীভাবে কাজ করে?

Normal Voltage অবস্থায় TVS Diode সাধারণত High Impedance অবস্থায় থাকে। Voltage নির্দিষ্ট Breakdown বা Clamping Region-এ পৌঁছালে এটি Conduct করে এবং Transient Energy-কে নিরাপদ পথে সরিয়ে দিতে সাহায্য করে।

### ১৭.৩ TVS Diode-এর প্রকারভেদ

- **Unidirectional TVS:** নির্দিষ্ট Polarity-এর DC Protection Circuit-এ ব্যবহার করা হয়।
- **Bidirectional TVS:** দুই দিকের Voltage Transient Protection-এর জন্য ব্যবহৃত হয়।

### ১৭.৪ Motherboard-এ ব্যবহার

- USB Port Protection
- HDMI Protection
- Display Port Protection
- Ethernet Interface Protection
- External Connector Protection

### ১৭.৫ নষ্ট হলে

- Short Circuit
- Leakage
- Protection Capability হারানো
- Signal Line আটকে যাওয়া

### ১৭.৬ পরীক্ষা

- Resistance Measurement
- Diode Mode
- Leakage Test
- প্রয়োজনে Component খুলে আলাদাভাবে পরীক্ষা

> **গুরুত্বপূর্ণ:** TVS Diode-এর কাজ Protection। এটি সাধারণ Diode-এর মতো শুধু Forward/Reverse Reading দিয়ে পুরোপুরি যাচাই করা যায় না।

## 18. LED

![PCB-তে ব্যবহৃত SMD Light Emitting Diodes (LEDs)](/images/volume-01/part-05/led-smd-pcb.jpg)

### ১৮.১ LED কী?

LED-এর পূর্ণরূপ **Light Emitting Diode**। এটি একটি Semiconductor Diode, যা Forward Bias অবস্থায় উপযুক্ত Current প্রবাহিত হলে আলো নির্গত করে।

### ১৮.২ কীভাবে কাজ করে?

LED-এর ভিতরে Electron ও Hole Recombination-এর সময় Energy Photon বা Light হিসেবে নির্গত হতে পারে। এই প্রক্রিয়াকে **Electroluminescence** বলা হয়।

### ১৮.৩ LED-এর Terminal

- Anode (`+`)
- Cathode (`-`)

### ১৮.৪ LED-এর প্রকারভেদ

- Red LED
- Green LED
- Blue LED
- White LED
- RGB LED
- Infrared LED
- SMD LED

### ১৮.৫ Motherboard-এ ব্যবহার

- Power Indicator
- Charging Indicator
- Status Indicator
- Keyboard Backlight
- Display Backlight Circuit-এর LED Driver ও LED Array

### ১৮.৬ LED নষ্ট হলে

- আলো না জ্বলা।
- LED Open Circuit।
- LED Short Circuit।
- অতিরিক্ত Current-এর কারণে LED Damage।

### ১৮.৭ পরীক্ষা

1. Multimeter Diode Mode-এ রাখুন।
2. LED-এর Anode ও Cathode শনাক্ত করুন।
3. Forward Bias অনুযায়ী Probe ধরুন।
4. কিছু LED-তে দুর্বল আলো দেখা যেতে পারে।
5. Reading পর্যবেক্ষণ করুন।

সব LED Multimeter-এর Diode Mode-এ জ্বলে না। বিশেষ করে White বা High-Voltage LED-এর জন্য উপযুক্ত LED Tester প্রয়োজন হতে পারে।

## 19. NPN Transistor

![NPN Silicon Bipolar Junction Transistor (BC546B)](/images/volume-01/part-05/npn-transistor.jpg)

### ১৯.১ NPN Transistor কী?

NPN Transistor হলো একটি **Bipolar Junction Transistor (BJT)**, যা Switching ও Amplification-এর কাজে ব্যবহার করা হয়। এটি তিনটি Semiconductor Layer দিয়ে তৈরি:

- N-Type
- P-Type
- N-Type

### ১৯.২ NPN Transistor-এর Terminal

- Collector (`C`)
- Base (`B`)
- Emitter (`E`)

### ১৯.৩ কীভাবে কাজ করে?

NPN Transistor-এ Base-Emitter Junction যথাযথভাবে Forward Bias হলে Collector থেকে Emitter-এর দিকে বড় Current প্রবাহ নিয়ন্ত্রণ করা যায়। অল্প Base Current দিয়ে তুলনামূলক বেশি Collector Current নিয়ন্ত্রণ করা সম্ভব।

### ১৯.৪ NPN Transistor-এর কাজ

- Switching
- Signal Amplification
- Driver Circuit
- Control Circuit

### ১৯.৫ Motherboard-এ ব্যবহার

- Power Enable Control
- Signal Switching
- LED Driver
- Small Load Control
- Logic Interface

### ১৯.৬ NPN Transistor নষ্ট হলে

- Collector-Emitter Short
- Base-Emitter Short
- Open Junction
- Leakage
- Switching কাজ না করা

### ১৯.৭ পরীক্ষা

Multimeter Diode Mode ব্যবহার করে:

- Base-Emitter Junction
- Base-Collector Junction

পরীক্ষা করা যায়।

সাধারণ NPN Transistor-এ Red Probe Base-এ রেখে Black Probe Emitter ও Collector-এ ধরলে Forward Junction Reading পাওয়া যেতে পারে। তবে Pin Configuration Datasheet অনুযায়ী নিশ্চিত করতে হবে।

## 20. PNP Transistor

![Dual PNP Bipolar Junction Transistor (2SA798)](/images/volume-01/part-05/pnp-transistor.jpg)

### ২০.১ PNP Transistor কী?

PNP Transistor হলো একটি Bipolar Junction Transistor, যা Switching ও Amplification-এর কাজে ব্যবহার হয়। এটি P-Type, N-Type এবং P-Type Semiconductor Layer দিয়ে তৈরি।

### ২০.২ Terminal

- Emitter (`E`)
- Base (`B`)
- Collector (`C`)

### ২০.৩ কীভাবে কাজ করে?

PNP Transistor চালু হওয়ার জন্য Base Voltage সাধারণত Emitter Voltage-এর তুলনায় যথেষ্ট কম হতে হয়। এক্ষেত্রে Conventional Current Emitter থেকে Collector-এর দিকে প্রবাহিত হয়।

### ২০.৪ NPN ও PNP-এর পার্থক্য

![NPN ও PNP Transistor-এর Symbol, C/B/E Terminal, Arrow ও Current Direction তুলনা](/images/volume-01/part-05/bjt-npn-vs-pnp.svg)

| বিষয় | NPN | PNP |
|---|---|---|
| Layer | N-P-N | P-N-P |
| প্রধান Carrier | Electron | Hole |
| Base Bias | Emitter-এর তুলনায় Positive | Emitter-এর তুলনায় Negative |
| Conventional Current | Collector থেকে Emitter | Emitter থেকে Collector |

### ২০.৫ Motherboard-এ ব্যবহার

- High-Side Switching-এর কিছু ছোট Circuit
- Signal Control
- Driver Circuit
- Logic Interface

### ২০.৬ নষ্ট হলে

- Short Circuit
- Open Junction
- Leakage
- Switching Failure

### ২০.৭ পরীক্ষা

Multimeter Diode Mode দিয়ে Base-Emitter এবং Base-Collector Junction পরীক্ষা করতে হয়।

সাধারণ PNP Transistor-এ Black Probe Base-এ রেখে Red Probe Emitter বা Collector-এ ধরলে Forward Junction Reading পাওয়া যেতে পারে।

## 21. N-Channel MOSFET

![On Semiconductor 4858NAG Single N-Channel Power MOSFET (DPAK / TO-252)](/images/volume-01/part-05/n-channel-mosfet.jpg)

### ২১.১ MOSFET কী?

MOSFET-এর পূর্ণরূপ **Metal Oxide Semiconductor Field Effect Transistor**। এটি একটি Voltage-Controlled Semiconductor Switching Component।

N-Channel MOSFET-এ প্রধান Current Conduction Channel হলো N-Type Semiconductor।

### ২১.২ MOSFET-এর Terminal

সাধারণ MOSFET-এর তিনটি প্রধান Terminal:

- Gate (`G`)
- Drain (`D`)
- Source (`S`)

অনেক Power MOSFET-এ Body বা Substrate-এর সঙ্গে যুক্ত Body Diode থাকে। কিছু Package-এ আলাদা Terminal Configuration থাকতে পারে।

### ২১.৩ কীভাবে কাজ করে?

Gate ও Source-এর মধ্যে Voltage প্রয়োগ করলে Electric Field তৈরি হয়। এই Electric Field Channel তৈরি বা নিয়ন্ত্রণ করে এবং Drain ও Source-এর মধ্যে Current প্রবাহ নিয়ন্ত্রণ করে।

N-Channel Enhancement MOSFET সাধারণত পর্যাপ্ত Positive Gate-to-Source Voltage পেলে Conduct করতে শুরু করে।

```text
V_GS = V_G - V_S
```

### ২১.৪ N-Channel MOSFET-এর ব্যবহার

- Power Switching
- DC-DC Converter
- Battery Protection
- CPU VRM
- GPU VRM
- Motor Control

### ২১.৫ Motherboard-এ MOSFET-এর গুরুত্ব

Laptop Motherboard-এর Power Circuit-এ MOSFET অত্যন্ত গুরুত্বপূর্ণ। এটি Input Voltage Switching, Power Regulation এবং High-Current Power Delivery-তে ব্যবহার হয়।

### ২১.৬ MOSFET নষ্ট হলে

- Drain-Source Short
- Gate-Source Short
- Gate-Drain Short
- Leakage
- Switching Failure
- Motherboard Power না হওয়া

### ২১.৭ MOSFET কীভাবে পরীক্ষা করবেন?

1. Power Disconnect করুন।
2. MOSFET-এর Pinout শনাক্ত করুন।
3. Multimeter Diode Mode ব্যবহার করুন।
4. Body Diode পরীক্ষা করুন।
5. Gate-Source ও Gate-Drain-এর মধ্যে অস্বাভাবিক Short আছে কি না দেখুন।
6. প্রয়োজন হলে Component বিচ্ছিন্ন করে পরীক্ষা করুন।

> **গুরুত্বপূর্ণ:** MOSFET-এর Gate খুব সংবেদনশীল হতে পারে। ESD Protection ব্যবহার করুন। শুধু Diode Test দিয়ে সব MOSFET-এর Switching Performance নিশ্চিত করা যায় না।

## 22. P-Channel MOSFET

![Laptop Motherboard-এ (ThinkPad E335) Alpha & Omega 4407A 30V P-Channel MOSFET (SOIC-8)](/images/volume-01/part-05/p-channel-mosfet.jpg)

### ২২.১ P-Channel MOSFET কী?

P-Channel MOSFET হলো এমন একটি MOSFET, যেখানে প্রধান Conduction Channel হলো P-Type Semiconductor। এটি সাধারণত High-Side Switching ও Power Control Circuit-এ ব্যবহার করা হয়।

### ২২.২ কীভাবে কাজ করে?

P-Channel Enhancement MOSFET চালু হওয়ার জন্য Gate Voltage সাধারণত Source Voltage-এর তুলনায় যথেষ্ট কম হতে হয়।

অর্থাৎ:

```text
V_GS < 0
```

তবে প্রয়োজনীয় Threshold এবং পূর্ণ Conducting অবস্থার জন্য Datasheet-এর Gate Drive Specification অনুসরণ করতে হবে।

### ২২.৩ Terminal

- Gate (`G`)
- Drain (`D`)
- Source (`S`)

### ২২.৪ N-Channel ও P-Channel-এর পার্থক্য

![N-Channel ও P-Channel Enhancement MOSFET Symbol, G/D/S ও Internal Body Diode](/images/volume-01/part-05/mosfet-n-vs-p-channel.svg)

| বিষয় | N-Channel | P-Channel |
|---|---|---|
| Channel | N-Type | P-Type |
| Turn-on Condition | Positive `V_GS` | Negative `V_GS` |
| সাধারণ ব্যবহার | High-Side ও Low-Side | অনেক High-Side Circuit |
| Electron/Hole | Electron প্রধান | Hole প্রধান |

### ২২.৫ Motherboard-এ ব্যবহার

- Adapter Input Switching
- Battery Power Path
- High-Side Protection
- Power Management Circuit

### ২২.৬ নষ্ট হলে

- Power Path বিচ্ছিন্ন।
- Drain-Source Short।
- Reverse Current সমস্যা।
- Input Power সমস্যা।

### ২২.৭ পরীক্ষা

Multimeter Diode Mode দিয়ে Body Diode ও Terminal-এর মধ্যে Short পরীক্ষা করা যায়। MOSFET-এর সঠিক Pinout ও Polarity Datasheet থেকে নিশ্চিত করতে হবে।

## 23. Voltage Regulator

![AMS1117 Linear / LDO Voltage Regulator IC (SOT-223 Package)](/images/volume-01/part-05/voltage-regulator-ic.jpg)

### ২৩.১ Voltage Regulator কী?

Voltage Regulator হলো একটি Electronic Circuit বা IC, যা Input Voltage থেকে নির্দিষ্ট বা নিয়ন্ত্রিত Output Voltage তৈরি করে। এর প্রধান কাজ হলো Load পরিবর্তন হলেও Output Voltage প্রয়োজনীয় সীমার মধ্যে রাখা।

### ২৩.২ Voltage Regulator-এর প্রকারভেদ

**Linear Regulator:**

- LDO
- Standard Linear Regulator

**Switching Regulator:**

- Buck Converter
- Boost Converter
- Buck-Boost Converter

### ২৩.৩ Linear Regulator কীভাবে কাজ করে?

Linear Regulator Input ও Output-এর মধ্যে একটি Pass Element নিয়ন্ত্রণ করে Output Voltage স্থিতিশীল রাখে। এটি সাধারণত Input Voltage থেকে কম Output Voltage তৈরি করে।

### ২৩.৪ Switching Regulator কীভাবে কাজ করে?

Switching Regulator দ্রুত MOSFET Switching করে Inductor ও Capacitor-এর মাধ্যমে Output Voltage নিয়ন্ত্রণ করে। এটি অনেক ক্ষেত্রে Linear Regulator-এর তুলনায় বেশি Efficient।

### ২৩.৫ Motherboard-এ ব্যবহার

- `3.3V` Rail
- `5V` Rail
- `1.8V` Rail
- Memory Power
- Controller Power
- CPU/GPU Power

### ২৩.৬ Voltage Regulator নষ্ট হলে

- Output Voltage না আসা।
- Output Voltage কম বা বেশি হওয়া।
- Power Rail Short।
- Regulator Overheating।
- System Boot Failure।

### ২৩.৭ পরীক্ষা

- Input Voltage পরীক্ষা।
- Ground Connection পরীক্ষা।
- Enable Pin পরীক্ষা।
- Output Voltage পরীক্ষা।
- Feedback ও Power Good Signal পরীক্ষা।
- Output Rail-এর Resistance পরীক্ষা।

একটি Regulator-এর Output না থাকলেই Regulator IC নষ্ট - এমন সিদ্ধান্ত নেওয়া যাবে না। Input, Enable, Short এবং Controller Condition যাচাই করতে হবে।

## 24. Optocoupler

![Circuit Board-এ Sharp PC817 4-Pin Optocoupler IC](/images/volume-01/part-05/optocoupler-pc817.jpg)

### ২৪.১ Optocoupler কী?

Optocoupler হলো একটি Electronic Component, যা Light ব্যবহার করে একটি Circuit থেকে অন্য Circuit-এ Signal Transfer করে এবং তাদের মধ্যে Electrical Isolation বজায় রাখতে সাহায্য করে।

### ২৪.২ কীভাবে কাজ করে?

![Optocoupler (PC817)-এর অভ্যন্তরীণ IR LED, Optical Barrier ও Phototransistor ডায়াগ্রাম](/images/volume-01/part-05/optocoupler-internal-diagram.svg)

একটি সাধারণ Optocoupler-এর ভিতরে থাকে:

- LED
- Photosensitive Receiver

Input Side-এ LED জ্বলে। এই আলো Receiver Side-এ পৌঁছে Output Device সক্রিয় করে।

### ২৪.৩ Optocoupler-এর প্রকারভেদ

- Phototransistor Optocoupler
- Photodarlington Optocoupler
- Photo-SCR
- Photo-Triac
- High-Speed Optocoupler

### ২৪.৪ Motherboard ও Adapter-এ ব্যবহার

- Feedback Isolation
- Power Supply Feedback
- Signal Isolation
- Control Circuit
- Communication Isolation

বিশেষ করে Switching Power Supply-তে Primary ও Secondary Side-এর মধ্যে Feedback পাঠাতে Optocoupler ব্যবহার করা হয়।

### ২৪.৫ নষ্ট হলে কী সমস্যা হয়?

- Feedback Signal কাজ না করা।
- Output Voltage অস্থিতিশীল হওয়া।
- Power Supply Start না হওয়া।
- ভুল Voltage Regulation।

### ২৪.৬ পরীক্ষা

- Input LED Diode Test।
- Output Side Response Test।
- Datasheet অনুযায়ী CTR পরীক্ষা।
- প্রয়োজনে Component বিচ্ছিন্ন করে পরীক্ষা।

**CTR**-এর পূর্ণরূপ **Current Transfer Ratio**। এটি Input LED Current-এর তুলনায় Output Current-এর সম্পর্ক নির্দেশ করে।

## 25. Operational Amplifier

![LM358M Dual Operational Amplifier IC (SOIC-8 SMD Package)](/images/volume-01/part-05/opamp-lm358.jpg)

### ২৫.১ Operational Amplifier কী?

Operational Amplifier বা **Op-Amp** হলো একটি High-Gain Differential Voltage Amplifier। এটি দুটি Input-এর Voltage Difference Amplify করতে পারে।

### ২৫.২ Op-Amp-এর প্রধান Terminal

- Non-Inverting Input (`+`)
- Inverting Input (`-`)
- Output
- Positive Supply
- Negative Supply বা Ground

### ২৫.৩ কীভাবে কাজ করে?

Op-Amp তার দুই Input-এর Voltage Difference অনুযায়ী Output তৈরি করে।

সাধারণভাবে:

```text
V_out = A × (V_+ - V_-)
```

এখানে:

- `A` = Open-loop Gain
- `V_+` = Non-Inverting Input
- `V_-` = Inverting Input

বাস্তব Circuit-এ Feedback ব্যবহার করে নির্দিষ্ট Gain ও Function তৈরি করা হয়।

### ২৫.৪ Op-Amp-এর ব্যবহার

- Amplification
- Filtering
- Buffer
- Signal Conditioning
- Voltage Measurement
- Sensor Interface

### ২৫.৫ Motherboard-এ ব্যবহার

- Analog Signal Processing
- Current Monitoring
- Battery Monitoring
- Sensor Circuit
- Feedback Circuit

### ২৫.৬ নষ্ট হলে

- Output Saturation
- ভুল Output Voltage
- Signal Distortion
- Excessive Current Consumption
- Circuit Function Failure

### ২৫.৭ পরীক্ষা

- Supply Voltage পরীক্ষা।
- Input Voltage পরীক্ষা।
- Output Voltage পরীক্ষা।
- Feedback Network পরীক্ষা।
- Datasheet অনুযায়ী Pin Configuration যাচাই।

শুধু Multimeter দিয়ে সব Op-Amp-এর কার্যকারিতা নিশ্চিত করা যায় না। প্রয়োজনে Oscilloscope ব্যবহার করতে হয়।

## 26. Comparator

![LM339N Quad Voltage Differential Comparator IC](/images/volume-01/part-05/comparator-lm339.jpg)

### ২৬.১ Comparator কী?

Comparator হলো একটি Electronic Circuit বা IC, যা দুটি Input Voltage তুলনা করে Output State পরিবর্তন করে।

### ২৬.২ Comparator-এর Input

- Non-Inverting Input (`+`)
- Inverting Input (`-`)

### ২৬.৩ কীভাবে কাজ করে?

যদি Non-Inverting Input-এর Voltage Inverting Input-এর Voltage-এর চেয়ে বেশি হয়, তাহলে Comparator-এর Output নির্দিষ্ট High বা Active State-এ যেতে পারে। তবে Output-এর প্রকৃতি IC Design অনুযায়ী নির্ভর করে।

কিছু Comparator Open-Collector বা Open-Drain Output ব্যবহার করে। এগুলোর জন্য Pull-up Resistor প্রয়োজন হতে পারে।

### ২৬.৪ Comparator ও Op-Amp-এর পার্থক্য

![Operational Amplifier (Op-Amp) ও Voltage Comparator-এর Symbol ও Output তুলনা](/images/volume-01/part-05/opamp-vs-comparator.svg)

| বিষয় | Comparator | Op-Amp |
|---|---|---|
| প্রধান কাজ | Voltage Compare | Voltage Amplification |
| Output | সাধারণত Switching | Analog Output |
| Switching Speed | তুলনামূলক দ্রুত হতে পারে | Design অনুযায়ী |
| Feedback | Threshold/Hysteresis | Gain Control |
| ব্যবহার | Detection | Amplification |

### ২৬.৫ Motherboard-এ ব্যবহার

- Voltage Detection
- Battery Protection
- Power Good Detection
- Overvoltage Protection
- Undervoltage Protection
- Signal Threshold Detection

### ২৬.৬ নষ্ট হলে

- ভুল Voltage Detection।
- Power Sequence আটকে যাওয়া।
- Protection Circuit ভুলভাবে Trigger হওয়া।
- Output Signal পরিবর্তন না হওয়া।

### ২৬.৭ পরীক্ষা

- Supply Voltage পরীক্ষা।
- Reference Voltage পরীক্ষা।
- Input Voltage তুলনা।
- Output State পরীক্ষা।
- প্রয়োজন হলে Oscilloscope ব্যবহার।

## 27. PWM Controller

![TL494 Switched-Mode Power Supply PWM Controller IC](/images/volume-01/part-05/pwm-controller-tl494.jpg)

### ২৭.১ PWM Controller কী?

PWM-এর পূর্ণরূপ **Pulse Width Modulation**। PWM Controller হলো এমন একটি Electronic Controller, যা Pulse-এর Width বা Duty Cycle নিয়ন্ত্রণ করে Power Regulation বা Signal Control-এর কাজ করে।

### ২৭.২ PWM কীভাবে কাজ করে?

![PWM Signal-এর 25%, 50% ও 75% Duty Cycle Waveform ও T_ON / Period ডায়াগ্রাম](/images/volume-01/part-05/pwm-duty-cycle-waveform.svg)

PWM Signal-এ সাধারণত একটি নির্দিষ্ট Frequency-তে High ও Low State থাকে। Duty Cycle হলো একটি Period-এর কত অংশ Signal High থাকে তার অনুপাত।

```text
Duty Cycle = (T_ON / T) × 100%
```

এখানে:

- `T_ON` = High বা On Time
- `T` = Total Period

### ২৭.৩ PWM Controller-এর কাজ

- MOSFET Switching Control
- Output Voltage Regulation
- Power Conversion
- Fan Speed Control
- Motor Control
- LED Brightness Control

### ২৭.৪ Motherboard-এ ব্যবহার

- CPU VRM
- GPU VRM
- Memory Power Circuit
- DC-DC Converter
- Fan Control Circuit

### ২৭.৫ নষ্ট হলে

- Switching Signal না আসা।
- Voltage Rail তৈরি না হওয়া।
- MOSFET Switching Failure।
- Power Sequence সমস্যা।
- Output Voltage অস্থিতিশীল হওয়া।

### ২৭.৬ পরীক্ষা

- Controller-এর Input Supply পরীক্ষা।
- Enable Signal পরীক্ষা।
- Feedback Pin পরীক্ষা।
- PWM Output পরীক্ষা।
- MOSFET Gate Signal পরীক্ষা।
- Output Rail পরীক্ষা।

Oscilloscope দিয়ে PWM Waveform পরীক্ষা করা বেশি কার্যকর।

## 28. Power Management IC (PMIC)

![Maxim Integrated MAX77686 Power Management IC (PMIC)](/images/volume-01/part-05/pmic-max77686.jpg)

### ২৮.১ PMIC কী?

PMIC-এর পূর্ণরূপ **Power Management Integrated Circuit**। এটি এমন একটি Integrated Circuit, যা Electronic Device-এর বিভিন্ন Power Function নিয়ন্ত্রণ করে।

### ২৮.২ PMIC-এর কাজ

- Voltage Regulation
- Power Distribution
- Power Sequencing
- Battery Management
- Power Monitoring
- Protection
- System Power Control

### ২৮.৩ কীভাবে কাজ করে?

PMIC বিভিন্ন Input Supply, Enable Signal, Feedback ও Control Signal গ্রহণ করে। এরপর প্রয়োজন অনুযায়ী এক বা একাধিক Voltage Regulator ও Power Control Stage পরিচালনা করে।

কিছু PMIC-তে একাধিক Buck Converter, LDO, Power Switch ও Monitoring Circuit একসঙ্গে থাকে।

### ২৮.৪ Motherboard-এ ব্যবহার

- Main Power Management
- Standby Voltage
- CPU/GPU Power
- Memory Power
- Peripheral Power
- System Power Sequence

### ২৮.৫ PMIC নষ্ট হলে কী সমস্যা হয়?

- Motherboard Power On না হওয়া।
- একাধিক Voltage Rail অনুপস্থিত।
- Power Sequence Failure।
- Excessive Current Consumption।
- System Random Shutdown।
- কিছু Peripheral কাজ না করা।

### ২৮.৬ PMIC কীভাবে পরীক্ষা করবেন?

- PMIC Input Voltage পরীক্ষা।
- Ground Connection পরীক্ষা।
- Enable Signal পরীক্ষা।
- Output Voltage পরীক্ষা।
- Power Good Signal পরীক্ষা।
- সংশ্লিষ্ট Rail-এর Short পরীক্ষা।
- Datasheet ও Schematic অনুসরণ করে Diagnosis।

> **গুরুত্বপূর্ণ:** PMIC-এর কোনো Output না থাকলেই PMIC নষ্ট - এমন সিদ্ধান্ত নেওয়া যাবে না। অনেক সময় Input, Enable বা অন্য Power Rail অনুপস্থিত থাকার কারণে Output তৈরি হয় না।

## 29. Charger IC

![TP4056 Lithium-ion Battery Charging Controller IC Module (DW01A ও 8205A MOSFET-সহ)](/images/volume-01/part-05/charger-ic-tp4056.jpg)

### ২৯.১ Charger IC কী?

Charger IC হলো এমন একটি Electronic Controller, যা Battery Charging Process নিয়ন্ত্রণ করে। Laptop Motherboard-এ এটি Adapter Power, Battery Power ও Charging Circuit-এর মধ্যে সমন্বয় করতে সাহায্য করে।

### ২৯.২ Charger IC-এর কাজ

- Battery Charging Control
- Charging Current Regulation
- Charging Voltage Regulation
- Battery Detection
- Adapter Detection
- Protection Management
- Power Path Control

### ২৯.৩ কীভাবে কাজ করে?

Charger IC Adapter Voltage ও Battery Condition পর্যবেক্ষণ করে। এরপর প্রয়োজন অনুযায়ী MOSFET ও অন্যান্য Power Component নিয়ন্ত্রণ করে Battery Charging পরিচালনা করে।

Lithium-ion Battery Charging সাধারণত নির্দিষ্ট Charging Profile অনুসরণ করে, যেমন **Constant Current** এবং **Constant Voltage** পর্যায়।

### ২৯.৪ Motherboard-এ Charger IC-এর ব্যবহার

- Battery Charging
- Adapter Detection
- Battery Power Path
- Charging Current Monitoring
- Battery Protection Interface

### ২৯.৫ Charger IC নষ্ট হলে

- Battery Charge না হওয়া।
- Adapter Detect না হওয়া।
- Battery Percentage না বাড়া।
- Charging Current অস্বাভাবিক হওয়া।
- Battery থেকে Power না পাওয়া।
- Charging Circuit অতিরিক্ত গরম হওয়া।

### ২৯.৬ কীভাবে পরীক্ষা করবেন?

- Adapter Input পরীক্ষা।
- Charger IC-এর Supply পরীক্ষা।
- Adapter Detect Signal পরীক্ষা।
- ACOK বা Power Good Signal পরীক্ষা, যদি প্রযোজ্য হয়।
- Charging MOSFET পরীক্ষা।
- Current Sense Resistor পরীক্ষা।
- Battery Voltage ও Communication Signal পরীক্ষা।

### ২৯.৭ গুরুত্বপূর্ণ সতর্কতা

> **সতর্কতা:** Battery Charging Circuit নিয়ে কাজ করার সময় Battery Chemistry, Cell Configuration, Voltage Rating ও Charging Specification অবশ্যই বুঝতে হবে। Battery Protection Bypass করা বা অজানা Voltage প্রয়োগ করা বিপজ্জনক।

## 30. Embedded Controller (EC)

![Lenovo G500s Laptop Motherboard-এ ENE KB9012QF Embedded Controller (EC) Chip](/images/volume-01/part-05/embedded-controller-ec.jpg)

### ৩০.১ Embedded Controller কী?

Embedded Controller বা **EC** হলো একটি Microcontroller-Based Controller, যা Laptop-এর বিভিন্ন Embedded Function নিয়ন্ত্রণ করে। এটি Laptop Motherboard-এর অত্যন্ত গুরুত্বপূর্ণ Component।

### ৩০.২ EC-এর কাজ

- Power Button Monitoring
- Keyboard Control
- Fan Control
- Battery Communication
- Charging Coordination
- Thermal Monitoring
- Power Sequence Management
- Sleep ও Wake Control

### ৩০.৩ কীভাবে কাজ করে?

EC নিজস্ব Firmware অনুযায়ী বিভিন্ন Input Signal গ্রহণ করে এবং প্রয়োজনীয় Control Signal তৈরি করে। এটি অন্যান্য IC-এর সঙ্গে Communication করে Motherboard-এর বিভিন্ন Function পরিচালনা করে।

### ৩০.৪ EC-এর গুরুত্বপূর্ণ Interface

- LPC
- eSPI
- SMBus
- I²C
- GPIO
- PWM
- ADC
- Keyboard Matrix Interface

সব EC-তে সব Interface থাকে না।

### ৩০.৫ EC নষ্ট হলে কী সমস্যা হয়?

- Power Button কাজ না করা।
- Keyboard কাজ না করা।
- Fan Control সমস্যা।
- Battery Detection সমস্যা।
- Charging সমস্যা।
- Power Sequence আটকে যাওয়া।

### ৩০.৬ EC কীভাবে পরীক্ষা করবেন?

- EC-এর Main Supply পরীক্ষা।
- Ground Connection পরীক্ষা।
- Reset Signal পরীক্ষা।
- Clock Signal পরীক্ষা।
- Power Button Input পরীক্ষা।
- সংশ্লিষ্ট Enable ও Control Signal পরীক্ষা।
- EC Firmware ও Configuration বিবেচনা করা।

> **গুরুত্বপূর্ণ:** EC Chip Replace করার পর অনেক ক্ষেত্রে সঠিক Firmware বা Configuration প্রয়োজন হতে পারে। শুধু একই Model-এর Chip লাগালেই সবসময় কাজ করবে না।

## 31. Super I/O

![ITE IT8718F-S Super I/O Hardware Monitoring & I/O Controller Chip](/images/volume-01/part-05/super-io-ite.jpg)

### ৩১.১ Super I/O কী?

Super I/O হলো একটি Controller IC, যা Computer Motherboard-এর বিভিন্ন Low-Speed Input ও Output Function পরিচালনা করে।

Desktop Motherboard-এ Super I/O একটি পরিচিত Component। Laptop Platform-এ অনেক ক্ষেত্রে Embedded Controller (EC) ও Super I/O-এর Function একই Chip-এ বা আলাদা Chip-এ থাকতে পারে।

### ৩১.২ Super I/O-এর কাজ

- Hardware Monitoring
- Fan Control
- Temperature Monitoring
- Keyboard/Mouse Interface
- GPIO Control
- Serial Interface
- System Management

### ৩১.৩ Super I/O কীভাবে কাজ করে?

Super I/O বিভিন্ন Sensor, Peripheral ও Controller-এর সঙ্গে Communication করে। এরপর Firmware ও Register Configuration অনুযায়ী নির্দিষ্ট Input/Output Function পরিচালনা করে।

### ৩১.৪ Motherboard-এ ব্যবহার

- Fan Speed Monitoring
- Temperature Monitoring
- System Health Monitoring
- Peripheral Interface
- Power Control-এর কিছু অংশ

### ৩১.৫ নষ্ট হলে কী সমস্যা হয়?

- Fan কাজ না করা।
- Hardware Monitoring Error।
- Keyboard বা Peripheral সমস্যা।
- Power Management-এর নির্দিষ্ট Function ব্যর্থ হওয়া।
- System Boot সমস্যা।

### ৩১.৬ পরীক্ষা

- Supply Voltage পরীক্ষা।
- Clock পরীক্ষা।
- Reset Signal পরীক্ষা।
- Communication Line পরীক্ষা।
- সংশ্লিষ্ট GPIO পরীক্ষা।
- Firmware ও Configuration যাচাই।

EC ও Super I/O সবসময় সম্পূর্ণ আলাদা দুটি Chip নয়। নির্দিষ্ট Board-এর Design ও Chip Datasheet দেখে কাজের পার্থক্য বুঝতে হবে।

## 32. Logic IC

![74LS08 Quad 2-Input AND Logic Gate IC](/images/volume-01/part-05/logic-ic-74ls08.jpg)

### ৩২.১ Logic IC কী?

Logic IC হলো এমন একটি Integrated Circuit, যা Digital Logic Operation সম্পন্ন করে। এগুলো Binary Logic ব্যবহার করে Input Signal-এর ওপর নির্ভর করে Output তৈরি করে।

সাধারণত Logic IC-এর দুই ধরনের Logic State থাকে:

- Logic `0`
- Logic `1`

### ৩২.২ Logic IC-এর প্রকারভেদ

**Basic Logic Gate IC:**

- AND Gate
- OR Gate
- NOT Gate
- NAND Gate
- NOR Gate
- XOR Gate
- XNOR Gate

**Other Logic IC:**

- Buffer
- Inverter
- Decoder
- Encoder
- Multiplexer
- Demultiplexer
- Flip-Flop
- Counter
- Shift Register

### ৩২.৩ Logic Gate কী?

![মৌলিক Digital Logic Gate Symbol - AND, OR, NOT, NAND, NOR, XOR ও XNOR (ANSI)](/images/volume-01/part-05/logic-gates-symbols.svg)

Logic Gate হলো Digital Circuit-এর মৌলিক Building Block। প্রতিটি Logic Gate নির্দিষ্ট Boolean Logic অনুযায়ী কাজ করে।

**AND Gate** - সব Input `1` হলে Output `1` হয়।

| A | B | Output |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

**OR Gate** - যেকোনো একটি Input `1` হলে Output `1` হয়।

| A | B | Output |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

**NOT Gate** - Input-এর বিপরীত Output দেয়।

| A | Output |
|---|---|
| 0 | 1 |
| 1 | 0 |

- **NAND Gate:** AND Gate-এর বিপরীত Output দেয়।
- **NOR Gate:** OR Gate-এর বিপরীত Output দেয়।
- **XOR Gate:** দুটি Input আলাদা হলে Output `1` হয়।
- **XNOR Gate:** দুটি Input একই হলে Output `1` হয়।

### ৩২.৪ Logic IC-এর ব্যবহার

- Digital Control Circuit
- Signal Processing
- Power Sequencing
- Communication Interface
- Reset Logic
- Enable Signal Control

### ৩২.৫ Motherboard-এ ব্যবহার

- Power Enable Logic
- Reset Control
- Signal Buffering
- Communication Control
- Digital Interface

### ৩২.৬ Logic IC নষ্ট হলে কী সমস্যা হয়?

- Logic Output ভুল হওয়া।
- Enable Signal না আসা।
- Reset Signal সমস্যা।
- Communication Failure।
- নির্দিষ্ট Circuit কাজ না করা।

### ৩২.৭ Logic IC কীভাবে পরীক্ষা করবেন?

1. Supply Voltage পরীক্ষা করুন।
2. Ground Connection পরীক্ষা করুন।
3. Input Signal পরীক্ষা করুন।
4. Output Signal পরীক্ষা করুন।
5. Truth Table অনুযায়ী Expected Output তুলনা করুন।
6. প্রয়োজনে Logic Analyzer বা Oscilloscope ব্যবহার করুন।

## Part 05: Component Identification Summary

এখন ৩২টি Component-এর গুরুত্বপূর্ণ তথ্য এক জায়গায় দেখে নেওয়া যাক।

### Passive Components

| No. | Component | প্রধান কাজ | PCB Reference |
|---|---|---|---|
| 01 | Resistor | Current ও Voltage Control | `R` |
| 02 | Capacitor | Energy Storage ও Filtering | `C` |
| 03 | Ceramic Capacitor | Decoupling ও Noise Filtering | `C` |
| 04 | Electrolytic Capacitor | Bulk Energy Storage | `C` |
| 05 | Tantalum Capacitor | Compact Energy Storage | `C` |
| 06 | Polymer Capacitor | Low ESR Filtering | `C` |
| 07 | Inductor | Magnetic Energy Storage | `L` |
| 08 | Ferrite Bead | High-Frequency Noise Suppression | `FB` |
| 09 | Transformer | Energy Transfer ও Isolation | `T` |
| 10 | Crystal Oscillator | Clock Generation/Resonance | `Y / X / U` |
| 11 | Fuse | Overcurrent Protection | `F` |
| 12 | Thermistor | Temperature Sensing | `TH / RT` |
| 13 | Current Sense Resistor | Current Measurement | `R / RS` |

### Active Components

| No. | Component | প্রধান কাজ | PCB Reference |
|---|---|---|---|
| 14 | Diode | One-way Current Conduction | `D` |
| 15 | Zener Diode | Voltage Reference/Clamping | `ZD / D` |
| 16 | Schottky Diode | Fast Rectification | `D` |
| 17 | TVS Diode | Transient Protection | `D / TVS` |
| 18 | LED | Light Emission | `LED / D` |
| 19 | NPN Transistor | Switching ও Amplification | `Q` |
| 20 | PNP Transistor | Switching ও Amplification | `Q` |
| 21 | N-Channel MOSFET | Power Switching | `Q` |
| 22 | P-Channel MOSFET | High-Side Switching | `Q` |
| 23 | Voltage Regulator | Voltage Regulation | `U` |
| 24 | Optocoupler | Signal Isolation | `U / OP` |
| 25 | Operational Amplifier | Signal Amplification | `U` |
| 26 | Comparator | Voltage Comparison | `U` |
| 27 | PWM Controller | Switching Control | `U` |
| 28 | PMIC | Power Management | `U` |
| 29 | Charger IC | Battery Charging Control | `U` |
| 30 | Embedded Controller | Embedded System Control | `U` |
| 31 | Super I/O | Hardware Input/Output Control | `U` |
| 32 | Logic IC | Digital Logic Operation | `U` |

> **নোট:** PCB Reference Designator-এর এই তালিকা সাধারণ প্রচলিত Naming Convention। Manufacturer, Schematic ও Board Layout অনুযায়ী Reference Designator পরিবর্তিত হতে পারে।

## Part 05: Component Identification Practical Guide

একটি বাস্তব Laptop Motherboard হাতে নিয়ে Component শনাক্ত করার সময় নিচের নিয়মগুলো অনুসরণ করবেন।

### Step 01: Component-এর Physical Shape দেখুন

প্রথমে Component-এর আকৃতি ও Package লক্ষ্য করুন।

যেমন:

- ছোট Rectangular Component: Resistor বা Capacitor হতে পারে।
- বড় Square Component: Inductor হতে পারে।
- তিন বা পাঁচ Terminal-এর Component: Transistor বা MOSFET হতে পারে।
- Multi-pin Black IC: Controller বা Logic IC হতে পারে।

শুধু Shape দেখে নিশ্চিত সিদ্ধান্ত নেওয়া যাবে না।

### Step 02: PCB Reference Designator দেখুন

![Motherboard PCB Reference Designator শনাক্তকরণ কুইক ম্যাপ (R, C, L, FB, F, TH, D, Q, U, Y, T, OP)](/images/volume-01/part-05/pcb-reference-designators.svg)

PCB-এর পাশে ছোট অক্ষর ও Number থাকে।

উদাহরণ:

- `R101`
- `C205`
- `L301`
- `Q401`
- `U501`
- `F1`

এগুলো Component-এর Reference Designator।

### Step 03: Schematic ব্যবহার করুন

Schematic-এ Component-এর Symbol, Reference Designator এবং Circuit Connection দেখা যায়।

**উদাহরণ:** যদি PCB-তে `Q301` লেখা থাকে, Schematic-এ `Q301` খুঁজলে সংশ্লিষ্ট Component-এর Circuit Connection পাওয়া যেতে পারে।

### Step 04: Boardview ব্যবহার করুন

Boardview দিয়ে Motherboard-এর নির্দিষ্ট Component-এর Physical Location, Pad ও Net Connection শনাক্ত করা যায়।

### Step 05: Datasheet ব্যবহার করুন

Datasheet থেকে জানা যায়:

- Pinout
- Voltage Rating
- Current Rating
- Electrical Characteristics
- Operating Temperature
- Package
- Recommended Application
- Absolute Maximum Rating

### Step 06: Multimeter দিয়ে যাচাই করুন

Component-এর ধরন অনুযায়ী:

- Resistance Mode
- Continuity Mode
- Diode Mode
- Voltage Mode
- Capacitance Mode

ব্যবহার করে প্রাথমিক পরীক্ষা করুন।

## Part 05: Component Failure Symptoms

| Component | সম্ভাব্য Failure | সম্ভাব্য সমস্যা |
|---|---|---|
| Resistor | Open/Value Change | Signal বা Voltage সমস্যা |
| Capacitor | Short/Leakage | Power Rail সমস্যা |
| Ceramic Capacitor | Short/Crack | Rail Short |
| Electrolytic | High ESR/Leakage | Power Instability |
| Tantalum | Short | Power Rail Down |
| Polymer | Short/ESR Change | VRM Instability |
| Inductor | Open | Power Output বন্ধ |
| Ferrite Bead | Open | Power/Signal বিচ্ছিন্ন |
| Transformer | Winding Fault | Power Conversion Failure |
| Crystal | No Oscillation | Clock Failure |
| Fuse | Open | Power Path বিচ্ছিন্ন |
| Thermistor | Value Change/Open | Temperature Error |
| Current Sense Resistor | Open/Value Change | Current Detection Error |
| Diode | Short/Open | Protection/Rectification সমস্যা |
| Zener | Short/Leakage | Voltage Clamping সমস্যা |
| Schottky | Short/Open | Power Conversion সমস্যা |
| TVS | Short/Leakage | External Port বা Rail সমস্যা |
| LED | Open/Short | Indicator/Lighting Failure |
| NPN | Junction Failure | Switching সমস্যা |
| PNP | Junction Failure | Switching সমস্যা |
| N-MOSFET | D-S Short | Power Path সমস্যা |
| P-MOSFET | D-S Short | Input Switching সমস্যা |
| Regulator | No Output | Voltage Rail সমস্যা |
| Optocoupler | Transfer Failure | Feedback সমস্যা |
| Op-Amp | Output Fault | Analog Signal সমস্যা |
| Comparator | Output Fault | Detection সমস্যা |
| PWM Controller | No Switching | Power Conversion সমস্যা |
| PMIC | Power Control Fault | Multiple Rail সমস্যা |
| Charger IC | Charging Fault | Battery Charging সমস্যা |
| EC | Control Fault | Power/Keyboard সমস্যা |
| Super I/O | I/O Control Fault | Hardware Control সমস্যা |
| Logic IC | Logic Output Fault | Digital Control সমস্যা |

> **মনে রাখবেন:** এগুলো সম্ভাব্য লক্ষণ। একই লক্ষণের একাধিক কারণ থাকতে পারে। সঠিক Diagnosis-এর জন্য Measurement, Schematic ও Datasheet ব্যবহার করতে হবে।

## Part 05: Practical Lab Work

এই Part শেষ করার পর নিচের Practical কাজগুলো সম্পন্ন করার চেষ্টা করবেন।

### Practical Assignment 01: Component Identification

- একটি পুরোনো Laptop Motherboard সংগ্রহ করুন।
- অন্তত ১০টি Resistor শনাক্ত করুন।
- অন্তত ১০টি Capacitor শনাক্ত করুন।
- ৫টি Inductor শনাক্ত করুন।
- ৫টি MOSFET বা Transistor শনাক্ত করুন।
- Component-এর Reference Designator লিখে রাখুন।

### Practical Assignment 02: Resistor Measurement

- বিভিন্ন Resistance-এর Resistor সংগ্রহ করুন।
- Multimeter দিয়ে মাপুন।
- Marking-এর সঙ্গে Reading তুলনা করুন।
- Tolerance সম্পর্কে লিখুন।

### Practical Assignment 03: Capacitor Identification

- Ceramic Capacitor শনাক্ত করুন।
- Electrolytic Capacitor শনাক্ত করুন।
- Tantalum Capacitor শনাক্ত করুন।
- Polymer Capacitor শনাক্ত করুন।
- Polarity ও Voltage Rating বুঝুন।

### Practical Assignment 04: Diode Testing

- একটি সাধারণ Diode নিন।
- Forward Bias Measurement করুন।
- Reverse Bias Measurement করুন।
- Reading লিখে রাখুন।

### Practical Assignment 05: Transistor Testing

- একটি NPN Transistor নিন।
- একটি PNP Transistor নিন।
- Base, Collector ও Emitter শনাক্ত করুন।
- Diode Mode দিয়ে Junction পরীক্ষা করুন।

### Practical Assignment 06: MOSFET Testing

- N-Channel MOSFET শনাক্ত করুন।
- P-Channel MOSFET শনাক্ত করুন।
- Gate, Drain ও Source Pinout খুঁজুন।
- Body Diode পরীক্ষা করুন।
- Gate-এর মধ্যে অস্বাভাবিক Short আছে কি না পরীক্ষা করুন।

### Practical Assignment 07: Schematic Identification

- একটি Motherboard Schematic সংগ্রহ করুন।
- `R`, `C`, `L`, `D`, `Q` ও `U` Reference Designator খুঁজুন।
- Schematic Symbol-এর সঙ্গে Physical Component মিলিয়ে দেখুন।

### Practical Assignment 08: Datasheet Reading

- একটি MOSFET-এর Datasheet খুলুন।
- Pin Configuration খুঁজুন।
- Maximum Voltage Rating খুঁজুন।
- Maximum Current Rating খুঁজুন।
- Gate Threshold Voltage ও `RDS(on)` সম্পর্কে পড়ুন।

## Part 05: Short Questions & Answers

1. **Resistor-এর প্রধান কাজ কী?**
   Electrical Current নিয়ন্ত্রণ বা সীমিত করা এবং নির্দিষ্ট Voltage Drop তৈরি করা।

2. **Capacitor কীভাবে Energy Store করে?**
   Electric Field-এর মাধ্যমে।

3. **MLCC-এর পূর্ণরূপ কী?**
   Multilayer Ceramic Capacitor।

4. **Electrolytic Capacitor কি Polarized?**
   সাধারণত হ্যাঁ।

5. **Tantalum Capacitor-এর একটি গুরুত্বপূর্ণ বৈশিষ্ট্য কী?**
   ছোট আকারে তুলনামূলক বেশি Capacitance পাওয়া যায়।

6. **Polymer Capacitor-এর একটি গুরুত্বপূর্ণ বৈশিষ্ট্য কী?**
   অনেক ক্ষেত্রে Low ESR।

7. **Inductor কীভাবে Energy Store করে?**
   Magnetic Field-এর মাধ্যমে।

8. **Ferrite Bead-এর কাজ কী?**
   High-Frequency Noise ও EMI কমাতে সাহায্য করা।

9. **Transformer কীভাবে কাজ করে?**
   Electromagnetic Induction-এর মাধ্যমে Energy Transfer করে।

10. **Crystal Resonator-এর কাজ কী?**
    নির্দিষ্ট Frequency-তে Resonance তৈরি করা।

11. **Fuse কেন ব্যবহার করা হয়?**
    Overcurrent-এর কারণে Circuit বিচ্ছিন্ন করে Protection দেওয়ার জন্য।

12. **NTC Thermistor-এ Temperature বাড়লে Resistance কী হয়?**
    Resistance কমে যায়।

13. **Current Sense Resistor কী কাজে লাগে?**
    Voltage Drop মেপে Current নির্ণয় বা Monitor করতে।

14. **Diode-এর Terminal কয়টি?**
    দুটি: Anode ও Cathode।

15. **Zener Diode কী কাজে লাগে?**
    Voltage Reference ও Voltage Clamping-এর কাজে।

16. **Schottky Diode-এর একটি বৈশিষ্ট্য কী?**
    তুলনামূলক কম Forward Voltage Drop ও দ্রুত Switching।

17. **TVS Diode-এর কাজ কী?**
    Transient Overvoltage থেকে Circuit Protection।

18. **LED-এর পূর্ণরূপ কী?**
    Light Emitting Diode।

19. **NPN Transistor-এর Terminal কয়টি?**
    তিনটি: Base, Collector ও Emitter।

20. **PNP Transistor কী কাজে ব্যবহার হয়?**
    Switching ও Amplification।

21. **MOSFET-এর প্রধান Terminal কী কী?**
    Gate, Drain ও Source।

22. **Voltage Regulator-এর কাজ কী?**
    নির্দিষ্ট বা নিয়ন্ত্রিত Output Voltage তৈরি করা।

23. **Optocoupler কীভাবে Signal Transfer করে?**
    Light ব্যবহার করে।

24. **Op-Amp-এর প্রধান কাজ কী?**
    Differential Voltage Amplification।

25. **Comparator-এর কাজ কী?**
    দুটি Voltage তুলনা করে Output State নির্ধারণ করা।

26. **PWM-এর পূর্ণরূপ কী?**
    Pulse Width Modulation।

27. **PMIC-এর পূর্ণরূপ কী?**
    Power Management Integrated Circuit।

28. **Charger IC-এর কাজ কী?**
    Battery Charging Process নিয়ন্ত্রণ করা।

29. **EC-এর পূর্ণরূপ কী?**
    Embedded Controller।

30. **Super I/O কী কাজে ব্যবহার হয়?**
    Motherboard-এর বিভিন্ন Input/Output ও Hardware Monitoring Function নিয়ন্ত্রণে।

31. **Logic IC কী কাজে ব্যবহার হয়?**
    Digital Logic Operation সম্পন্ন করতে।

32. **Datasheet কেন প্রয়োজন?**
    Component-এর Pinout, Rating, Electrical Characteristics ও সঠিক ব্যবহার জানার জন্য।

## Part 05: MCQ Examination

নিজেকে যাচাই করুন (২০টি প্রশ্ন):

**১. Resistor-এর প্রধান কাজ কী?**

- A. Energy Store করা
- B. Current নিয়ন্ত্রণ করা
- C. Light তৈরি করা
- D. Clock তৈরি করা

> **সঠিক উত্তর:** B. Current নিয়ন্ত্রণ করা

**২. Capacitor কোন Field-এ Energy Store করে?**

- A. Magnetic Field
- B. Electric Field
- C. Gravity Field
- D. Sound Field

> **সঠিক উত্তর:** B. Electric Field

**৩. MLCC-এর পূর্ণরূপ কী?**

- A. Multi Layer Ceramic Capacitor
- B. Main Line Current Capacitor
- C. Metal Layer Current Controller
- D. Multi Level Circuit Capacitor

> **সঠিক উত্তর:** A. Multi Layer Ceramic Capacitor

**৪. NTC Thermistor-এর Temperature বাড়লে কী হয়?**

- A. Resistance বাড়ে
- B. Resistance কমে
- C. Resistance অপরিবর্তিত থাকে
- D. Voltage শূন্য হয়

> **সঠিক উত্তর:** B. Resistance কমে

**৫. Inductor কীভাবে Energy Store করে?**

- A. Electric Field
- B. Magnetic Field
- C. Chemical Reaction
- D. Light

> **সঠিক উত্তর:** B. Magnetic Field

**৬. Fuse-এর প্রধান কাজ কী?**

- A. Voltage Amplification
- B. Overcurrent Protection
- C. Clock Generation
- D. Signal Amplification

> **সঠিক উত্তর:** B. Overcurrent Protection

**৭. Ferrite Bead-এর প্রধান কাজ কী?**

- A. High Frequency Noise Suppression
- B. Battery Charging
- C. Voltage Amplification
- D. Clock Generation

> **সঠিক উত্তর:** A. High Frequency Noise Suppression

**৮. Transformer কোন Principle-এ কাজ করে?**

- A. Electrolysis
- B. Electromagnetic Induction
- C. Photoelectric Effect
- D. Static Charge

> **সঠিক উত্তর:** B. Electromagnetic Induction

**৯. Diode-এর দুটি Terminal কী?**

- A. Gate ও Source
- B. Base ও Emitter
- C. Anode ও Cathode
- D. Drain ও Gate

> **সঠিক উত্তর:** C. Anode ও Cathode

**১০. TVS Diode কী কাজে লাগে?**

- A. Transient Protection
- B. Audio Amplification
- C. Data Storage
- D. Clock Generation

> **সঠিক উত্তর:** A. Transient Protection

**১১. LED-এর পূর্ণরূপ কী?**

- A. Low Energy Device
- B. Light Emitting Diode
- C. Logic Electronic Device
- D. Linear Emitting Device

> **সঠিক উত্তর:** B. Light Emitting Diode

**১২. NPN Transistor-এর Terminal কয়টি?**

- A. 2
- B. 3
- C. 4
- D. 5

> **সঠিক উত্তর:** B. 3

**১৩. MOSFET-এর প্রধান Control Terminal কোনটি?**

- A. Drain
- B. Source
- C. Gate
- D. Body

> **সঠিক উত্তর:** C. Gate

**১৪. P-Channel Enhancement MOSFET সাধারণত কখন চালু হয়?**

- A. Positive `V_GS`
- B. Negative `V_GS`
- C. `V_GS` সবসময় শূন্য
- D. শুধু AC Voltage-এ

> **সঠিক উত্তর:** B. Negative `V_GS`

**১৫. Optocoupler কী ব্যবহার করে Signal Transfer করে?**

- A. Magnetic Field
- B. Light
- C. Mechanical Force
- D. Sound

> **সঠিক উত্তর:** B. Light

**১৬. Comparator-এর প্রধান কাজ কী?**

- A. Voltage Compare করা
- B. Current Store করা
- C. Resistance তৈরি করা
- D. Battery Charge করা

> **সঠিক উত্তর:** A. Voltage Compare করা

**১৭. PWM-এর পূর্ণরূপ কী?**

- A. Power Wire Management
- B. Pulse Width Modulation
- C. Power Wave Measurement
- D. Parallel Width Mode

> **সঠিক উত্তর:** B. Pulse Width Modulation

**১৮. PMIC-এর প্রধান কাজ কী?**

- A. Power Management
- B. Audio Recording
- C. Data Storage
- D. Image Processing

> **সঠিক উত্তর:** A. Power Management

**১৯. Laptop Battery Charging নিয়ন্ত্রণে কোন IC গুরুত্বপূর্ণ?**

- A. Logic Gate
- B. Charger IC
- C. Crystal
- D. Ferrite Bead

> **সঠিক উত্তর:** B. Charger IC

**২০. EC-এর একটি গুরুত্বপূর্ণ কাজ কী?**

- A. Power Button Monitoring
- B. Capacitance Storage
- C. Magnetic Energy Storage
- D. Transformer Isolation

> **সঠিক উত্তর:** A. Power Button Monitoring

## Part 05: Final Learning Checklist

এই Part সম্পন্ন করার পর শিক্ষার্থী যেন নিচের কাজগুলো করতে পারে:

- [ ] Passive ও Active Component-এর পার্থক্য ব্যাখ্যা করতে পারে।
- [ ] Resistor শনাক্ত ও Resistance Measurement করতে পারে।
- [ ] Capacitor-এর ধরন ও Polarity শনাক্ত করতে পারে।
- [ ] Ceramic, Electrolytic, Tantalum ও Polymer Capacitor-এর পার্থক্য বুঝতে পারে।
- [ ] Inductor ও Ferrite Bead-এর কাজ বুঝতে পারে।
- [ ] Transformer-এর Working Principle ব্যাখ্যা করতে পারে।
- [ ] Crystal Resonator ও Oscillator-এর পার্থক্য বুঝতে পারে।
- [ ] Fuse ও Thermistor শনাক্ত করতে পারে।
- [ ] Current Sense Resistor-এর কাজ বুঝতে পারে।
- [ ] Diode ও বিভিন্ন Diode-এর পার্থক্য বুঝতে পারে।
- [ ] NPN ও PNP Transistor শনাক্ত করতে পারে।
- [ ] N-Channel ও P-Channel MOSFET-এর পার্থক্য বুঝতে পারে।
- [ ] Voltage Regulator ও PWM Controller-এর কাজ বুঝতে পারে।
- [ ] Optocoupler, Op-Amp ও Comparator-এর কাজ ব্যাখ্যা করতে পারে।
- [ ] PMIC ও Charger IC-এর কাজ বুঝতে পারে।
- [ ] Embedded Controller ও Super I/O-এর ভূমিকা বুঝতে পারে।
- [ ] Logic IC-এর Basic Logic Operation বুঝতে পারে।
- [ ] Schematic ও Datasheet থেকে Component Information বের করতে পারে।
- [ ] Multimeter দিয়ে Basic Component Testing করতে পারে।
- [ ] Component Failure-এর সম্ভাব্য লক্ষণ শনাক্ত করতে পারে।

> **Part 05-এর সবচেয়ে গুরুত্বপূর্ণ শিক্ষা:** একজন Chip-Level Technician-এর কাছে Motherboard-এর প্রতিটি Component-এর কাজ জানা অত্যন্ত গুরুত্বপূর্ণ। কারণ Motherboard-এর কোনো সমস্যা সমাধান করতে হলে শুধু নষ্ট Component পরিবর্তন করলেই হবে না; কেন Component নষ্ট হয়েছে এবং Circuit-এর কোন অংশে সমস্যা তৈরি হয়েছে, সেটিও বুঝতে হবে।
>
> বিশেষ করে Resistor, Capacitor, Diode, MOSFET, Inductor, Fuse, Voltage Regulator ও Controller IC - এই Component-গুলোর Working Principle এবং Testing Method ভালোভাবে আয়ত্ত করতে হবে।
>
> এই Part-এর লক্ষ্য হলো: Motherboard-এর ওপর থাকা একটি Component দেখে সেটি কী, কী কাজ করে, কীভাবে কাজ করে এবং কীভাবে পরীক্ষা করতে হয় - এই চারটি প্রশ্নের উত্তর নিজে বের করার সক্ষমতা তৈরি করা।

> **Part 05 সম্পন্ন - Electronic Components: Identification & Working Principles**
