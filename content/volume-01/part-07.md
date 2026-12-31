> **Volume 01:** Basic Electronics, Tools & Repairing Fundamentals | **Level:** Beginner to Intermediate | **Topic:** Basic Digital Electronics for Repairing

**কম্পিউটার ও ল্যাপটপ মাদারবোর্ড রিপেয়ারিংয়ের জন্য ডিজিটাল ইলেকট্রনিক্স**

কম্পিউটার ও ল্যাপটপ মাদারবোর্ড মূলত **Analog** এবং **Digital Electronics**-এর সমন্বয়ে তৈরি। এখানে Power Supply Circuit, Voltage Regulation, CPU, RAM, BIOS, Embedded Controller (`EC`), Super I/O এবং বিভিন্ন Controller IC একে অপরের সঙ্গে যোগাযোগ করে কাজ করে।

একজন Chip-Level Technician-এর জন্য Digital Electronics বোঝা অত্যন্ত গুরুত্বপূর্ণ। কারণ মাদারবোর্ডে অনেক সমস্যা শুধু Voltage-এর কারণে হয় না; অনেক সময় **Logic Signal**, **Clock Signal**, **Reset Signal** অথবা **Communication Signal** ঠিকমতো কাজ না করার কারণে পুরো সিস্টেম চালু হয় না।

উদাহরণ হিসেবে, একটি Laptop-এর `3.3V` ও `5V` Power Rail ঠিক আছে, কিন্তু Laptop Power On হচ্ছে না। এমন পরিস্থিতিতে Power Button Signal, EC, Clock এবং Reset Signal পরীক্ষা করতে হতে পারে।

এই Part-এ আমরা Digital Electronics-এর **১৭টি** গুরুত্বপূর্ণ বিষয় শিখব।

### Part 07-এর বিষয়বস্তু

| ক্রম | বিভাগ | বিষয়বস্তু |
|---|---|---|
| `01-02` | **Number Systems** | Binary ও Hexadecimal Number System, Conversion এবং BIOS/Hex Editor-এ ব্যবহার। |
| `03-06` | **Logic Gates & Analysis** | সাতটি প্রধান Logic Gate (`AND`, `OR`, `NOT`, `NAND`, `NOR`, `XOR`, `XNOR`) ও Truth Table। |
| `07-09` | **Logic Levels & Input Control** | Logic High/Low, `3.3V`/`5V`/`1.8V` Logic, Level Shifter এবং Pull-up/Pull-down Resistor। |
| `10-12` | **Timing, Reset & Digital IC** | Clock Signal, Frequency/Duty Cycle, Reset Signal ও Digital IC Identification/Testing। |
| `13-17` | **Sequential Logic & Bus Communication** | Flip-Flop, Latch, Register, Multiplexer (`MUX`) এবং `SPI`, `I²C` ও `UART` Bus Communication। |

## 01. Binary Number System

### ১.১ Binary Number System কী?

Binary Number System হলো এমন একটি Number System, যেখানে মাত্র দুটি Digit ব্যবহার করা হয়:

- `0`
- `1`

কম্পিউটার ও ডিজিটাল ইলেকট্রনিক্সের প্রায় সব ধরনের Data Processing এই Binary System-এর ওপর ভিত্তি করে পরিচালিত হয়।

আমরা সাধারণ জীবনে Decimal Number System ব্যবহার করি, যেখানে `0` থেকে `9` পর্যন্ত মোট ১০টি Digit রয়েছে। কিন্তু Digital Circuit সাধারণত দুটি Logic State ব্যবহার করে:

- **Logic `0`**
- **Logic `1`**

এই দুটি State-এর মাধ্যমে Computer Data সংরক্ষণ, প্রক্রিয়াকরণ এবং আদান-প্রদান করে।

### ১.২ Bit কী?

**Binary Digit**-এর সংক্ষিপ্ত রূপ হলো **Bit**।

একটি Bit-এর Value হতে পারে:

- `0`
- `1`

এটি কম্পিউটারের সবচেয়ে ছোট মৌলিক Digital Data Unit।

![Binary Number System — 8-Bit Byte গঠন, স্থানীয় মান (2⁷ থেকে 2⁰) ও Conversion ডায়াগ্রাম](/images/volume-01/part-07/binary-bit-byte-structure.svg)

### ১.৩ Byte কী?

**৮টি Bit** একসঙ্গে একটি **Byte** তৈরি করে।

**উদাহরণ:**

```text
01000001
```

এখানে মোট ৮টি Bit রয়েছে।

### ১.৪ Binary Number-এর স্থানীয় মান

Binary Number System-এর Base হলো `2`। ডান দিক থেকে প্রতিটি Position-এর মান:

| Position | Value |
|---|---|
| ১ম | `2⁰ = 1` |
| ২য় | `2¹ = 2` |
| ৩য় | `2² = 4` |
| ৪র্থ | `2³ = 8` |
| ৫ম | `2⁴ = 16` |
| ৬ষ্ঠ | `2⁵ = 32` |
| ৭ম | `2⁶ = 64` |
| ৮ম | `2⁷ = 128` |

### ১.৫ Binary থেকে Decimal Conversion

**উদাহরণ:** `Binary = 1010`

হিসাব:

```text
1 × 8 = 8
0 × 4 = 0
1 × 2 = 2
0 × 1 = 0
---------
মোট   = 10
```

সুতরাং:

```text
1010₂ = 10₁₀
```

আরেকটি উদাহরণ:

```text
1101₂ = 13₁₀
```

### ১.৬ Decimal থেকে Binary Conversion

ধরুন, Decimal Number হলো `10`।

`2` দিয়ে ভাগ করতে হবে এবং প্রতিবার Remainder লিখতে হবে।

| ভাগ | ভাগফল | Remainder |
|---|---|---|
| `10 ÷ 2` | `5` | `0` |
| `5 ÷ 2` | `2` | `1` |
| `2 ÷ 2` | `1` | `0` |
| `1 ÷ 2` | `0` | `1` |

নিচ থেকে ওপরের দিকে Remainder পড়লে পাওয়া যাবে:

```text
1010₂
```

অর্থাৎ:

```text
10₁₀ = 1010₂
```

### ১.৭ Computer Hardware-এ Binary-এর ব্যবহার

Binary Number System ব্যবহৃত হয়:

- CPU Data Processing
- RAM Data Storage
- BIOS ও Firmware
- Digital Logic Circuit
- Memory Addressing
- Communication Protocol
- Register Operation

> **প্র্যাকটিক্যাল কাজ:** `0` থেকে `20` পর্যন্ত Decimal Number-কে Binary-তে রূপান্তর করার অনুশীলন করুন।

## 02. Hexadecimal Number System

### ২.১ Hexadecimal কী?

Hexadecimal হলো **Base-16** Number System। এখানে মোট ১৬টি Symbol ব্যবহার করা হয়।

| Decimal | Hexadecimal |
|---|---|
| `0` | `0` |
| `1` | `1` |
| `2` | `2` |
| `3` | `3` |
| `4` | `4` |
| `5` | `5` |
| `6` | `6` |
| `7` | `7` |
| `8` | `8` |
| `9` | `9` |
| `10` | `A` |
| `11` | `B` |
| `12` | `C` |
| `13` | `D` |
| `14` | `E` |
| `15` | `F` |

