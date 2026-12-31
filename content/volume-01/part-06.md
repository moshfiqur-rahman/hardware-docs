> **Volume 01:** Basic Electronics, Tools & Repairing Fundamentals | **Level:** Beginner to Intermediate | **Topic:** Component Testing & Identification

**কম্পোনেন্ট শনাক্তকরণ, পরীক্ষা ও ত্রুটি নির্ণয়**

কম্পিউটার, ল্যাপটপ কিংবা মাদারবোর্ড রিপেয়ারিংয়ের ক্ষেত্রে শুধু Electronic Component-এর নাম ও কাজ জানলেই হয় না। একজন দক্ষ টেকনিশিয়ানকে জানতে হয় - কোন কম্পোনেন্টটি কীভাবে শনাক্ত করতে হয়, কীভাবে পরীক্ষা করতে হয়, স্বাভাবিক অবস্থায় এর রিডিং কেমন হওয়ার কথা এবং কোন অবস্থায় এটিকে Faulty হিসেবে বিবেচনা করা যায়।

ধরুন, একটি ল্যাপটপ একেবারেই চালু হচ্ছে না। মাদারবোর্ডে পাওয়ার আসছে, কিন্তু পাওয়ার বাটন চাপার পর কোনো প্রতিক্রিয়া নেই। এখন আপনাকে খুঁজে বের করতে হবে সমস্যাটি Fuse, MOSFET, Capacitor, Resistor, Power Rail নাকি অন্য কোনো সার্কিটে।

এই কাজের জন্যই **Component Testing & Identification** অত্যন্ত গুরুত্বপূর্ণ।

এই Part-এ আমরা মোট **২০টি** বিষয় শিখব।

### Part 06-এর বিষয়বস্তু

| ক্রম | বিভাগ | বিষয়বস্তু |
|---|---|---|
| `01-02` | **Identification & Marking** | Physical Appearance, Reference Designator, Schematic/Boardview এবং Component Code পড়া। |
| `03-13` | **Component Testing** | Resistor, Capacitor, Inductor, Diode, Zener, LED, Transistor, MOSFET, Fuse, Coil ও Crystal পরীক্ষা। |
| `14-20` | **Measurement & Fault Diagnosis** | Continuity, Resistance, Voltage, Short/Open Circuit, In-Circuit vs Out-of-Circuit এবং Faulty Component শনাক্তকরণ। |

## 01. Electronic Components চেনার পদ্ধতি

Electronic Component শনাক্ত করার জন্য শুধু চোখে দেখে সিদ্ধান্ত নেওয়া যথেষ্ট নয়। একই ধরনের দেখতে একাধিক কম্পোনেন্টের কাজ সম্পূর্ণ আলাদা হতে পারে।

### ১.১ Physical Appearance দেখে শনাক্তকরণ

প্রথমে কম্পোনেন্টের গঠন, আকার, পিনের সংখ্যা, রং এবং PCB-তে অবস্থান পর্যবেক্ষণ করতে হবে।

![Electronic Components — আঙুলের ডগায় বিভিন্ন সাইজের SMD Component প্যাকেজ](/images/volume-01/part-01/electronic-components.jpg)

![SMD PCB Layout — PCB-তে Resistor (R23/R30), Capacitor (C4–C17) ও Transistor (Q3)-এর অবস্থান](/images/volume-01/part-06/smd-ceramic-capacitors.jpg)

![Laptop Motherboard Overview — ThinkPad E335 মাদারবোর্ডে বিভিন্ন কম্পোনেন্ট ও সিল্কস্ক্রিন মার্কিং](/images/volume-01/part-06/smd-pcb-closeup.jpg)

সাধারণত নিচের বিষয়গুলো দেখে প্রাথমিক ধারণা পাওয়া যায়:

| Component | সাধারণ গঠন |
|---|---|
| Resistor | ছোট কালো, ধূসর বা সাদা SMD প্যাকেজ |
| Capacitor | ছোট বাদামি, হলুদ, কালো বা ধূসর প্যাকেজ |
| Inductor | সাধারণত বড় ও তুলনামূলক উঁচু ব্লক |
| Diode | দুই প্রান্তবিশিষ্ট SMD বা cylindrical component |
| MOSFET | সাধারণত ৫-৮ বা তার বেশি পিনযুক্ত IC-সদৃশ প্যাকেজ |
| Fuse | দুই প্রান্তবিশিষ্ট ছোট SMD component |
| Crystal | ধাতব আবরণযুক্ত ছোট component |

> **সতর্কতা:** শুধু আকার দেখে কোনো কম্পোনেন্টের ধরন নিশ্চিত করা যাবে না। একই প্যাকেজে বিভিন্ন ধরনের Component থাকতে পারে।

### ১.২ PCB Reference Designator দেখে শনাক্তকরণ

মাদারবোর্ডে প্রতিটি কম্পোনেন্টের পাশে সাধারণত একটি নির্দিষ্ট ইংরেজি অক্ষর ও নম্বর লেখা থাকে। এটিকে **Reference Designator** বলা হয়।

| Designator | Component |
|---|---|
| `R` | Resistor |
| `C` | Capacitor |
| `L` | Inductor |
| `D` | Diode |
| `Q` | Transistor / MOSFET |
| `U` / `PU` | IC |
| `F` / `PF` | Fuse |
| `J` / `PJ` | Connector |
| `Y` / `X` | Crystal / Oscillator |
| `FB` | Ferrite Bead |
| `RN` | Resistor Network |

**উদাহরণ:**

- `R125` = Resistor
- `C210` = Capacitor
- `PQ15` = MOSFET
- `PD10` = Diode
- `PU5` = Power IC
- `PF1` = Fuse

> **নোট:** এখানে মনে রাখতে হবে, Designator-এর নিয়ম নির্মাতা ও Board Design অনুযায়ী পরিবর্তিত হতে পারে।

![PCB Reference Designators — মাদারবোর্ডে R, C, L, D, Q, U, F ইত্যাদি প্রতীক পরিচিতি](/images/volume-01/part-05/pcb-reference-designators.svg)

![Keysight PCB Reference Markings — বাস্তব বোর্ডে Fuse, IC, Resistor, Capacitor ও Test Point লেবেল](/images/volume-01/part-06/multimeter-pcb-reference.jpg)

### ১.৩ Multimeter দিয়ে শনাক্তকরণ

Multimeter ব্যবহার করে অনেক Component-এর প্রাথমিক অবস্থা যাচাই করা যায়।

**প্রয়োজনীয় Mode:**

- Continuity Mode
- Resistance Mode
- Diode Mode
- Capacitance Mode
- DC Voltage Mode

তবে Multimeter দিয়ে সব ধরনের Component সম্পূর্ণভাবে শনাক্ত বা পরীক্ষা করা সম্ভব নয়। কিছু ক্ষেত্রে Datasheet, Schematic, Oscilloscope অথবা LCR Meter প্রয়োজন হয়।

### ১.৪ Schematic ও Boardview ব্যবহার

- **Schematic** হলো মাদারবোর্ডের Circuit Connection এবং Electrical Design-এর ডকুমেন্ট।
- **Boardview** হলো PCB-তে Component-এর অবস্থান, Reference Designator, Pad এবং Net Connection খুঁজে বের করার সহায়ক ফাইল।

![Schematic Editor (KiCad) — সার্কিট কানেকশন, IC পিনআউট ও ভোল্টেজ রেল বিশ্লেষণ](/images/volume-01/part-06/schematic-editor-kicad.png)

![PCB Layout / Boardview — বোর্ডের ট্র্যাক, প্যাড, ভায়া ও নেট কানেকশন দৃশ্য](/images/volume-01/part-06/boardview-pcb-layout.png)

**উদাহরণ:**

আপনি যদি `PQ301` খুঁজতে চান, Boardview-তে `PQ301` লিখে Search করলে এর অবস্থান দেখতে পারবেন। Schematic থেকে জানতে পারবেন MOSFET-এর Gate, Source ও Drain কোথায় সংযুক্ত।

**প্র্যাকটিক্যাল কাজ:**

1. একটি পুরোনো Laptop Motherboard সংগ্রহ করুন।
2. মাদারবোর্ডে `R`, `C`, `L`, `D`, `Q`, `U` এবং `F` Designator খুঁজুন।
3. প্রতিটি Component-এর ছবি তুলুন।
4. Component-এর আকার ও পিনের সংখ্যা নোট করুন।
5. সম্ভব হলে Boardview-এর সঙ্গে বাস্তব অবস্থান মিলিয়ে দেখুন।