### ২.২ Hexadecimal-এর Base

Hexadecimal-এর Base হলো `16`। এর স্থানীয় মান:

- `16⁰ = 1`
- `16¹ = 16`
- `16² = 256`
- `16³ = 4096`

### ২.৩ Hexadecimal থেকে Decimal Conversion

ধরুন: `2A`

এখানে:

```text
2 × 16 = 32
A = 10
10 × 1 = 10
-----------
মোট    = 42
```

সুতরাং:

```text
2A₁₆ = 42₁₀
```

### ২.৪ Decimal থেকে Hexadecimal Conversion

ধরুন Decimal Number হলো `42`।

| ভাগ | ভাগফল | Remainder |
|---|---|---|
| `42 ÷ 16` | `2` | `10` (`A`) |
| `2 ÷ 16` | `0` | `2` |

Remainder নিচ থেকে ওপরে পড়লে:

```text
2A₁₆
```

### ২.৫ Binary থেকে Hexadecimal Conversion

Binary-এর প্রতি **৪টি Bit**-কে একটি Hexadecimal Digit হিসেবে প্রকাশ করা যায়।

**উদাহরণ:**

```text
1010 1111

1010 = A
1111 = F
```

সুতরাং:

```text
10101111₂ = AF₁₆
```

![Hexadecimal System ও SPI BIOS Dump — 4-Bit Nibble Grouping এবং Hex Editor ভিউ](/images/volume-01/part-07/binary-hex-bios-dump.svg)

### ২.৬ Hardware Repairing-এ Hexadecimal-এর ব্যবহার

Hexadecimal খুব গুরুত্বপূর্ণ, বিশেষ করে:

- BIOS Programming
- BIOS Dump Analysis
- Hex Editor
- Memory Address
- Register Value
- Firmware Analysis
- Error Code Analysis
- SPI Flash Data

**উদাহরণ:** BIOS Chip থেকে Firmware Read করলে Hexadecimal Format-এ Data দেখা যায়। এখানে `FF`, `00`, `A5`, `3C` ইত্যাদি Value দেখা যেতে পারে।

### ২.৭ Hex Editor কী?

Hex Editor হলো এমন Software, যার মাধ্যমে Binary Data-কে Hexadecimal Format-এ দেখা এবং প্রয়োজনে Edit করা যায়।

**উদাহরণ:**

- HxD
- Hex Fiend
- ImHex

> **সতর্কতা:** BIOS Firmware Edit করার সময় Original Dump Backup রাখা জরুরি। ভুল Data Write করলে Motherboard Boot Failure হতে পারে।

![Winbond 25Q32BVSIG SPI Flash BIOS Chip — Laptop Motherboard-এ আসল ৮-পিন SOIC BIOS চিপ](/images/volume-01/part-07/spi-bios-flash-winbond.jpg)

## 03. Logic Gates

### ৩.১ Logic Gate কী?

Logic Gate হলো Digital Electronic Circuit-এর মৌলিক **Building Block**।

এটি এক বা একাধিক Input গ্রহণ করে নির্দিষ্ট Logical Rule অনুযায়ী Output তৈরি করে।

সাধারণত Logic Gate-এর Input ও Output দুইটি State-এ কাজ করে:

- `0` = Logic Low
- `1` = Logic High

**উদাহরণ:** একটি `AND` Gate-এর দুটি Input যদি `1` হয়, তাহলে Output হবে `1`। কিন্তু যেকোনো একটি Input `0` হলে Output হবে `0`।

### ৩.২ Logic Gate-এর প্রধান ধরন

প্রধান Logic Gate সাতটি:

1. `AND` Gate
2. `OR` Gate
3. `NOT` Gate
4. `NAND` Gate
5. `NOR` Gate
6. `XOR` Gate
7. `XNOR` Gate

![Logic Gates Symbols — ৭টি প্রধান Logic Gate-এর ANSI প্রতীক ও Boolean সমীকরণ](/images/volume-01/part-07/logic-gates-symbols.svg)

### ৩.৩ Logic Gate কোথায় ব্যবহৃত হয়?

- CPU
- Chipset
- Memory Controller
- Digital IC
- Embedded Controller
- Keyboard Controller
- Power Sequencing Circuit
- Reset ও Enable Logic

অনেক Logic Gate আলাদা IC হিসেবে থাকে, আবার অনেক সময় বড় IC-এর অভ্যন্তরে অসংখ্য Logic Gate একসঙ্গে কাজ করে।

## 04. AND, OR, NOT Gate

### ৪.১ AND Gate

`AND` Gate-এর Output `1` হবে তখনই, যখন **সব Input `1`** হবে।

দুইটি Input `A` ও `B` হলে:

```text
Y = A · B
```

**Truth Table:**

| A | B | Output (`Y`) |
|---|---|---|
| `0` | `0` | `0` |
| `0` | `1` | `0` |
| `1` | `0` | `0` |
| `1` | `1` | `1` |

> **Practical Example:** ধরুন, একটি Circuit চালু হতে দুটি Enable Condition পূরণ হওয়া দরকার। `A` = Power Good এবং `B` = Enable Signal। দুটি Signal High হলেই `AND` Gate Output High হবে।

### ৪.২ OR Gate

`OR` Gate-এর **যেকোনো একটি Input `1`** হলেই Output `1` হবে।

```text
Y = A + B
```

**Truth Table:**

| A | B | Output (`Y`) |
|---|---|---|
| `0` | `0` | `0` |
| `0` | `1` | `1` |
| `1` | `0` | `1` |
| `1` | `1` | `1` |

> **Practical Example:** একটি Circuit-এর দুটি আলাদা Condition-এর যেকোনো একটি পূরণ হলেই একটি Control Signal Active হতে পারে।

### ৪.৩ NOT Gate

`NOT` Gate Input-এর বিপরীত Output দেয়। একে **Inverter**-ও বলা হয়।

```text
Y = Ā   (বা A' / NOT A)
```

**Truth Table:**

| A | Output (`Y`) |
|---|---|
| `0` | `1` |
| `1` | `0` |

> **Practical Example:** কোনো Signal Active Low হলে Inverter ব্যবহার করে সেটিকে Active High Logic-এ রূপান্তর করা যেতে পারে।

### ৪.৪ বাস্তব ব্যবহারের গুরুত্ব

মাদারবোর্ডে Power Enable, Reset, Protection এবং Control Signal তৈরিতে এই Logic Function ব্যবহার হতে পারে।

তবে বাস্তবে সব Logic Operation আলাদা Gate IC দিয়ে করা হয় না। অনেক IC-এর অভ্যন্তরেই এসব Logic Function তৈরি থাকে।

## 05. NAND, NOR, XOR, XNOR Gate

এই চারটি Gate Digital Electronics-এর গুরুত্বপূর্ণ অংশ।

![Logic Gate Truth Table Matrix — সবগুলো 2-Input Gate-এর তুলনা ও বাস্তব Motherboard Enable উদাহরণ](/images/volume-01/part-07/logic-gates-truth-tables.svg)

### ৫.১ NAND Gate

`NAND` Gate হলো `AND` Gate-এর বিপরীত Output।

```text
Y = (A · B)'   [NOT(A · B)]
```

**Truth Table:**

| A | B | Output (`Y`) |
|---|---|---|
| `0` | `0` | `1` |
| `0` | `1` | `1` |
| `1` | `0` | `1` |
| `1` | `1` | `0` |

`NAND` Gate-কে **Universal Gate** বলা হয়। কারণ শুধুমাত্র `NAND` Gate ব্যবহার করেই অন্যান্য মৌলিক Logic Function তৈরি করা সম্ভব।

### ৫.২ NOR Gate

`NOR` Gate হলো `OR` Gate-এর বিপরীত Output।

```text
Y = (A + B)'   [NOT(A + B)]
```

**Truth Table:**

| A | B | Output (`Y`) |
|---|---|---|
| `0` | `0` | `1` |
| `0` | `1` | `0` |
| `1` | `0` | `0` |
| `1` | `1` | `0` |

`NOR` Gate-ও একটি **Universal Gate**।

### ৫.৩ XOR Gate

`XOR`-এর পূর্ণরূপ **Exclusive OR**। দুইটি Input **ভিন্ন** হলে Output `1` হয়।

```text
Y = A ⊕ B
```

**Truth Table:**

| A | B | Output (`Y`) |
|---|---|---|
| `0` | `0` | `0` |
| `0` | `1` | `1` |
| `1` | `0` | `1` |
| `1` | `1` | `0` |

**`XOR` Gate ব্যবহৃত হয়:**

- Binary Addition
- Parity Generation
- Error Detection
- Digital Comparison

### ৫.৪ XNOR Gate

`XNOR` হলো `XOR`-এর বিপরীত। দুইটি Input **একই** হলে Output `1` হয়।

```text
Y = (A ⊕ B)'   [NOT(A ⊕ B)]
```

**Truth Table:**

| A | B | Output (`Y`) |
|---|---|---|
| `0` | `0` | `1` |
| `0` | `1` | `0` |
| `1` | `0` | `0` |
| `1` | `1` | `1` |

`XNOR` Gate ব্যবহার করা হয় **Equality Detection** এবং **Digital Comparison**-এর কাজে।

## 06. Truth Table

### ৬.১ Truth Table কী?

Truth Table হলো এমন একটি Table, যেখানে কোনো Logic Circuit-এর সব সম্ভাব্য Input Combination এবং তাদের সংশ্লিষ্ট Output দেখানো হয়। এটি ব্যবহার করে Logic Circuit-এর কার্যপ্রণালি বোঝা যায়।

### ৬.২ Truth Table কেন গুরুত্বপূর্ণ?

- Logic Gate-এর Output বোঝা।
- Circuit Design যাচাই করা।
- Digital IC-এর Function বোঝা।
- Logic Error শনাক্ত করা।
- Digital Circuit Analysis করা।

### ৬.৩ দুইটি Input-এর Truth Table

দুইটি Input থাকলে মোট সম্ভাব্য Combination:

```text
2² = 4
```

| A | B |
|---|---|
| `0` | `0` |
| `0` | `1` |
| `1` | `0` |
| `1` | `1` |

### ৬.৪ তিনটি Input-এর Truth Table

তিনটি Input থাকলে মোট সম্ভাব্য Combination:

```text
2³ = 8
```

| A | B | C |
|---|---|---|
| `0` | `0` | `0` |
| `0` | `0` | `1` |
| `0` | `1` | `0` |
| `0` | `1` | `1` |
| `1` | `0` | `0` |
| `1` | `0` | `1` |
| `1` | `1` | `0` |
| `1` | `1` | `1` |

### ৬.৫ Practical Example

ধরুন, একটি Circuit-এর Output High হবে যখন `A` এবং `B` উভয়ই High থাকবে। তাহলে এটি `AND` Gate-এর Truth Table অনুসরণ করবে। এভাবে Schematic Diagram দেখে Logic Function বোঝা যায়।

## 07. Logic High ও Logic Low

### ৭.১ Logic High কী?

Digital Circuit-এ কোনো Signal নির্দিষ্ট High Voltage Range-এর মধ্যে থাকলে সেটিকে **Logic High** বলা হয়। সাধারণত Logic High-কে Binary `1` হিসেবে প্রকাশ করা হয়।

### ৭.২ Logic Low কী?

কোনো Signal নির্দিষ্ট Low Voltage Range-এর মধ্যে থাকলে সেটিকে **Logic Low** বলা হয়। সাধারণত Logic Low-কে Binary `0` হিসেবে প্রকাশ করা হয়।

### ৭.৩ Logic High ও Low-এর Voltage

Logic High এবং Logic Low-এর Voltage নির্ভর করে IC-এর Logic Family ও Datasheet-এর ওপর।

| Logic Supply | Logic Low | Logic High |
|---|---|---|
| `3.3V` Logic | সাধারণত `0V`-এর কাছাকাছি | সাধারণত `3.3V`-এর কাছাকাছি |
| `5V` Logic | সাধারণত `0V`-এর কাছাকাছি | সাধারণত `5V`-এর কাছাকাছি |
| `1.8V` Logic | সাধারণত `0V`-এর কাছাকাছি | সাধারণত `1.8V`-এর কাছাকাছি |

> **নোট:** এগুলো ধারণাগত উদাহরণ। প্রতিটি Logic IC-এর Input High ও Input Low Threshold আলাদা হতে পারে।

### ৭.৪ High মানেই Supply Voltage-এর সমান নয়

এটি খুব গুরুত্বপূর্ণ।

ধরুন, একটি `3.3V` Logic IC-এর Input High Threshold `2.0V`। তাহলে `2.5V` Signal-ও Logic High হিসেবে শনাক্ত হতে পারে। আবার অন্য IC-এর ক্ষেত্রে Threshold আলাদা হতে পারে।

### ৭.৫ Floating Input

যখন কোনো Digital Input নির্দিষ্ট Logic High বা Logic Low অবস্থায় নিশ্চিতভাবে থাকে না, তখন তাকে **Floating Input** বলা হয়।

**Floating Input-এর কারণে:**

- Random Logic State তৈরি হতে পারে।
- Circuit অস্থিতিশীল হতে পারে।
- Noise-এর কারণে ভুল Trigger হতে পারে।

এই সমস্যা সমাধানে অনেক সময় **Pull-up** বা **Pull-down Resistor** ব্যবহার করা হয়।

## 08. 3.3V, 5V ও 1.8V Logic

কম্পিউটার ও ল্যাপটপ মাদারবোর্ডে বিভিন্ন Voltage Level-এর Digital Signal ব্যবহৃত হয়। সব Digital IC একই Voltage-এ কাজ করে না।

![Digital Logic Voltage Levels — 5V, 3.3V ও 1.8V Threshold Band এবং Level Shifter Compatibility](/images/volume-01/part-07/logic-voltage-levels.svg)

### ৮.১ 3.3V Logic

`3.3V` Logic অনেক ধরনের Controller ও Digital Interface-এ ব্যবহৃত হয়।

**উদাহরণ:**

- কিছু GPIO
- কিছু Embedded Controller Interface
- কিছু SPI Flash Interface
- বিভিন্ন Control Signal

### ৮.২ 5V Logic