## 02. Component Marking ও Code Identification

অনেক Electronic Component-এর গায়ে সরাসরি সম্পূর্ণ Value লেখা থাকে না। বরং ছোট Code, Number অথবা Letter ব্যবহার করা হয়।

এই Code পড়তে পারা একজন Hardware Technician-এর জন্য গুরুত্বপূর্ণ দক্ষতা।

### ২.১ Resistor Marking

SMD Resistor-এর গায়ে সাধারণত **৩ Digit**, **৪ Digit** অথবা **EIA-96 Code** থাকে।

**৩ Digit Code:**

প্রথম দুটি সংখ্যা হলো মূল মান এবং শেষের সংখ্যাটি হলো Multiplier।

উদাহরণ:

- `102` = `10 × 100` = `1000Ω` = `1kΩ`
- `103` = `10 × 1000` = `10kΩ`
- `472` = `47 × 100` = `4.7kΩ`
- `100` = `10Ω`
- `000` = সাধারণত `0Ω` Jumper

**৪ Digit Code:**

প্রথম তিনটি সংখ্যা মূল মান এবং শেষের সংখ্যা Multiplier।

উদাহরণ:

- `1001` = `100 × 10` = `1kΩ`
- `4702` = `470 × 100` = `47kΩ`
- `2200` = `220Ω`

**EIA-96 Code:**

এখানে দুইটি সংখ্যা ও একটি Letter থাকে। প্রথম দুইটি সংখ্যা একটি নির্দিষ্ট Resistance Table-এর Index এবং শেষের Letter Multiplier নির্দেশ করে।

এই Code পড়ার জন্য **EIA-96 Lookup Table** ব্যবহার করতে হয়।

![SMD Resistor Marking Codes — 3-Digit, 4-Digit ও EIA-96 কোড ডিকোডিং গাইড](/images/volume-01/part-06/smd-resistor-codes.svg)

### ২.২ Capacitor Marking

SMD Ceramic Capacitor-এর গায়ে অনেক সময় কোনো Value লেখা থাকে না।

তখন শনাক্ত করতে হয়:

- Schematic
- Boardview
- LCR Meter
- Capacitance Meter
- Component Database

Electrolytic Capacitor-এর গায়ে সাধারণত Capacitance ও Voltage লেখা থাকে।

**উদাহরণ:** `100µF 16V`

এর অর্থ:

- **Capacitance** = `100 Microfarad`
- **Maximum Rated Voltage** = `16V`

### ২.৩ Diode Marking

Diode-এর গায়ে সাধারণত ছোট Code লেখা থাকে।

একই Code বিভিন্ন Manufacturer-এর ক্ষেত্রে ভিন্ন Component নির্দেশ করতে পারে। তাই শুধু Marking দেখে নিশ্চিত হওয়া উচিত নয়।

**সঠিক শনাক্তকরণের জন্য:**

1. Marking Code সংগ্রহ করুন।
2. Manufacturer বা Component Database-এ খুঁজুন।
3. Datasheet যাচাই করুন।
4. Pin Configuration এবং Electrical Specification মিলিয়ে নিন।

![SMD Diode Marking — SOD-123 প্যাকেজে "B2" কোড ও Cathode Band মার্কিং](/images/volume-01/part-06/smd-schottky-sod123.jpg)

### ২.৪ IC Marking

IC-এর গায়ে সাধারণত থাকে:

- Manufacturer Logo
- Part Number
- Batch Number
- Date Code
- Revision Code

উদাহরণ হিসেবে একটি IC-তে লেখা থাকতে পারে:

```text
TPS51225C
```

![TI 1225C IC Marking — ল্যাপটপ মাদারবোর্ডে Texas Instruments পাওয়ার কন্ট্রোলার IC-এর মার্কিং](/images/volume-01/part-06/ic-marking-tps51225c.jpg)

এই Part Number দিয়ে Datasheet খুঁজে বের করা যায়। Datasheet থেকে IC-এর Function, Pinout, Operating Voltage এবং Application Circuit জানা যায়।

**প্র্যাকটিক্যাল কাজ:** একটি Motherboard থেকে ১০টি SMD Component-এর Marking সংগ্রহ করে তাদের সম্ভাব্য Part Number ও Specification বের করুন।

## 03. Resistor Value Measurement

Resistor-এর কাজ হলো Electrical Circuit-এ Current Flow সীমিত করা এবং Voltage Division তৈরি করা।

Resistor পরীক্ষা করার জন্য প্রধানত **Resistance Mode** ব্যবহার করা হয়।

![Digital Multimeter Resistance Mode — Resistor-এর Resistance Value পরিমাপ](/images/volume-01/part-04/multimeter-resistance-measure.jpg)

### ৩.১ Multimeter দিয়ে Resistor পরীক্ষা

**প্রয়োজনীয় সরঞ্জাম:**

- Digital Multimeter
- Tweezer
- Motherboard
- Schematic বা Boardview (যদি থাকে)

**ধাপ:**

1. Motherboard-এর Power Connection বিচ্ছিন্ন করুন।
2. Battery থাকলে খুলে ফেলুন।
3. Capacitor-এর মধ্যে বিপজ্জনক চার্জ আছে কি না যাচাই করুন।
4. Multimeter Resistance Mode-এ রাখুন।
5. Resistor-এর দুই প্রান্তে Probe ধরুন।
6. Display-তে Resistance Value দেখুন।

### ৩.২ উদাহরণ

ধরুন, একটি Resistor-এর গায়ে লেখা আছে `102`।

এর মান `1kΩ`।

Multimeter-এ প্রায় `1000Ω` পাওয়া গেলে সেটি প্রত্যাশিত মানের কাছাকাছি।

তবে Circuit-এর অন্য Component Parallel Connection-এ থাকলে রিডিং পরিবর্তিত হতে পারে।

### ৩.৩ Resistor-এর সম্ভাব্য Fault

| Fault | লক্ষণ |
|---|---|
| Open Resistor | Circuit-এর Connection বিচ্ছিন্ন |
| Increased Resistance | প্রত্যাশিত মানের চেয়ে বেশি |
| Shorted Resistor | অস্বাভাবিক কম Resistance |
| Burnt Resistor | কালো দাগ বা পোড়া চিহ্ন |
| Value Drift | মূল Resistance থেকে মান পরিবর্তন |

### ৩.৪ Practical Diagnosis

ধরুন, একটি Laptop-এর Power Button Circuit-এ Pull-up Resistor ব্যবহার করা হয়েছে।

এই Resistor Open হয়ে গেলে সংশ্লিষ্ট Signal সঠিক Logic Level পাবে না। ফলে Power Button Press শনাক্ত করতে সমস্যা হতে পারে।

> **গুরুত্বপূর্ণ:** Circuit-এর মধ্যে থাকা Resistor-এর রিডিং সন্দেহজনক হলে একটি প্রান্ত খুলে **Out-of-Circuit Measurement** করতে হবে।

## 04. Capacitor Testing

Capacitor হলো Electrical Charge সঞ্চয় করার Component। Motherboard-এ Voltage Filtering, Decoupling, Coupling এবং Power Stabilization-এর কাজে Capacitor ব্যবহার করা হয়।

![Laptop Motherboard Capacitors & Power Section — SMD Ceramic Capacitor, MOSFET ও 3R8 Inductor](/images/volume-01/part-06/motherboard-mosfet-vrm.jpg)

![Electrolytic Capacitor — Polarity Stripe ও সিলিন্ড্রিক্যাল ক্যাপাসিটার মার্কিং](/images/volume-01/part-06/electrolytic-capacitor-marking.jpg)

![Agilent 4263B LCR Meter — নির্ভুল Capacitance, Inductance ও ESR পরিমাপের বেঞ্চ যন্ত্র](/images/volume-01/part-06/lcr-meter-testing.jpg)

### ৪.১ Capacitance Measurement

Capacitance Mode থাকা Multimeter অথবা LCR Meter দিয়ে Capacitor-এর Capacitance পরীক্ষা করা যায়।

**ধাপ:**