`5V` Logic পুরোনো Digital Circuit এবং কিছু Interface-এ ব্যবহৃত হয়।

**উদাহরণ:**

- পুরোনো TTL Circuit
- কিছু Peripheral Interface
- কিছু Controller Circuit

তবে আধুনিক Laptop Motherboard-এ `5V` Logic সব জায়গায় ব্যবহৃত হয় না।

### ৮.৩ 1.8V Logic

আধুনিক Digital IC এবং বিভিন্ন Low-Voltage Interface-এ `1.8V` Logic ব্যবহৃত হয়।

**উদাহরণ:**

- কিছু Memory Interface
- কিছু Controller Signal
- কিছু Internal Communication Circuit

### ৮.৪ Voltage Level Compatibility

> **সতর্কতা:** একটি গুরুত্বপূর্ণ বিষয় হলো, `3.3V` Output সরাসরি `1.8V` Input-এ সংযুক্ত করা সবসময় নিরাপদ নয়। কারণ:
> - Input Maximum Voltage অতিক্রম হতে পারে।
> - IC Damage হতে পারে।
> - Logic Threshold-এর সমস্যা হতে পারে।

এক্ষেত্রে **Level Shifter** বা **Voltage Translator** ব্যবহার করা হয়।

### ৮.৫ Level Shifter কী?

Level Shifter হলো এমন Circuit বা IC, যা একটি Logic Voltage Level-কে অন্য Logic Voltage Level-এ রূপান্তর করে।

**উদাহরণ:** `3.3V` Logic Signal থেকে `1.8V` Logic Signal তৈরি করা।

### ৮.৬ Repairing-এর সময় কী পরীক্ষা করবেন?

ধরুন, একটি `1.8V` Logic IC-এর Input Pin-এ `3.3V` চলে এসেছে। এতে IC ক্ষতিগ্রস্ত হওয়ার সম্ভাবনা রয়েছে।

**তাই পরীক্ষা করুন:**

1. IC-এর Supply Voltage।
2. Input Signal Voltage।
3. Datasheet-এর Absolute Maximum Rating।
4. Logic High ও Low Threshold।
5. Level Shifter থাকলে তার Input ও Output।

## 09. Pull-up ও Pull-down Resistor

Pull-up এবং Pull-down Resistor Digital Electronics-এর অত্যন্ত গুরুত্বপূর্ণ অংশ। এগুলো Digital Input-কে একটি নির্দিষ্ট **Default Logic State**-এ ধরে রাখতে সাহায্য করে।

![Pull-up ও Pull-down Resistor Circuit — Digital Input Control-এর সংযোগ ডায়াগ্রাম](/images/volume-01/part-07/pullup-pulldown-circuit.svg)

### ৯.১ Pull-up Resistor কী?

Pull-up Resistor হলো এমন Resistor, যা একটি Signal Line-কে **Positive Supply Voltage**-এর সঙ্গে সংযুক্ত করে। এর মাধ্যমে Signal Default অবস্থায় **Logic High** থাকে।

**উদাহরণ:** একটি Input Pin-এর সঙ্গে `10kΩ` Resistor যুক্ত করে `3.3V` Supply-তে সংযুক্ত করা হলো। তাহলে Input Pin সাধারণত High অবস্থায় থাকবে, যদি অন্য কোনো Circuit এটিকে Low না করে।

### ৯.২ Pull-down Resistor কী?

Pull-down Resistor একটি Signal Line-কে **Ground**-এর সঙ্গে সংযুক্ত করে। এর মাধ্যমে Signal Default অবস্থায় **Logic Low** থাকে।

### ৯.৩ Pull-up ও Pull-down-এর পার্থক্য

| বিষয় | Pull-up | Pull-down |
|---|---|---|
| সংযোগ | Positive Supply | Ground |
| Default State | Logic High | Logic Low |
| উদ্দেশ্য | High State নিশ্চিত করা | Low State নিশ্চিত করা |

### ৯.৪ Pull-up Resistor কোথায় ব্যবহার হয়?

- `I²C` Communication
- Open-Drain Output
- Reset Line
- Control Signal
- Digital Input

### ৯.৫ Pull-down Resistor কোথায় ব্যবহার হয়?

- MOSFET Gate Control
- Digital Input
- Enable Signal
- Switching Circuit

### ৯.৬ Pull-up Resistor-এর Value

সাধারণত `4.7kΩ`, `10kΩ` বা অন্য Value ব্যবহার হতে পারে।

কিন্তু Resistor-এর Value নির্ভর করে:

- Circuit Voltage
- Input Leakage Current
- Signal Speed
- Bus Capacitance
- Power Consumption

বিশেষ করে `I²C` Bus-এ Pull-up Resistor-এর Value Bus Speed এবং Capacitance অনুযায়ী নির্বাচন করতে হয়।

### ৯.৭ Pull-up বা Pull-down Fault-এর লক্ষণ

- Signal Floating
- Power Button কাজ না করা
- Reset Signal অস্থিতিশীল হওয়া
- Communication Failure
- Random Logic State

## 10. Clock Signal

### ১০.১ Clock Signal কী?

Clock Signal হলো নির্দিষ্ট সময়ের ব্যবধানে পরিবর্তিত হওয়া একটি **Periodic Digital Signal**। Digital Circuit-এর বিভিন্ন Operation নির্দিষ্ট Timing অনুযায়ী পরিচালনা করতে Clock Signal ব্যবহৃত হয়।

![Clock Signal Waveform — High, Low, Period, Frequency ও Duty Cycle-এর গঠন](/images/volume-01/part-07/clock-signal-waveform.svg)

### ১০.২ Clock Signal-এর গঠন

একটি সাধারণ Clock Signal-এ দুটি প্রধান State থাকে:

- **High**
- **Low**

এই State দুটি নির্দিষ্ট সময় পরপর পরিবর্তিত হয়।

### ১০.৩ Frequency কী?

এক সেকেন্ডে Clock Signal কতবার সম্পূর্ণ Cycle সম্পন্ন করে, সেটিকে **Frequency** বলা হয়। এর Unit হলো **Hertz (`Hz`)**।

**উদাহরণ:**

- `1 Hz` = প্রতি সেকেন্ডে ১টি Cycle
- `1 kHz` = প্রতি সেকেন্ডে ১,০০০টি Cycle
- `1 MHz` = প্রতি সেকেন্ডে ১০ লক্ষ Cycle
- `100 MHz` = প্রতি সেকেন্ডে ১০ কোটি Cycle

### ১০.৪ Period কী?

একটি সম্পূর্ণ Clock Cycle শেষ হতে যে সময় লাগে, সেটি **Period**।

Frequency এবং Period-এর সম্পর্ক:

```text
T = 1 / f
```

এখানে:

- `T` = Period
- `f` = Frequency

### ১০.৫ Duty Cycle কী?

একটি Clock Signal-এর মোট Period-এর মধ্যে কত শতাংশ সময় Signal High থাকে, তাকে **Duty Cycle** বলা হয়।

**উদাহরণ:** যদি Signal অর্ধেক সময় High এবং অর্ধেক সময় Low থাকে, তাহলে Duty Cycle `50%`।

### ১০.৬ Clock Signal কোথায় ব্যবহৃত হয়?

- CPU
- RAM
- Chipset
- Embedded Controller
- SPI Communication
- I²C Communication
- USB ও অন্যান্য Digital Interface

### ১০.৭ Clock Signal পরীক্ষা

Clock Signal পরীক্ষা করতে সাধারণত **Oscilloscope** ব্যবহার করা হয়।

**প্রাথমিকভাবে দেখতে হবে:**

- Frequency
- Amplitude
- Waveform
- Signal Stability
- Clock উপস্থিত আছে কি না

![40MHz HCMOS SMD Crystal Oscillator — Clock Signal তৈরির আসল SMD Oscillator কম্পোনেন্ট](/images/volume-01/part-07/crystal-oscillator-40mhz.jpg)

![Digital Oscilloscope (Rigol DS1052E) — Clock Signal ও Frequency পর্যবেক্ষণের যন্ত্র](/images/volume-01/part-07/oscilloscope-clock-measure.jpg)

### ১০.৮ Clock না থাকলে কী সমস্যা হয়?

- CPU কাজ শুরু করতে পারে না।
- Controller Communication ব্যর্থ হতে পারে।
- Memory Initialization ব্যর্থ হতে পারে।
- Digital Circuit সঠিক Timing পায় না।

> **নোট:** Clock না থাকলেই Crystal নষ্ট ধরে নেওয়া যাবে না। Power, Enable, Oscillator IC এবং Clock Distribution Circuit-ও পরীক্ষা করতে হবে।

## 11. Reset Signal

### ১১.১ Reset Signal কী?

Reset Signal হলো এমন একটি Digital Control Signal, যা কোনো IC বা Digital System-কে নির্দিষ্ট **Initial State**-এ ফিরিয়ে আনে। কম্পিউটারের বিভিন্ন Controller, CPU এবং Peripheral Circuit-এ Reset Signal ব্যবহার করা হয়।

### ১১.২ Reset কেন প্রয়োজন?

ধরুন, একটি Digital IC চালু হয়েছে। কিন্তু এর অভ্যন্তরীণ Register বা State সঠিকভাবে Initialize হয়নি। Reset Signal-এর মাধ্যমে IC-কে নির্ধারিত Initial Condition-এ আনা যায়।

### ১১.৩ Active High ও Active Low Reset

Reset Signal দুই ধরনের হতে পারে:

- **Active High Reset:** Signal High হলে Reset কার্যকর হয়।
- **Active Low Reset:** Signal Low হলে Reset কার্যকর হয়।

Active Low Signal-এর নামের শেষে অনেক সময় নিচের চিহ্ন ব্যবহার করা হয়:

- `_N`
- `#`
- `/RESET`

**উদাহরণ:** `RESET_N` - এখানে `_N` বোঝায় Signalটি **Active Low**।

### ১১.৪ Reset Signal-এর সাধারণ বৈশিষ্ট্য

অনেক Circuit-এ Power On হওয়ার পর Reset কিছু সময় Active থাকে। Power ও Clock স্থিতিশীল হলে Reset Release করা হয়। তবে নির্দিষ্ট Timing IC-এর Datasheet ও Circuit Design অনুযায়ী ভিন্ন হতে পারে।

![Reset Signal Timing Sequence — Power Ramp, Clock Stabilization ও Active Low RESET_N Release](/images/volume-01/part-07/reset-signal-timing.svg)

### ১১.৫ Reset Signal পরীক্ষা

Oscilloscope দিয়ে Reset Signal-এর Timing পর্যবেক্ষণ করা যায়।

> **নোট:** Multimeter দিয়ে শুধু Static Voltage দেখা যেতে পারে; দ্রুত পরিবর্তনশীল Reset Timing বোঝার জন্য এটি যথেষ্ট নয়।

### ১১.৬ Reset Fault-এর লক্ষণ

- Laptop Boot না হওয়া
- CPU Initialization Failure
- Controller কাজ না করা
- System বারবার Restart হওয়া
- POST Failure

### ১১.৭ Practical Example

একটি Laptop-এর EC সঠিক Power পেলেও Reset Signal Release না হলে EC স্বাভাবিকভাবে কাজ শুরু করতে নাও পারে।

**এক্ষেত্রে পরীক্ষা করতে হবে:**

1. EC Supply Voltage।
2. Reset Input।
3. Clock Signal।
4. সংশ্লিষ্ট Reset Controller।
5. Reset Line-এর Pull-up বা Pull-down Circuit।

## 12. Digital IC

### ১২.১ Digital IC কী?

Digital Integrated Circuit হলো এমন একটি Semiconductor Chip, যার অভ্যন্তরে Digital Logic Circuit তৈরি করা থাকে। এগুলো Binary Logic ব্যবহার করে Data Processing, Control এবং Communication-এর কাজ করে।

![Digital Logic IC (74LS08) — Quad 2-Input AND Gate IC প্যাকেজ](/images/volume-01/part-07/digital-logic-ic-74ls08.jpg)

![Laptop Motherboard (MacBook Pro A1278) — PCB-তে বিভিন্ন Digital Controller ও Logic IC-এর অবস্থান](/images/volume-01/part-07/motherboard-digital-overview.jpg)

![Embedded Controller IC (ENE KB9012QF) — Laptop Motherboard-এর আসল LQFP প্যাকেজ কন্ট্রোলার চিপ](/images/volume-01/part-07/embedded-controller-lqfp.jpg)

![IC Package Types — DIP, SOIC, TSSOP, QFN, BGA ও LQFP প্যাকেজের তুলনামূলক ডায়াগ্রাম](/images/volume-01/part-07/ic-package-types.svg)

### ১২.২ Digital IC-এর ধরন

Digital IC-এর কয়েকটি গুরুত্বপূর্ণ ধরন:

- Logic Gate IC
- Flip-Flop IC
- Counter IC
- Multiplexer IC
- Register IC
- Memory IC
- Microcontroller
- Interface Controller

### ১২.৩ IC Package

Digital IC বিভিন্ন Package-এ পাওয়া যায়:

| Package | বৈশিষ্ট্য |
|---|---|
| `DIP` | দুই পাশে Through-hole Pin |
| `SOIC` | দুই পাশে Surface Mount Pin |
| `TSSOP` | ছোট Pitch-এর Surface Mount Package |
| `QFN` | নিচে Pad, পাশে বা নিচে Exposed Connection |
| `BGA` | নিচে Ball Grid Array |
| `LQFP` | চার পাশে Pin |

### ১২.৪ Digital IC শনাক্তকরণ

IC শনাক্ত করার জন্য:

1. IC-এর Marking পড়ুন।
2. Part Number সংগ্রহ করুন।
3. Datasheet খুঁজুন।
4. Pinout দেখুন।
5. Supply Voltage যাচাই করুন।
6. Input ও Output Pin চিহ্নিত করুন।

### ১২.৫ Digital IC পরীক্ষা

একটি Digital IC শুধু Multimeter দিয়ে সম্পূর্ণভাবে পরীক্ষা করা যায় না।

**প্রাথমিকভাবে পরীক্ষা করতে হবে:**

- `VCC` Supply
- Ground
- Input Signal
- Output Signal
- Enable Signal
- Reset Signal
- Clock Signal