1. Power বিচ্ছিন্ন করুন।
2. Capacitor সম্পূর্ণ Discharge হয়েছে কি না নিশ্চিত করুন।
3. প্রয়োজনে Capacitor-এর একটি প্রান্ত Circuit থেকে আলাদা করুন।
4. LCR Meter বা Capacitance Meter সংযুক্ত করুন।
5. Display-তে Value দেখুন।

### ৪.২ Capacitor-এর গুরুত্বপূর্ণ Parameters

- **Capacitance:** কত পরিমাণ Charge সঞ্চয় করতে পারে।
- **Voltage Rating:** সর্বোচ্চ নির্ধারিত Operating Voltage।
- **ESR:** Equivalent Series Resistance।
- **Leakage Current:** Capacitor দিয়ে অনাকাঙ্ক্ষিত Current প্রবাহ।
- **Tolerance:** নির্ধারিত মান থেকে অনুমোদিত পরিবর্তন।

### ৪.৩ ESR Testing

ESR বেশি হলে Capacitor দেখতে ভালো হলেও Circuit ঠিকমতো কাজ নাও করতে পারে।

বিশেষ করে Power Supply এবং Voltage Regulation Circuit-এ ESR গুরুত্বপূর্ণ।

ESR Meter দিয়ে এটি পরীক্ষা করা যায়। তবে In-Circuit Measurement-এ Parallel Component ফলাফলকে প্রভাবিত করতে পারে।

### ৪.৪ Capacitor-এর Fault

- Short Circuit
- Open Circuit
- Capacitance কমে যাওয়া
- ESR বৃদ্ধি
- Leakage
- Bulging
- Physical Crack

### ৪.৫ Motherboard-এ Capacitor Fault-এর উদাহরণ

ধরুন, একটি Laptop-এর CPU Power Rail-এ একাধিক Ceramic Capacitor রয়েছে।

এগুলোর মধ্যে একটি Capacitor Short হয়ে গেলে CPU Power Rail Ground-এর সঙ্গে Short হতে পারে।

ফলে:

- Laptop Power On না-ও হতে পারে।
- DC Power Supply-তে অস্বাভাবিক Current দেখা যেতে পারে।
- সংশ্লিষ্ট Voltage Rail তৈরি নাও হতে পারে।

> **সতর্কতা:** একটি Rail-এর Resistance কম হলেই Capacitor Short হয়েছে ধরে নেওয়া যাবে না। CPU ও অন্যান্য Semiconductor-এর কারণে অনেক Power Rail-এর Resistance স্বাভাবিকভাবেই কম হতে পারে।

## 05. Inductor Testing

Inductor হলো এমন একটি Passive Component, যা Magnetic Field-এর মাধ্যমে Energy সঞ্চয় করে।

Laptop Motherboard-এর DC-DC Converter এবং VRM Circuit-এ Inductor গুরুত্বপূর্ণ ভূমিকা পালন করে।

![SMD Inductor Cross-Section — পাওয়ার ইনডাক্টরের অভ্যন্তরীণ কপার উইন্ডিং গঠন](/images/volume-01/part-06/vrm-power-inductor.jpg)

![Motherboard VRM Section — Switching Power Supply-তে Power Inductor ও Capacitor](/images/volume-01/part-04/motherboard-vrm-coils-caps.jpg)

### ৫.১ Inductor-এর সাধারণ পরীক্ষা

Multimeter Resistance বা Continuity Mode দিয়ে Inductor-এর দুই প্রান্ত পরীক্ষা করুন।

সাধারণত Power Inductor-এর DC Resistance খুব কম হয়। তাই Continuity Beep হওয়া স্বাভাবিক হতে পারে।

> **মনে রাখবেন:** Continuity Beep মানেই Inductor Short নয়।

### ৫.২ Inductance Measurement

LCR Meter ব্যবহার করে Inductance Value পরীক্ষা করা যায়।

**সাধারণ Unit:**

- `H` = Henry
- `mH` = Millihenry
- `µH` = Microhenry

### ৫.৩ Inductor Fault

- Open Winding
- Physical Damage
- Coil Crack
- Shorted Turns
- Abnormal Heating

Shorted Turns অনেক সময় সাধারণ Multimeter দিয়ে শনাক্ত করা কঠিন। এ ক্ষেত্রে LCR Meter বা বিশেষায়িত Inductance Tester প্রয়োজন হতে পারে।

### ৫.৪ Practical Example

একটি Laptop-এর CPU VRM Circuit-এ Inductor-এর এক পাশ MOSFET Switching Circuit-এর সঙ্গে এবং অন্য পাশ CPU Power Rail-এর সঙ্গে সংযুক্ত থাকতে পারে।

Inductor Open হলে সংশ্লিষ্ট Power Rail-এ সঠিক Voltage পৌঁছাবে না।

## 06. Diode Testing

Diode হলো Semiconductor Component, যা সাধারণত একদিকে Current প্রবাহিত হতে দেয় এবং বিপরীত দিকে প্রবাহ সীমিত করে।

![SMD Diode Polarity — SS14 Schottky Diode-এর Anode ও Cathode Band Marking](/images/volume-01/part-06/smd-diode-polarity.jpg)

![Diode Testing with Multimeter — Forward Bias, Reverse Bias, Short ও Open রিডিং গাইড](/images/volume-01/part-06/diode-testing-modes.svg)

### ৬.১ Diode-এর Polarity

সাধারণ Diode-এর দুইটি Terminal:

- **Anode**
- **Cathode**

Cathode সাধারণত Diode-এর গায়ে **Band বা Marking** দিয়ে চিহ্নিত করা হয়।

### ৬.২ Multimeter দিয়ে Diode Test

Multimeter-কে **Diode Mode**-এ রাখুন।

**Forward Bias:**

- Red Probe -> Anode
- Black Probe -> Cathode

সাধারণ Silicon Diode-এ প্রায় `0.5V-0.8V` Forward Voltage Drop দেখা যেতে পারে।

**Reverse Bias:**

- Red Probe -> Cathode
- Black Probe -> Anode

সাধারণত `OL` বা Open Reading দেখা যায়।

### ৬.৩ Fault Identification

| Reading | সম্ভাব্য অবস্থা |
|---|---|
| Forward Voltage স্বাভাবিক, Reverse `OL` | সাধারণত স্বাভাবিক |
| দুই দিকেই `0V`-এর কাছাকাছি | Shorted Diode হতে পারে |
| দুই দিকেই `OL` | Open Diode হতে পারে |
| অস্বাভাবিক Forward Drop | ক্ষতিগ্রস্ত বা অন্য ধরনের Diode হতে পারে |

### ৬.৪ Practical Note

Circuit-এর মধ্যে Diode পরীক্ষা করলে Parallel Path-এর কারণে ভুল Reading আসতে পারে।

সন্দেহ থাকলে Component আলাদা করে পুনরায় পরীক্ষা করতে হবে।

## 07. Zener Diode Testing

Zener Diode হলো বিশেষ ধরনের Diode, যা Reverse Bias অবস্থায় নির্দিষ্ট Breakdown Voltage-এর আশপাশে Voltage Regulation বা Reference তৈরিতে ব্যবহৃত হয়।

### ৭.১ Zener Diode-এর কাজ

সাধারণ Diode Reverse Bias অবস্থায় সাধারণত Current Block করে।

কিন্তু Zener Diode নির্দিষ্ট Reverse Voltage-এ পৌঁছালে নিয়ন্ত্রিত Breakdown Region-এ কাজ করে।

### ৭.২ Multimeter দিয়ে পরীক্ষা

Diode Mode ব্যবহার করে Forward Direction পরীক্ষা করা যায়।

কিন্তু সাধারণ Multimeter দিয়ে অধিকাংশ Zener Diode-এর প্রকৃত Zener Voltage যাচাই করা যায় না। কারণ এর জন্য নির্দিষ্ট Reverse Voltage প্রয়োজন।

### ৭.৩ Zener Voltage পরীক্ষা

**প্রয়োজনীয় সরঞ্জাম:**

- Regulated DC Power Supply
- Current Limiting Resistor
- Digital Multimeter

Circuit-এ Current Limiting Resistor ব্যবহার করে Zener Diode-কে Reverse Bias করতে হবে। তারপর Zener-এর দুই প্রান্তের Voltage পরিমাপ করতে হবে।

![Zener Diode Reverse-Bias Test Circuit — DC Power Supply ও Current-Limiting Resistor সংযোগ](/images/volume-01/part-06/zener-test-circuit.svg)