প্রয়োজনে **Oscilloscope** ও **Logic Analyzer** ব্যবহার করতে হবে।

## 13. Flip-Flop

### ১৩.১ Flip-Flop কী?

Flip-Flop হলো একটি **Sequential Logic Circuit**, যা সাধারণত **১ Bit** Digital Data সংরক্ষণ করতে পারে। এটি Input অনুযায়ী Output পরিবর্তন করে এবং নির্দিষ্ট অবস্থায় Data ধরে রাখে।

### ১৩.২ Flip-Flop-এর কাজ

- Data Storage
- State Storage
- Register তৈরি
- Counter তৈরি
- Timing Control
- Digital Sequencing

### ১৩.৩ Flip-Flop-এর প্রধান ধরন

1. `SR` Flip-Flop
2. `JK` Flip-Flop
3. `D` Flip-Flop
4. `T` Flip-Flop

### ১৩.৪ SR Flip-Flop

`SR`-এর পূর্ণরূপ **Set-Reset**। এখানে দুটি Input থাকে:

- `S` = Set
- `R` = Reset

একটি সাধারণ Active-High NOR-Based SR Latch-এর আচরণ:

| S | R | Q (পরবর্তী অবস্থা) |
|---|---|---|
| `0` | `0` | আগের অবস্থা ধরে রাখে |
| `0` | `1` | `0` |
| `1` | `0` | `1` |
| `1` | `1` | Invalid |

### ১৩.৫ D Flip-Flop

`D` Flip-Flop-এর একটি প্রধান Data Input থাকে। Clock-এর নির্দিষ্ট Edge-এ Input Data Output-এ সংরক্ষিত হয়। এটি Register ও Data Storage Circuit তৈরিতে ব্যবহৃত হয়।

### ১৩.৬ JK Flip-Flop

`JK` Flip-Flop হলো `SR` Flip-Flop-এর উন্নত রূপ।

| J | K | Operation |
|---|---|---|
| `0` | `0` | Hold |
| `0` | `1` | Reset |
| `1` | `0` | Set |
| `1` | `1` | Toggle |

### ১৩.৭ T Flip-Flop

`T` Flip-Flop-এর `T` Input High হলে নির্দিষ্ট Clock Edge-এ Output Toggle হয়। এটি Counter ও Frequency Division Circuit-এ ব্যবহার হতে পারে।

### ১৩.৮ Hardware Repairing-এ Flip-Flop

Flip-Flop-এর ধারণা জানা জরুরি, কারণ বিভিন্ন Controller ও Digital IC-এর অভ্যন্তরে State Storage Circuit থাকে। একজন Technician হিসেবে IC-এর Input, Clock, Reset এবং Output Signal বুঝতে এই জ্ঞান কাজে লাগবে।

## 14. Latch

### ১৪.১ Latch কী?

Latch হলো একটি **Level-Sensitive Sequential Logic Circuit**, যা Data সংরক্ষণ করতে পারে। এটি Flip-Flop-এর মতো **১ Bit** Data ধরে রাখতে পারে।

### ১৪.২ Latch কীভাবে কাজ করে?

Latch-এর Enable Signal Active থাকলে Input Data অনুযায়ী Output পরিবর্তিত হতে পারে। Enable নিষ্ক্রিয় হলে আগের Data ধরে রাখে।

### ১৪.৩ Latch-এর ধরন

- `SR` Latch
- `D` Latch
- Gated `SR` Latch

### ১৪.৪ Latch ও Flip-Flop-এর পার্থক্য

| বিষয় | Latch | Flip-Flop |
|---|---|---|
| Trigger | Level-Sensitive | Edge-Triggered |
| Control | Enable | Clock Edge |
| Data Storage | ১ Bit | ১ Bit |
| Operation | Enable Active থাকা পর্যন্ত Input অনুসরণ করতে পারে | নির্দিষ্ট Clock Edge-এ Data গ্রহণ করে |

![Latch vs Flip-Flop Timing — Level-Sensitive D Latch বনাম Edge-Triggered D Flip-Flop এবং SR/JK/D/T সারাংশ](/images/volume-01/part-07/latch-vs-flipflop-timing.svg)

### ১৪.৫ Hardware Circuit-এ ব্যবহার

Latch ব্যবহার হতে পারে:

- Data Holding
- Control Logic
- Address Storage
- Timing Circuit
- Digital Interface

## 15. Register

### ১৫.১ Register কী?

Register হলো একাধিক Flip-Flop-এর সমন্বয়ে তৈরি একটি **Digital Storage Unit**। এটি একসঙ্গে একাধিক Bit Data সংরক্ষণ করতে পারে।

**উদাহরণ:** ৮টি Flip-Flop একত্রে একটি **8-Bit Register** তৈরি করতে পারে।

### ১৫.২ Register-এর কাজ

- Data Storage
- Temporary Data Holding
- CPU Operation
- Instruction Processing
- Data Transfer
- Address Storage

### ১৫.৩ Register-এর ধরন

- Data Register
- Address Register
- Control Register
- Status Register
- Shift Register

### ১৫.৪ Shift Register

Shift Register হলো এমন Register, যেখানে Data নির্দিষ্ট Clock Pulse অনুযায়ী এক Bit করে স্থানান্তরিত হতে পারে। এটি Data **Serial-to-Parallel** অথবা **Parallel-to-Serial** Conversion-এ ব্যবহৃত হতে পারে।

![4-Bit Shift Register Block Diagram — একাধিক D Flip-Flop দিয়ে তৈরি Serial-In Parallel-Out Register](/images/volume-01/part-07/shift-register-block.svg)

### ১৫.৫ Computer Hardware-এ Register

CPU-এর অভ্যন্তরে বিভিন্ন Register থাকে। এগুলো CPU-এর দ্রুত Data Processing-এ সহায়তা করে। এছাড়া বিভিন্ন Controller IC-এর অভ্যন্তরেও Control ও Status Register থাকে।

### ১৫.৬ Register Read ও Write

অনেক Controller-এর Register-এ Data Read এবং Write করা যায়।

**উদাহরণস্বরূপ, কোনো IC-এর Status Register থেকে জানা যেতে পারে:**

- Power Good
- Error Status
- Device Ready
- Interrupt Status

এ ধরনের Register Access করতে নির্দিষ্ট Communication Protocol ও Datasheet জানতে হয়।

## 16. Multiplexer

### ১৬.১ Multiplexer কী?

Multiplexer বা **MUX** হলো একটি **Combinational Logic Circuit**, যা একাধিক Input থেকে নির্দিষ্ট একটি Input নির্বাচন করে Output-এ পাঠায়। একে সংক্ষেপে `MUX` বলা হয়।

![Multiplexer (MUX) Block Diagram — 2:1 এবং 4:1 MUX-এর Input, Select, Truth Table ও Output](/images/volume-01/part-07/multiplexer-mux-diagram.svg)

### ১৬.২ 2:1 Multiplexer

`2:1 MUX`-এ থাকে:

- ২টি Data Input (`I₀`, `I₁`)
- ১টি Select Input (`S`)
- ১টি Output (`Y`)

Output সমীকরণ:

```text
Y = (S' · I₀) + (S · I₁)
```

**Truth Table:**

| Select (`S`) | Output (`Y`) |
|---|---|
| `0` | `I₀` |
| `1` | `I₁` |

অর্থাৎ Select Signal অনুযায়ী কোন Input Output-এ যাবে তা নির্ধারিত হয়।

### ১৬.৩ 4:1 Multiplexer

`4:1 MUX`-এ থাকে:

- ৪টি Data Input
- ২টি Select Input
- ১টি Output

দুইটি Select Bit দিয়ে চারটি Input-এর মধ্যে একটি নির্বাচন করা যায়।

### ১৬.৪ Multiplexer-এর ব্যবহার

- Data Selection
- Signal Routing
- Communication System
- CPU Data Path
- Memory Interface
- Digital Control Circuit

### ১৬.৫ Hardware Repairing-এ গুরুত্ব

কোনো Digital Circuit-এ একাধিক Signal থেকে একটি Signal নির্বাচন করার জন্য Multiplexer ব্যবহৃত হতে পারে। তাই Schematic-এ `MUX` বা Signal Selection Circuit দেখতে পেলে এর Input, Select এবং Output বুঝতে হবে।

## 17. Basic Bus Communication

### ১৭.১ Bus Communication কী?

Bus Communication হলো একাধিক Digital Component-এর মধ্যে **Data**, **Address** এবং **Control Information** আদান-প্রদানের ব্যবস্থা। কম্পিউটারের CPU, RAM, Storage, Chipset এবং বিভিন্ন Controller একে অপরের সঙ্গে যোগাযোগ করার জন্য বিভিন্ন Bus ব্যবহার করে।

### ১৭.২ Bus-এর প্রধান ধরন

সাধারণভাবে তিন ধরনের Bus সম্পর্কে জানা গুরুত্বপূর্ণ:

1. **Data Bus**
2. **Address Bus**
3. **Control Bus**

![Computer System Bus Architecture — CPU, RAM, Chipset/EC ও I/O-এর মধ্যে Address, Data ও Control Bus সংযোগ](/images/volume-01/part-07/system-bus-architecture.svg)

### ১৭.৩ Data Bus

Data Bus-এর মাধ্যমে এক Component থেকে অন্য Component-এ Data আদান-প্রদান হয়।

**উদাহরণ:** CPU থেকে RAM-এ Data Transfer। Data Bus `8`, `16`, `32` বা `64 Bit` হতে পারে।

### ১৭.৪ Address Bus

Address Bus ব্যবহার করে নির্দিষ্ট Memory Location বা Device Address শনাক্ত করা হয়।

**উদাহরণ:** CPU কোন Memory Address থেকে Data Read করবে, সেটি Address Information-এর মাধ্যমে নির্ধারিত হয়।

### ১৭.৫ Control Bus

Control Bus-এর মাধ্যমে বিভিন্ন Control Signal আদান-প্রদান হয়। যেমন:

- Read
- Write
- Reset
- Enable
- Interrupt

### ১৭.৬ SPI Communication

`SPI`-এর পূর্ণরূপ **Serial Peripheral Interface**। এটি একটি **Synchronous Serial Communication Protocol**।

**সাধারণ SPI Signal:**

| Signal | কাজ |
|---|---|
| `SCLK` | Clock |
| `MOSI` | Controller থেকে Peripheral-এ Data |
| `MISO` | Peripheral থেকে Controller-এ Data |
| `CS`/`SS` | Device Select |

BIOS Flash Chip-এর সঙ্গে যোগাযোগের ক্ষেত্রে `SPI` খুব গুরুত্বপূর্ণ।

![SPI Protocol Connection — SCLK, MOSI, MISO ও CS/SS সিগন্যাল সংযোগ ডায়াগ্রাম](/images/volume-01/part-07/spi-bus-connection.svg)

> **Practical Example:** একটি BIOS Flash Chip সাধারণত `SPI` Interface ব্যবহার করে Motherboard-এর সংশ্লিষ্ট Controller-এর সঙ্গে যোগাযোগ করে। BIOS Programming-এর সময় এই Interface সম্পর্কে ধারণা থাকা প্রয়োজন।

### ১৭.৭ I²C Communication

`I²C`-এর পূর্ণরূপ **Inter-Integrated Circuit**। এটি দুইটি প্রধান Signal Line ব্যবহার করে:

- `SDA` = Serial Data
- `SCL` = Serial Clock

`I²C` Bus সাধারণত **Pull-up Resistor** ব্যবহার করে। এখানে একাধিক Device একই Bus-এ যুক্ত থাকতে পারে এবং **Address** ব্যবহার করে Device নির্বাচন করা হয়।

### ১৭.৮ UART Communication

`UART`-এর পূর্ণরূপ **Universal Asynchronous Receiver/Transmitter**। এটি **Asynchronous Serial Communication**-এর একটি পদ্ধতি।

**সাধারণ Signal:**

- `TX` = Transmit
- `RX` = Receive
- `GND` = Ground

`UART` Communication-এ সাধারণত আলাদা Clock Line থাকে না।

### ১৭.৯ SPI, I²C ও UART-এর পার্থক্য

| বিষয় | SPI | I²C | UART |
|---|---|---|---|
| Communication | Synchronous | Synchronous | Asynchronous |
| প্রধান Signal | `SCLK`, `MOSI`, `MISO`, `CS` | `SDA`, `SCL` | `TX`, `RX` |
| Device Selection | `CS` Line | Device Address | সাধারণত আলাদা ব্যবস্থা |
| Pull-up | সাধারণত প্রয়োজন হয় না | সাধারণত প্রয়োজন হয় | সাধারণত প্রয়োজন হয় না |
| ব্যবহার | Flash, Peripheral | Sensor, Controller | Serial Console, Communication |

![I²C ও UART Serial Communication Comparison — Pull-up সহ 2-Wire I²C বনাম Asynchronous TX/RX UART সংযোগ](/images/volume-01/part-07/i2c-uart-bus-comparison.svg)

### ১৭.১০ Bus Communication পরীক্ষা

Bus Communication সমস্যা হলে নিচের বিষয়গুলো পরীক্ষা করতে হয়:

1. সংশ্লিষ্ট IC-এর Supply Voltage।
2. Ground Connection।
3. Pull-up Resistor।
4. Clock Signal।
5. Data Signal।
6. Chip Select বা Enable Signal।
7. Bus-এর Short বা Open Circuit।

**Oscilloscope** দিয়ে Waveform দেখা যায় এবং **Logic Analyzer** দিয়ে Digital Communication Decode করা যায়।

![Logic Analyzer (PulseView) দিয়ে I²C Bus Communication Signal Decode করার বাস্তব স্ক্রিনশট](/images/volume-01/part-07/logic-analyzer-i2c-decode.png)

### ১৭.১১ Communication Failure-এর লক্ষণ

- BIOS Chip Read না হওয়া।
- Controller-এর সঙ্গে Communication না হওয়া।
- কোনো Peripheral কাজ না করা।
- `I²C` Device Detect না হওয়া।
- `SPI` Communication Failure।
- Firmware Initialization সমস্যা।