> **সতর্কতা:** Zener-এর Rated Power এবং Maximum Current অতিক্রম করা যাবে না।

### ৭.৪ Fault

- Short Circuit
- Open Circuit
- Breakdown Voltage পরিবর্তিত হওয়া
- Leakage বৃদ্ধি

## 08. LED Testing

LED-এর পূর্ণরূপ **Light Emitting Diode**। এটি Electrical Energy-কে Light Energy-তে রূপান্তর করে।

![SMD LED Polarity — মাইক্রোস্কোপে D31 LED ও "+" পোলারিটি মার্কিং](/images/volume-01/part-06/smd-led-closeup.jpg)

![LED Forward Voltage & Polarity Guide — Red, Green, Blue ও White LED-এর V_F তুলনা](/images/volume-01/part-06/led-forward-voltage.svg)

### ৮.১ LED-এর Polarity

- **Anode** = Positive
- **Cathode** = Negative

### ৮.২ Multimeter দিয়ে পরীক্ষা

Multimeter Diode Mode-এ রাখুন।

Red Probe Anode-এ এবং Black Probe Cathode-এ ধরুন। LED-এর ধরন অনুযায়ী Forward Voltage দেখা যেতে পারে। কিছু LED-তে হালকা আলোও দেখা যায়।

### ৮.৩ সাধারণ Forward Voltage

| LED Type | আনুমানিক Forward Voltage |
|---|---|
| Red | `1.6V-2.2V` |
| Green | `1.8V-3.2V` |
| Blue | `2.5V-3.5V` |
| White | `2.5V-3.5V` |

> **নোট:** এগুলো সাধারণ ধারণা; প্রকৃত মান LED-এর Datasheet অনুযায়ী নির্ধারিত হবে।

### ৮.৪ LED Fault

- LED Open
- LED Short
- Light Output কমে যাওয়া
- Intermittent Connection

Laptop-এর Power Indicator, Charging Indicator এবং Keyboard Backlight Circuit-এ LED থাকতে পারে।

## 09. Transistor Testing

Transistor হলো Semiconductor Device, যা Switching এবং Amplification-এর কাজে ব্যবহার করা হয়।

BJT Transistor-এর প্রধান দুইটি ধরন:

- **NPN Transistor**
- **PNP Transistor**

![BC547 TO-92 BJT Transistors — ৩-পিনবিশিষ্ট Transistor প্যাকেজ পরিচিতি](/images/volume-01/part-06/bjt-transistor-packages.jpg)

![BJT Transistor Testing Guide — Diode Mode-এ NPN ও PNP জাংশন পরীক্ষা](/images/volume-01/part-06/bjt-testing-guide.svg)

![2N2222 Transistor Internal Die — একটি BJT Transistor-এর অভ্যন্তরীণ সিলিকন গঠন (ম্যাক্রো)](/images/volume-01/part-06/bjt-2n2222-macro.jpg)

### ৯.১ BJT-এর তিনটি Terminal

- Base (`B`)
- Collector (`C`)
- Emitter (`E`)

### ৯.২ NPN Transistor Testing

Multimeter Diode Mode-এ রাখুন।

সাধারণ NPN Transistor-এর Base হলো P-Type এবং Collector ও Emitter হলো N-Type।

**পরীক্ষা:**

1. Red Probe Base-এ রাখুন।
2. Black Probe Collector-এ ধরুন।
3. Forward Junction Reading দেখুন।
4. Black Probe Emitter-এ ধরুন।
5. আবার Forward Junction Reading দেখুন।

সাধারণত Silicon BJT-তে `0.5V-0.8V`-এর মতো Reading পাওয়া যেতে পারে। Probe উল্টালে সাধারণত `OL` দেখা উচিত।

### ৯.৩ PNP Transistor Testing

PNP Transistor-এর ক্ষেত্রে Probe-এর Polarity বিপরীত হবে।

1. Black Probe Base-এ রাখুন।
2. Red Probe Collector-এ ধরুন।
3. Red Probe Emitter-এ ধরুন।

### ৯.৪ Transistor Fault

- Base-Emitter Short
- Base-Collector Short
- Collector-Emitter Short
- Junction Open
- Gain কমে যাওয়া

> **গুরুত্বপূর্ণ:** এই পরীক্ষায় BJT-এর Junction প্রাথমিকভাবে পরীক্ষা করা যায়। Transistor-এর Gain, Switching Speed এবং সম্পূর্ণ Functional Condition নিশ্চিত করতে বিশেষ Tester বা Circuit Test প্রয়োজন হতে পারে।

## 10. MOSFET Testing

MOSFET হলো **Voltage-Controlled Semiconductor Switching Device**। Laptop ও Desktop Motherboard-এর Power Circuit-এ এটি ব্যাপকভাবে ব্যবহৃত হয়।

![SMD 8-Pin Power MOSFET — ল্যাপটপ মাদারবোর্ডের Alpha & Omega Power MOSFET](/images/volume-01/part-05/p-channel-mosfet.jpg)

![Through-Hole Power MOSFET — STMicroelectronics P40NF03L (TO-220) পিনআউট](/images/volume-01/part-06/smd-power-mosfet.jpg)

![Power MOSFET Package Comparison — IRF350, TO-220, TO-247, D2PAK ও SMD প্যাকেজসমূহ](/images/volume-01/part-06/through-hole-mosfet.jpg)

![MOSFET Testing Guide — Body Diode ও Gate Short পরীক্ষা এবং ESD সতর্কতা](/images/volume-01/part-06/mosfet-testing-guide.svg)

### ১০.১ MOSFET-এর তিনটি প্রধান Terminal

- Gate (`G`)
- Drain (`D`)
- Source (`S`)

কিছু MOSFET Package-এ অতিরিক্ত Pin থাকলেও সেগুলো একই Electrical Terminal-এর সঙ্গে যুক্ত থাকতে পারে।

### ১০.২ N-Channel MOSFET Testing

প্রথমে Datasheet থেকে Gate, Drain ও Source Pin শনাক্ত করুন।

**সাধারণ N-Channel MOSFET-এর Body Diode পরীক্ষা:**

1. Red Probe Source-এ।
2. Black Probe Drain-এ।
3. Diode Mode-এ Forward Reading পাওয়া যেতে পারে।
4. Probe উল্টালে সাধারণত `OL` দেখা যায়, যদি অন্য কোনো Path প্রভাব না ফেলে।

### ১০.৩ P-Channel MOSFET Testing

P-Channel MOSFET-এর Body Diode-এর দিক সাধারণত N-Channel-এর বিপরীত।

1. Red Probe Drain-এ।
2. Black Probe Source-এ।
3. সাধারণত Forward Reading পাওয়া যেতে পারে।

### ১০.৪ Gate Short পরীক্ষা

Gate ও Source-এর মধ্যে এবং Gate ও Drain-এর মধ্যে অস্বাভাবিক Low Resistance বা Short আছে কি না পরীক্ষা করুন।

তবে MOSFET-এর Internal Structure এবং Circuit Connection-এর কারণে Reading ভিন্ন হতে পারে।

### ১০.৫ MOSFET-এর Common Fault

- Drain-Source Short
- Gate-Source Short
- Gate-Drain Short
- Open MOSFET
- Excessive Leakage
- Switching Failure

### ১০.৬ Motherboard-এ MOSFET-এর ব্যবহার

- CPU VRM
- GPU Power Circuit
- Battery Charging Circuit
- DC Input Circuit
- Power Switching Circuit

> **বিশেষ সতর্কতা:** MOSFET-এর Gate-এ চার্জ জমে থাকতে পারে। পরীক্ষার আগে Datasheet অনুযায়ী Gate Discharge করার ব্যবস্থা নিশ্চিত করুন। Static Electricity থেকেও MOSFET ক্ষতিগ্রস্ত হতে পারে।

## 11. Fuse Testing

Fuse হলো একটি Safety Component। অতিরিক্ত Current প্রবাহিত হলে এর Internal Element বিচ্ছিন্ন হয়ে Circuit-এর Power Flow বন্ধ করে দেয়।

![SMD Fuse — PCB-তে বসানো X200 DZEZ Overcurrent Protection Fuse](/images/volume-01/part-06/smd-fuse-pcb.jpg)

### ১১.১ Fuse-এর কাজ

ধরুন, একটি Laptop-এর DC Input Circuit-এ Fuse ব্যবহার করা হয়েছে।

যদি কোনো কারণে অতিরিক্ত Current প্রবাহিত হয়, তাহলে Fuse Open হয়ে Circuit-কে বিচ্ছিন্ন করতে পারে।

### ১১.২ Multimeter দিয়ে Fuse পরীক্ষা

1. Motherboard-এর Power বিচ্ছিন্ন করুন।
2. Multimeter Continuity Mode-এ রাখুন।
3. Fuse-এর দুই প্রান্তে Probe ধরুন।
4. Reading পর্যবেক্ষণ করুন।

- স্বাভাবিক Fuse-এ সাধারণত খুব কম Resistance দেখা যাবে।
- Open Fuse-এ `OL` দেখা যেতে পারে।

### ১১.৩ Fuse Fault

- Open Fuse
- High Resistance
- Physical Damage
- Burnt Fuse

### ১১.৪ গুরুত্বপূর্ণ সতর্কতা

> **সতর্কতা:** Fuse বারবার পুড়ে গেলে শুধু Fuse পরিবর্তন করলেই সমস্যার সমাধান হবে না। প্রথমে জানতে হবে কেন অতিরিক্ত Current প্রবাহিত হচ্ছে।
>
> **সম্ভাব্য কারণ:**
> - Shorted MOSFET
> - Shorted Capacitor
> - Power Rail Short
> - Damaged IC
> - Input Circuit Fault
>
> কখনোই Fuse-এর পরিবর্তে সরাসরি Wire বা Solder Bridge ব্যবহার করবেন না।

## 12. Coil Testing

Electronics Repairing-এ Coil বলতে সাধারণত Inductive Winding বা Magnetic Component বোঝায়।

Coil এবং Inductor অনেক ক্ষেত্রে একই ধরনের Component বোঝাতে ব্যবহৃত হলেও সব Coil-এর নির্মাণ ও ব্যবহার এক নয়।

![Electronic Coils & Chokes — Toroid, Ferrite Core ও বিভিন্ন Inductive Component](/images/volume-01/part-06/electronic-coils-inductors.jpg)

### ১২.১ Coil-এর কাজ

- Magnetic Field তৈরি
- Energy Storage
- Filtering
- Noise Suppression
- Switching Power Supply Operation

### ১২.২ Coil পরীক্ষা

প্রথমে Multimeter Resistance Mode ব্যবহার করে Winding-এর Continuity পরীক্ষা করুন।

- **Low Resistance:** অনেক Coil-এর ক্ষেত্রে স্বাভাবিক।
- **`OL`:** Winding Open হতে পারে।
- **অস্বাভাবিক Resistance:** Winding বা Connection সমস্যা হতে পারে।

### ১২.৩ Coil-এর Advanced Testing

LCR Meter দিয়ে পরীক্ষা করা যায়:

- Inductance
- Resistance
- Quality Factor (`Q`)
- কিছু ক্ষেত্রে Equivalent Series Resistance

Shorted Turns শনাক্ত করতে সাধারণ Multimeter যথেষ্ট নয়।

### ১২.৪ Fault Symptoms

- Coil Overheating
- Winding Open
- Physical Damage
- Abnormal Noise
- Inductance পরিবর্তন

## 13. Crystal Oscillator Testing

Crystal Oscillator বা Quartz Crystal একটি নির্দিষ্ট Frequency তৈরি বা নিয়ন্ত্রণের কাজে ব্যবহৃত হয়।

Motherboard-এর বিভিন্ন Timing এবং Clock Circuit-এ এটি গুরুত্বপূর্ণ।

![40MHz SMD Crystal Oscillator — অভ্যন্তরীণ Quartz Plate ও ইলেকট্রোড গঠন (Decapped Macro)](/images/volume-01/part-06/crystal-oscillator-closeup.jpg)

![Oscilloscope Clock Measurement — Crystal/Oscillator সিগন্যালের ফ্রিকোয়েন্সি ও ওয়েভফর্ম পরীক্ষা](/images/volume-01/part-04/oscilloscope-frequency-measure.jpg)

### ১৩.১ Crystal-এর কাজ

Crystal-এর **Piezoelectric Effect**-এর মাধ্যমে নির্দিষ্ট Frequency-তে Mechanical Vibration তৈরি হয়।

Oscillator Circuit এই বৈশিষ্ট্য ব্যবহার করে Clock Signal তৈরি করে।

**সাধারণ উদাহরণ:**

- `32.768 kHz`
- `24 MHz`
- `25 MHz`
- `40 MHz`

### ১৩.২ Multimeter দিয়ে পরীক্ষা

Multimeter দিয়ে সাধারণত Crystal-এর প্রকৃত Oscillation যাচাই করা যায় না।

Continuity বা Resistance Measurement দিয়ে শুধু কিছু প্রাথমিক Electrical Condition বোঝা যেতে পারে।

### ১৩.৩ Oscilloscope দিয়ে পরীক্ষা

Oscilloscope ব্যবহার করে Crystal Oscillator-এর Output বা সংশ্লিষ্ট Clock Signal পর্যবেক্ষণ করা যায়।

তবে Probe-এর Capacitance Oscillator Circuit-কে প্রভাবিত করতে পারে। তাই উপযুক্ত High-Impedance Probe এবং সঠিক Measurement Technique ব্যবহার করতে হবে।

### ১৩.৪ Crystal Fault

- Oscillation বন্ধ
- Frequency অনিয়মিত
- Physical Damage
- Oscillator Circuit-এর Power বা Enable সমস্যা

### ১৩.৫ Practical Example

একটি Motherboard-এর Clock Circuit সঠিকভাবে কাজ না করলে সংশ্লিষ্ট Controller বা অন্যান্য Digital Circuit কাজ করতে ব্যর্থ হতে পারে।

তবে Clock না থাকলেই Crystal নষ্ট - এমন সিদ্ধান্ত নেওয়া যাবে না। Oscillator IC, Power Supply, Enable Signal এবং Load Capacitor-ও পরীক্ষা করতে হবে।

## 14. Continuity Test

Continuity Test হলো দুইটি Point-এর মধ্যে Electrical Connection আছে কি না যাচাই করার পদ্ধতি।

![Multimeter Continuity Test — টেস্ট প্রোব ও ডিসপ্লেতে OL (Open Circuit) রিডিং](/images/volume-01/part-06/multimeter-continuity-test.jpg)

### ১৪.১ Continuity Mode কীভাবে কাজ করে?

Multimeter দুইটি Point-এর মধ্যে Resistance পরীক্ষা করে। Resistance নির্দিষ্ট সীমার নিচে থাকলে সাধারণত Beep দেয়।

### ১৪.২ Continuity Test করার নিয়ম

1. Circuit-এর Power বিচ্ছিন্ন করুন।
2. Multimeter Continuity Mode-এ রাখুন।
3. দুইটি Probe একসঙ্গে ধরুন।
4. Beep হচ্ছে কি না পরীক্ষা করুন।
5. এবার PCB-এর দুইটি নির্দিষ্ট Point-এ Probe ধরুন।
6. Connection আছে কি না যাচাই করুন।

### ১৪.৩ কোথায় ব্যবহার হয়?

- Fuse পরীক্ষা
- PCB Track পরীক্ষা
- Connector Pin পরীক্ষা
- Cable Connection পরীক্ষা
- Solder Joint পরীক্ষা
- Ground Connection পরীক্ষা

### ১৪.৪ গুরুত্বপূর্ণ বিষয়

> **গুরুত্বপূর্ণ:** Continuity Beep মানেই দুইটি Point সরাসরি Shorted নয়। অনেক সময় Resistor, Inductor বা Semiconductor Path-এর মাধ্যমেও Beep হতে পারে। তাই Beep-এর পাশাপাশি Resistance Reading-ও পর্যবেক্ষণ করতে হবে।

## 15. Resistance Measurement

Resistance Measurement হলো Circuit-এর দুইটি Point-এর মধ্যে Electrical Resistance পরিমাপ করার পদ্ধতি।

### ১৫.১ Resistance-এর Unit

Resistance-এর মূল Unit হলো **Ohm (`Ω`)**।

এর বড় Unit:

- `1kΩ` = `1000Ω`
- `1MΩ` = `1,000,000Ω`

### ১৫.২ Multimeter দিয়ে Resistance Measurement