> **বিশেষ সতর্কতা:** `SPI`, `I²C` ও `UART`-এর Voltage Level সবসময় একই নয়। কোনো Bus-এ Probe বা Programmer সংযুক্ত করার আগে **Voltage Compatibility** নিশ্চিত করতে হবে।

## Part 07-এর Practical Laboratory Work

এই Part-এর জ্ঞান বাস্তবে প্রয়োগ করার জন্য নিচের Practical Task-গুলো সম্পন্ন করতে হবে।

| নং | Practical Task | শেখার বিষয় |
|---|---|---|
| ১ | Decimal থেকে Binary Conversion | Binary System |
| ২ | Binary থেকে Decimal Conversion | Number Conversion |
| ৩ | Decimal থেকে Hexadecimal Conversion | Hexadecimal |
| ৪ | Binary থেকে Hexadecimal Conversion | Data Representation |
| ৫ | `AND` Gate Circuit তৈরি | Logic Gate |
| ৬ | `OR` Gate Circuit তৈরি | Logic Gate |
| ৭ | `NOT` Gate Circuit তৈরি | Inverter |
| ৮ | `NAND` ও `NOR` Gate পরীক্ষা | Universal Gate |
| ৯ | `XOR` ও `XNOR` Gate পরীক্ষা | Logic Comparison |
| ১০ | Truth Table তৈরি | Logic Analysis |
| ১১ | `3.3V` ও `1.8V` Logic Level পরীক্ষা | Voltage Compatibility |
| ১২ | Pull-up ও Pull-down Circuit পরীক্ষা | Input Control |
| ১৩ | Oscilloscope দিয়ে Clock Signal দেখা | Clock Analysis |
| ১৪ | Reset Signal পর্যবেক্ষণ | Reset Timing |
| ১৫ | Digital IC-এর Pinout ও Datasheet পড়া | IC Identification |
| ১৬ | Flip-Flop ও Latch-এর Operation বোঝা | Sequential Logic |
| ১৭ | Register ও Multiplexer-এর Function বোঝা | Digital Data Handling |
| ১৮ | `SPI` Communication Waveform পর্যবেক্ষণ | Bus Communication |
| ১৯ | `I²C` Communication Waveform পর্যবেক্ষণ | Bus Communication |
| ২০ | `UART` `TX`/`RX` Signal পর্যবেক্ষণ | Serial Communication |

## গুরুত্বপূর্ণ প্রশ্ন ও উত্তর

**১. Binary Number System-এর Base কত?**

> **উত্তর:** `2`।

**২. Hexadecimal Number System-এর Base কত?**

> **উত্তর:** `16`।

**৩. একটি Byte-এ কত Bit থাকে?**

> **উত্তর:** `8 Bit`।

**৪. Logic Gate কী?**

> **উত্তর:** এটি একটি Digital Circuit, যা নির্দিষ্ট Logical Rule অনুযায়ী Input থেকে Output তৈরি করে।

**৫. কোন Logic Gate-কে Universal Gate বলা হয়?**

> **উত্তর:** `NAND` এবং `NOR`।

**৬. XOR Gate কখন Output High দেয়?**

> **উত্তর:** দুইটি Input ভিন্ন হলে।

**৭. XNOR Gate কখন Output High দেয়?**

> **উত্তর:** দুইটি Input একই হলে।

**৮. Floating Input কী?**

> **উত্তর:** যখন Digital Input নিশ্চিতভাবে Logic High বা Logic Low অবস্থায় থাকে না।

**৯. Pull-up Resistor-এর কাজ কী?**

> **উত্তর:** Signal-কে Default Logic High অবস্থায় রাখতে সাহায্য করা।

**১০. Pull-down Resistor-এর কাজ কী?**

> **উত্তর:** Signal-কে Default Logic Low অবস্থায় রাখতে সাহায্য করা।

**১১. Clock Signal কী?**

> **উত্তর:** Digital Circuit-এর Timing Synchronize করার জন্য ব্যবহৃত Periodic Signal।

**১২. Reset Signal-এর কাজ কী?**

> **উত্তর:** Digital IC বা System-কে নির্দিষ্ট Initial State-এ ফিরিয়ে আনা।

**১৩. Flip-Flop কত Bit Data সংরক্ষণ করতে পারে?**

> **উত্তর:** একটি Flip-Flop সাধারণত `1 Bit`।

**১৪. Latch ও Flip-Flop-এর মূল পার্থক্য কী?**

> **উত্তর:** Latch সাধারণত Level-Sensitive, আর Flip-Flop সাধারণত Edge-Triggered।

**১৫. Multiplexer কী কাজ করে?**

> **উত্তর:** একাধিক Input থেকে একটি Input নির্বাচন করে Output-এ পাঠায়।

**১৬. SPI-এর প্রধান Signal কী কী?**

> **উত্তর:** `SCLK`, `MOSI`, `MISO` এবং `CS`।

**১৭. I²C-এর প্রধান Signal কী কী?**

> **উত্তর:** `SDA` এবং `SCL`।

**১৮. UART-এর প্রধান Signal কী কী?**

> **উত্তর:** `TX` এবং `RX`।

**১৯. Logic High সবসময় Supply Voltage-এর সমান হয় কি?**

> **উত্তর:** না। Logic High-এর গ্রহণযোগ্য Voltage Range নির্দিষ্ট IC-এর Datasheet অনুযায়ী নির্ধারিত হয়।

**২০. Clock Signal পরীক্ষা করার জন্য কোন Instrument ব্যবহার করা হয়?**

> **উত্তর:** Oscilloscope।

## Part 07 শেষে আপনার শেখার লক্ষ্য

এই Part সম্পন্ন করার পর আপনার নিচের বিষয়গুলো ভালোভাবে বোঝা উচিত:

- [ ] Binary ও Hexadecimal Number System।
- [ ] Binary, Decimal ও Hexadecimal Conversion।
- [ ] সাতটি প্রধান Logic Gate-এর কাজ।
- [ ] Truth Table তৈরি ও বিশ্লেষণ।
- [ ] Logic High ও Logic Low-এর ধারণা।
- [ ] `3.3V`, `5V` ও `1.8V` Logic Level।
- [ ] Pull-up ও Pull-down Resistor-এর ব্যবহার।
- [ ] Clock Signal ও Frequency Measurement।
- [ ] Reset Signal ও Reset Timing।
- [ ] Digital IC-এর Identification ও Pinout।
- [ ] Flip-Flop ও Latch-এর পার্থক্য।
- [ ] Register ও Multiplexer-এর কার্যপ্রণালি।
- [ ] `SPI`, `I²C` ও `UART` Communication।
- [ ] Oscilloscope ও Logic Analyzer দিয়ে Digital Signal পর্যবেক্ষণ।

> **মনে রাখবেন:** Digital Electronics ভালোভাবে বুঝতে পারলে Motherboard-এর Power Sequence, BIOS Communication, EC Controller, Clock Circuit এবং Reset Circuit-এর সমস্যা বিশ্লেষণ করা অনেক সহজ হবে। এই Part-এর উদ্দেশ্য শুধু Logic Gate মুখস্থ করানো নয়; বরং বাস্তব Motherboard-এ Digital Signal কীভাবে কাজ করে, সেটি বুঝতে শেখানো।

> **Part 07 সম্পন্ন - Basic Digital Electronics for Repairing**