1. Power বিচ্ছিন্ন করুন।
2. Circuit-এ থাকা Capacitor Discharge হয়েছে কি না নিশ্চিত করুন।
3. Multimeter Resistance Mode-এ রাখুন।
4. Probe দুইটি Measurement Point-এ ধরুন।
5. Reading পর্যবেক্ষণ করুন।

### ১৫.৩ Resistance Reading বোঝা

| Reading | অর্থ |
|---|---|
| `0Ω`-এর কাছাকাছি | খুব কম Resistance |
| `10Ω` | 10 Ohm |
| `1kΩ` | 1000 Ohm |
| `100kΩ` | 100,000 Ohm |
| `OL` | Meter Range-এর বাইরে অথবা Open Circuit |

### ১৫.৪ Motherboard-এ Resistance Measurement

Laptop Motherboard-এ বিভিন্ন Power Rail-এর Resistance মাপা হয়।

যেমন:

- `3.3V` Rail
- `5V` Rail
- `19V` Input Rail
- CPU Core Rail
- GPU Core Rail

প্রতিটি Rail-এর Resistance একই হবে না। বিশেষ করে CPU ও GPU Core Rail-এ কম Resistance স্বাভাবিক হতে পারে।

### ১৫.৫ ভুল Diagnosis এড়ানো

কোনো Rail-এ `2Ω` Reading পেলেই সেটি Short Circuit - এমন সিদ্ধান্ত নেওয়া যাবে না।

কারণ:

- CPU Internal Circuit
- GPU Internal Circuit
- Parallel Capacitor
- Semiconductor Junction

এসবের কারণে Resistance কম হতে পারে।

সঠিক সিদ্ধান্তের জন্য Schematic, Boardview, Known-good Board এবং Rail-এর Design বিবেচনা করতে হবে।

## 16. Voltage Measurement

Voltage হলো Electrical Potential Difference। Motherboard-এর Power Supply ও বিভিন্ন Circuit ঠিকমতো কাজ করছে কি না তা বোঝার জন্য Voltage Measurement অত্যন্ত গুরুত্বপূর্ণ।

![DC Voltage Measurement — Digital Multimeter দিয়ে DC ভোল্টেজ পরীক্ষা](/images/volume-01/part-04/multimeter-dc-voltage-measure.jpg)

![Motherboard Power Rails & Relative Resistance — 19V থেকে CPU/GPU Core রেলের তুলনামূলক চার্ট](/images/volume-01/part-06/motherboard-voltage-rails.svg)

### ১৬.১ DC Voltage Measurement

Laptop Motherboard-এ সাধারণত DC Voltage Measurement বেশি ব্যবহৃত হয়।

**ধাপ:**

1. Multimeter-এ Black Probe `COM` Port-এ রাখুন।
2. Red Probe Voltage Port-এ রাখুন।
3. Multimeter DC Voltage Mode-এ রাখুন।
4. Black Probe Ground Point-এ ধরুন।
5. Red Probe নির্দিষ্ট Measurement Point-এ ধরুন।
6. Display-তে Voltage Reading দেখুন।

### ১৬.২ Common Motherboard Voltage

| Voltage Rail | সাধারণ ব্যবহার |
|---|---|
| `19V` | Laptop Adapter Input |
| `12V` | কিছু Desktop ও Peripheral Circuit |
| `5V` | USB ও বিভিন্ন Controller |
| `3.3V` | Logic ও Controller Circuit |
| `1.8V` | Memory ও Digital Logic-এর কিছু অংশ |
| `1.05V` | বিভিন্ন Chipset/Logic Rail |
| CPU Core Voltage | Processor Power |

> **নোট:** এগুলো সাধারণ উদাহরণ। প্রতিটি Motherboard-এর Voltage Design আলাদা হতে পারে।

### ১৬.৩ Voltage Measurement-এর ব্যবহার

ধরুন, Laptop Power On হচ্ছে না।

আপনি প্রথমে DC Input Connector-এ Voltage পরীক্ষা করলেন। এরপর Input Protection Circuit, MOSFET এবং Always-on Power Rail পর্যায়ক্রমে পরীক্ষা করবেন।

এভাবে Power Sequence অনুসরণ করে Fault Location সংকুচিত করা যায়।

### ১৬.৪ সতর্কতা

> **সতর্কতা:**
> - Live Circuit-এ Voltage Measurement করার সময় Probe যেন পাশের Pin Short না করে।
> - Multimeter-এর Lead সঠিক Port-এ আছে কি না নিশ্চিত করুন।
> - Voltage Measurement-এর সময় Current Port ব্যবহার করবেন না।
> - অজানা Test Point-এ অনুমান করে Probe ধরবেন না।
> - High Voltage বা AC Mains Circuit-এ কাজ করার জন্য উপযুক্ত প্রশিক্ষণ ও Safety Equipment আবশ্যক।

## 17. Short Circuit Detection

Short Circuit হলো এমন অবস্থা, যেখানে Circuit-এর দুইটি Point-এর মধ্যে অনাকাঙ্ক্ষিতভাবে খুব কম Resistance-এর Connection তৈরি হয়।

Laptop Motherboard Repairing-এর অন্যতম গুরুত্বপূর্ণ কাজ হলো **Short Circuit Detection**।

![Thermal Camera PCB Diagnosis — ইনফ্রারেড ক্যামেরায় PCB-এর অতিরিক্ত গরম অংশ (87.6°C) শনাক্তকরণ](/images/volume-01/part-06/thermal-camera-pcb.jpg)

![Current-Limited DC Power Supply — নিরাপদ কারেন্ট লিমিট দিয়ে শর্ট সার্কিট পরীক্ষা](/images/volume-01/part-03/dc-power-supply-testing.jpg)

![Normal vs Short vs Open Circuit — পাওয়ার রেলের তিনটি মূল ত্রুটি ও লক্ষণ](/images/volume-01/part-06/short-vs-open-circuit.svg)

### ১৭.১ Short Circuit কীভাবে হয়?

সাধারণ কারণ:

- Capacitor Short
- MOSFET Short
- Damaged IC
- PCB Damage
- Liquid Damage
- Solder Bridge
- Burnt Component

### ১৭.২ Multimeter দিয়ে Short Detection

1. Adapter এবং Battery বিচ্ছিন্ন করুন।
2. Motherboard-এর নির্দিষ্ট Power Rail শনাক্ত করুন।
3. Multimeter Resistance Mode-এ রাখুন।
4. Black Probe Ground-এ ধরুন।
5. Red Probe সংশ্লিষ্ট Power Rail-এ ধরুন।
6. Resistance Reading পর্যবেক্ষণ করুন।

### ১৭.৩ Short আছে কি না বোঝার উপায়

শুধু একটি Resistance Reading দিয়ে Short নিশ্চিত করা যাবে না। নিচের বিষয়গুলো বিবেচনা করুন:

- Rail-এর স্বাভাবিক Resistance কত?
- একই Model-এর Known-good Board-এ Reading কেমন?
- Schematic-এ কোন কোন Component ওই Rail-এ সংযুক্ত?
- Capacitor ও MOSFET-এর অবস্থার মধ্যে কোনো অস্বাভাবিকতা আছে কি?
- Rail-এর Voltage স্বাভাবিক অবস্থায় তৈরি হচ্ছে কি?

### ১৭.৪ Current-Limited DC Power Supply

কিছু ক্ষেত্রে Shorted Rail শনাক্ত করতে Current-Limited Bench Power Supply ব্যবহার করা হয়।

> **সতর্কতা:** Voltage Injection করার আগে অবশ্যই নিচের বিষয়গুলো নিশ্চিত করুন:
> - Rail-এর Nominal Voltage জানতে হবে।
> - সংশ্লিষ্ট Component-এর Voltage Rating জানতে হবে।
> - Power Injection Point নিশ্চিত করতে হবে।
> - নিরাপদ Current Limit নির্ধারণ করতে হবে।
> - সংশ্লিষ্ট Power Source বিচ্ছিন্ন করতে হবে।
> - CPU, GPU বা অন্যান্য Sensitive IC ক্ষতিগ্রস্ত হওয়ার ঝুঁকি বিবেচনা করতে হবে।
>
> অজানা Rail-এ কখনো অনুমান করে Voltage Injection করবেন না।

### ১৭.৫ Thermal Diagnosis

Shorted Component গরম হলে Thermal Camera অথবা উপযুক্ত Thermal Detection Method দিয়ে শনাক্ত করা যেতে পারে।

তবে শুধু গরম Component-ই Faulty - এমন সিদ্ধান্ত নেওয়া যাবে না। স্বাভাবিকভাবেও কিছু Component গরম হতে পারে।

## 18. Open Circuit Detection

Open Circuit হলো এমন অবস্থা, যেখানে Circuit-এর নির্দিষ্ট Electrical Path বিচ্ছিন্ন হয়ে যায়। এর ফলে প্রত্যাশিত Current প্রবাহিত হতে পারে না।

### ১৮.১ Open Circuit-এর কারণ

- Broken PCB Track
- Burnt Fuse
- Damaged Resistor
- Broken Solder Joint
- Corroded Connector
- Open Inductor
- Damaged Cable

### ১৮.২ Continuity দিয়ে Open Circuit পরীক্ষা

ধরুন, একটি Motherboard-এর নির্দিষ্ট Track Connector থেকে IC পর্যন্ত সংযুক্ত থাকার কথা।

আপনি Continuity Mode ব্যবহার করে:

1. প্রথমে Connector Pin পরীক্ষা করবেন।
2. এরপর Track-এর পরবর্তী Point পরীক্ষা করবেন।
3. তারপর IC-এর সংশ্লিষ্ট Pin পর্যন্ত Connection পরীক্ষা করবেন।

কোনো নির্দিষ্ট অংশে Connection বিচ্ছিন্ন হলে সেই অংশে Open Circuit থাকার সম্ভাবনা রয়েছে।

### ১৮.৩ Open Circuit-এর লক্ষণ

- নির্দিষ্ট Power Rail-এ Voltage না আসা
- Signal IC পর্যন্ত না পৌঁছানো
- Charging কাজ না করা
- USB Port কাজ না করা
- Keyboard বা Touchpad কাজ না করা

### ১৮.৪ Practical Example

ধরুন, একটি Laptop-এর Charging Circuit-এ Adapter Input Connector থেকে Charging IC পর্যন্ত একটি Track ক্ষতিগ্রস্ত হয়েছে।

ফলে Adapter Voltage Connector-এ উপস্থিত থাকলেও Charging IC-এর Input Pin পর্যন্ত পৌঁছাবে না।

এক্ষেত্রে Track Continuity এবং Voltage দুটোই পরীক্ষা করতে হবে।

## 19. In-Circuit ও Out-of-Circuit Testing

Component Testing-এর ক্ষেত্রে এই দুইটি পদ্ধতি অত্যন্ত গুরুত্বপূর্ণ।

### ১৯.১ In-Circuit Testing

যখন কোনো Component PCB থেকে না খুলে Circuit-এর মধ্যেই পরীক্ষা করা হয়, তখন সেটিকে **In-Circuit Testing** বলা হয়।

![In-Circuit Testing — সার্কিট থেকে কম্পোনেন্ট না খুলে Multimeter Probe দিয়ে পরীক্ষা](/images/volume-01/part-06/in-circuit-testing.jpg)

**সুবিধা:**

- Component খুলতে হয় না।
- সময় কম লাগে।
- প্রাথমিক Fault Diagnosis দ্রুত করা যায়।
- Motherboard-এর Track ও Connection সম্পর্কেও ধারণা পাওয়া যায়।

**অসুবিধা:**

- Parallel Component Reading-কে প্রভাবিত করতে পারে।
- Semiconductor-এর Internal Path Measurement-এ প্রভাব ফেলতে পারে।
- প্রকৃত Component Value পাওয়া নাও যেতে পারে।

**উদাহরণ:**

একটি Resistor Circuit-এর মধ্যে `10kΩ` হলেও Parallel Path-এর কারণে Multimeter-এ `5kΩ` দেখাতে পারে। এটি Resistor নষ্ট হওয়ার প্রমাণ নয়।

### ১৯.২ Out-of-Circuit Testing

যখন কোনো Component PCB থেকে সম্পূর্ণ আলাদা করে পরীক্ষা করা হয়, তখন সেটিকে **Out-of-Circuit Testing** বলা হয়।

![Out-of-Circuit Handling — Precision Tweezer দিয়ে SMD Component আলাদা ও পরীক্ষা](/images/volume-01/part-03/tweezer-smd-handling.jpg)

![In-Circuit vs Out-of-Circuit Testing — Parallel Path-এর কারণে 10kΩ রেজিস্টর কেন 5kΩ দেখায়](/images/volume-01/part-06/in-vs-out-circuit-testing.svg)

**সুবিধা:**

- Component-এর নিজস্ব Value তুলনামূলক নির্ভুলভাবে জানা যায়।
- Parallel Circuit-এর প্রভাব কমে যায়।
- Fault Confirmation সহজ হয়।

**অসুবিধা:**

- Component খুলতে হয়।
- অতিরিক্ত সময় লাগে।
- Improper Desoldering-এ PCB Pad ক্ষতিগ্রস্ত হতে পারে।

### ১৯.৩ কখন কোন পদ্ধতি ব্যবহার করবেন?

| পরিস্থিতি | পদ্ধতি |
|---|---|
| প্রাথমিক Resistor পরীক্ষা | In-Circuit |
| সন্দেহজনক Capacitor | প্রয়োজনে Out-of-Circuit |
| Fuse পরীক্ষা | In-Circuit প্রাথমিকভাবে |
| MOSFET Short সন্দেহ | In-Circuit প্রাথমিকভাবে |
| Parallel Path-এর কারণে ভুল Reading | Out-of-Circuit |
| Component-এর প্রকৃত Value নিশ্চিত করা | Out-of-Circuit |
| IC-এর কার্যক্ষমতা যাচাই | Circuit Functional Test |

> **মূলনীতি:** প্রথমে In-Circuit Testing করুন। ফলাফল সন্দেহজনক হলে প্রয়োজন অনুযায়ী Component আলাদা করে পরীক্ষা করুন।

## 20. Faulty Component Identification

এটি Part 06-এর সবচেয়ে গুরুত্বপূর্ণ বিষয়।

একজন Hardware Technician-এর কাজ শুধু Component পরীক্ষা করা নয়; বরং কোন Component-এর কারণে পুরো Circuit কাজ করছে না, সেটি সঠিকভাবে শনাক্ত করা।

### ২০.১ Faulty Component-এর সাধারণ লক্ষণ

| Component | সম্ভাব্য Fault |
|---|---|
| Resistor | Open, Burnt, Value Drift |
| Capacitor | Short, Leakage, High ESR |
| Inductor | Open Winding, Shorted Turns |
| Diode | Short, Open, Leakage |
| MOSFET | D-S Short, Gate Damage |
| Fuse | Open |
| Crystal | Oscillation Failure |
| IC | Internal Short, No Output, Functional Failure |

### ২০.২ Fault Diagnosis-এর ধাপ

ধরুন, একটি Laptop একেবারেই Power On হচ্ছে না। এখন একজন Technician হিসেবে আপনাকে ধাপে ধাপে কাজ করতে হবে।

![7-Step Laptop No-Power Fault Diagnosis Flowchart — ধাপে ধাপে ত্রুটি নির্ণয়ের প্রক্রিয়া](/images/volume-01/part-06/laptop-power-fault-flowchart.svg)

**ধাপ ১: Visual Inspection**

- পোড়া Component আছে কি না দেখুন।
- Liquid Damage আছে কি না দেখুন।
- Corrosion আছে কি না দেখুন।
- PCB Track ক্ষতিগ্রস্ত কি না দেখুন।

**ধাপ ২: Input Voltage পরীক্ষা**

- Adapter-এর Output Voltage পরীক্ষা করুন।
- DC Jack বা USB-C Input Connection পরীক্ষা করুন।
- Motherboard-এর Input Voltage পরীক্ষা করুন।

**ধাপ ৩: Fuse পরীক্ষা**

- Input Fuse-এর Continuity পরীক্ষা করুন।
- Fuse Open হলে কেন Open হয়েছে তা খুঁজুন।

**ধাপ ৪: MOSFET পরীক্ষা**

- Input MOSFET-এর Drain ও Source-এর অবস্থা পরীক্ষা করুন।
- Gate Signal প্রয়োজন অনুযায়ী পরীক্ষা করুন।
- Datasheet অনুযায়ী Pinout নিশ্চিত করুন।

**ধাপ ৫: Power Rail পরীক্ষা**

- `3.3V` ও `5V` Always-on Rail আছে কি না দেখুন।
- সংশ্লিষ্ট Rail-এর Resistance পরীক্ষা করুন।
- Short বা Open Circuit আছে কি না যাচাই করুন।

**ধাপ ৬: Controller ও IC পরীক্ষা**

- IC-এর Input Voltage আছে কি না দেখুন।
- Enable Signal আছে কি না পরীক্ষা করুন।
- Output Voltage তৈরি হচ্ছে কি না দেখুন।
- Clock বা Communication Signal প্রয়োজন অনুযায়ী পরীক্ষা করুন।

**ধাপ ৭: Fault Confirmation**

- যে Component-কে Faulty মনে হচ্ছে, সেটি Datasheet ও Circuit-এর প্রত্যাশিত আচরণের সঙ্গে মিলিয়ে যাচাই করুন।
- শুধু একটি অস্বাভাবিক Reading-এর ভিত্তিতে Component পরিবর্তন করবেন না।

### ২০.৩ Component পরিবর্তনের আগে যা নিশ্চিত করবেন

1. Component-এর Part Number সঠিক কি না।
2. Pinout মিলছে কি না।
3. Voltage Rating সঠিক কি না।
4. Current Rating যথেষ্ট কি না।
5. Power Rating সঠিক কি না।
6. Package ও Footprint মিলছে কি না।
7. Circuit-এর Function একই কি না।
8. Original Fault-এর মূল কারণ সমাধান হয়েছে কি না।

### ২০.৪ Practical Fault Diagnosis Exercise

**সমস্যা:** একটি Laptop Adapter সংযুক্ত করলে Motherboard-এ Power আসে না।

**আপনার কাজ:**

- Adapter Output Voltage পরীক্ষা করুন।
- DC Input Connector পরীক্ষা করুন।
- Input Fuse পরীক্ষা করুন।
- Input MOSFET পরীক্ষা করুন।
- Input Power Rail-এ Short আছে কি না পরীক্ষা করুন।
- Charging বা Power Controller-এর Input Voltage পরীক্ষা করুন।
- সংশ্লিষ্ট Power Rail-এর Output যাচাই করুন।

> **লক্ষ্য:** এখানে লক্ষ্য হচ্ছে আন্দাজে Component পরিবর্তন করা নয়; বরং Measurement-এর মাধ্যমে Fault-এর অবস্থান নির্ণয় করা।

## Part 06-এর Practical Laboratory Work

এই Part ভালোভাবে শেখার জন্য নিচের কাজগুলো বাস্তবে করতে হবে।

| নং | Practical Task | লক্ষ্য |
|---|---|---|
| ১ | ২০টি SMD Component শনাক্ত করা | Component Identification |
| ২ | Resistor-এর Value মাপা | Resistance Measurement |
| ৩ | বিভিন্ন Capacitor পরীক্ষা | Capacitance Testing |
| ৪ | Diode Forward ও Reverse Test | Diode Identification |
| ৫ | NPN ও PNP Transistor পরীক্ষা | BJT Testing |
| ৬ | N-Channel ও P-Channel MOSFET পরীক্ষা | MOSFET Testing |
| ৭ | Fuse পরীক্ষা | Continuity Testing |
| ৮ | Inductor ও Coil পরীক্ষা | Inductance Testing |
| ৯ | Crystal-এর Marking শনাক্ত করা | Frequency Identification |
| ১০ | Motherboard-এর Power Rail পরীক্ষা | Voltage Measurement |
| ১১ | PCB Track পরীক্ষা | Open Circuit Detection |
| ১২ | Power Rail Resistance পরীক্ষা | Short Circuit Diagnosis |
| ১৩ | In-Circuit ও Out-of-Circuit Reading তুলনা | Measurement Analysis |
| ১৪ | একটি Faulty Component শনাক্ত করা | Fault Diagnosis |
| ১৫ | Datasheet থেকে Component Specification বের করা | Datasheet Analysis |

## গুরুত্বপূর্ণ প্রশ্ন ও উত্তর

**১. Resistor পরীক্ষা করার জন্য কোন Mode ব্যবহার করতে হয়?**

> **উত্তর:** Resistance Mode।

**২. Diode পরীক্ষা করার জন্য কোন Mode ব্যবহার করা হয়?**

> **উত্তর:** Diode Mode।

**৩. Capacitor-এর ESR কী?**

> **উত্তর:** Equivalent Series Resistance। এটি Capacitor-এর অভ্যন্তরীণ Equivalent Series Resistance নির্দেশ করে।

**৪. Fuse ভালো থাকলে সাধারণত কী Reading পাওয়া যায়?**

> **উত্তর:** খুব কম Resistance অথবা Continuity Beep।

**৫. MOSFET-এর প্রধান তিনটি Pin কী?**

> **উত্তর:** Gate, Drain এবং Source।

**৬. NPN ও PNP Transistor-এর মধ্যে প্রধান পার্থক্য কী?**

> **উত্তর:** তাদের Semiconductor Structure, Biasing Polarity এবং Current Flow-এর দিক আলাদা।

**৭. Continuity Beep হলেই কি Short Circuit বোঝায়?**

> **উত্তর:** না। Low Resistance Connection থাকলেও Beep হতে পারে।

**৮. Multimeter দিয়ে Crystal-এর Frequency পরীক্ষা করা যায়?**

> **উত্তর:** সাধারণ Multimeter দিয়ে প্রকৃত Oscillation Frequency যাচাই করা যায় না। Oscilloscope বা উপযুক্ত Frequency Counter ব্যবহার করতে হয়।

**৯. In-Circuit Testing-এর প্রধান সমস্যা কী?**

> **উত্তর:** Parallel Circuit ও অন্যান্য Component-এর কারণে Measurement Reading পরিবর্তিত হতে পারে।

**১০. Out-of-Circuit Testing কখন প্রয়োজন হয়?**

> **উত্তর:** যখন In-Circuit Reading দিয়ে Component-এর প্রকৃত অবস্থা নিশ্চিত করা যাচ্ছে না।

**১১. একটি Power Rail-এর Resistance কম হলেই কি Short?**

> **উত্তর:** না। CPU ও GPU-এর মতো Semiconductor Load-এর কারণে স্বাভাবিকভাবেও Resistance কম হতে পারে।

**১২. Fuse বারবার পুড়ে গেলে কী করতে হবে?**

> **উত্তর:** Fuse-এর পরিবর্তে Wire ব্যবহার করা যাবে না। প্রথমে Overcurrent-এর মূল কারণ খুঁজে বের করতে হবে।

## Part 06 শেষে আপনার শেখার লক্ষ্য

এই Part সম্পন্ন করার পর আপনার নিচের দক্ষতাগুলো অর্জন করা উচিত:

- [ ] বিভিন্ন Electronic Component চেহারা ও Marking দেখে শনাক্ত করতে পারা।
- [ ] SMD Resistor Code পড়তে পারা।
- [ ] Multimeter দিয়ে Resistor, Diode, Fuse ও Transistor পরীক্ষা করতে পারা।
- [ ] Capacitor ও Inductor-এর প্রাথমিক এবং Advanced Testing সম্পর্কে জানা।
- [ ] MOSFET-এর Gate, Drain ও Source শনাক্ত করতে পারা।
- [ ] In-Circuit ও Out-of-Circuit Testing-এর পার্থক্য বোঝা।
- [ ] Motherboard-এর Voltage ও Resistance Measurement করতে পারা।
- [ ] Short Circuit ও Open Circuit-এর প্রাথমিক Diagnosis করতে পারা।
- [ ] Datasheet ও Boardview ব্যবহার করে Component যাচাই করতে পারা।
- [ ] Measurement-এর ভিত্তিতে Faulty Component শনাক্ত করতে পারা।

> **বিশেষ কথা:** এই Part-এর প্রতিটি Component-এর Testing Procedure বাস্তবে অনুশীলন করা জরুরি। শুধু Multimeter-এর Reading মুখস্থ করলে ভালো Technician হওয়া যায় না। কেন একটি Reading আসছে, Circuit-এর মধ্যে Component কীভাবে কাজ করছে এবং Reading অস্বাভাবিক হলে তার সম্ভাব্য কারণ কী - এসব বুঝতে পারাই আসল দক্ষতা।

> **Part 06 সম্পন্ন - Component Testing & Identification**
