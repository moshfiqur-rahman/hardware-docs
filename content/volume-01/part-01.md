> **Volume 01:** Basic Electronics, Tools & Repairing Fundamentals | **Level:** Beginner Level | **Topic:** Introduction to Computer Hardware Repairing

## ১. Computer Hardware Repairing কী?

প্রথমে একটি সাধারণ বিষয় বুঝে নেওয়া যাক।

আপনি যখন একটি Laptop বা Desktop কম্পিউটার চালু করেন, তখন এর ভেতরে অনেকগুলো ইলেকট্রনিক যন্ত্রাংশ একসঙ্গে কাজ করে। Processor হিসাব করে, RAM সাময়িকভাবে তথ্য ধরে রাখে, Storage-এ ডেটা সংরক্ষিত থাকে, Motherboard বিভিন্ন Component-এর মধ্যে যোগাযোগ তৈরি করে এবং Power Circuit প্রতিটি অংশে প্রয়োজনীয় বিদ্যুৎ সরবরাহ করে।

এই যন্ত্রাংশগুলোর কোনো একটি নষ্ট হলে অথবা সঠিকভাবে কাজ না করলে কম্পিউটারে বিভিন্ন সমস্যা দেখা দিতে পারে। যেমন:

- Laptop একেবারেই Power নিচ্ছে না।
- Power Button চাপলে কোনো Response পাওয়া যাচ্ছে না।
- Laptop চালু হচ্ছে, কিন্তু Display আসছে না।
- কিছুক্ষণ চালু থাকার পর হঠাৎ বন্ধ হয়ে যাচ্ছে।
- Battery Charge হচ্ছে না।
- USB Port কাজ করছে না।
- Laptop অতিরিক্ত গরম হচ্ছে।
- Desktop চালু হচ্ছে, কিন্তু Windows Boot হচ্ছে না।

এসব সমস্যার প্রকৃত কারণ খুঁজে বের করে প্রয়োজন অনুযায়ী Component Repair, Replacement অথবা Circuit-Level Repair করার প্রক্রিয়াকে **Computer Hardware Repairing** বলা হয়।

![Laptop-এর ভেতরের অংশ - Battery, Cooling Fan, Heat Pipe, NVMe SSD ও Motherboard](/images/volume-01/part-01/laptop-internal.jpg)

> **[Laptop-এর বড় থেকে ছোট সমস্ত Parts-এর আসল HD ছবি ও নাম দেখতে এখানে ক্লিক করুন →](/docs/laptop-parts)**

### Hardware Repairing-এর মূল উদ্দেশ্য

Hardware Repairing-এর উদ্দেশ্য শুধু নষ্ট Component পরিবর্তন করা নয়। একজন দক্ষ Technician-এর কাজ হলো সমস্যার প্রকৃত কারণ খুঁজে বের করা এবং সঠিক পদ্ধতিতে সেটি সমাধান করা।

ধরুন, একটি Laptop-এর Battery Charge হচ্ছে না।

একজন অনভিজ্ঞ Technician হয়তো সরাসরি Battery পরিবর্তন করে দেবেন। কিন্তু একজন দক্ষ Technician প্রথমে পরীক্ষা করবেন:

1. Charger সঠিক Voltage সরবরাহ করছে কি না।
2. Charging Port ঠিক আছে কি না।
3. DC Jack বা USB-C Power Input-এ সমস্যা আছে কি না।
4. Charging Circuit-এর Fuse ঠিক আছে কি না।
5. MOSFET সঠিকভাবে কাজ করছে কি না।
6. Charging IC-তে প্রয়োজনীয় Input ও Control Signal আসছে কি না।
7. Battery Connector এবং Battery নিজে ঠিক আছে কি না।

অর্থাৎ, অনুমানের ভিত্তিতে Component পরিবর্তন না করে **Measurement** এবং **Diagnosis**-এর মাধ্যমে সমস্যার কারণ বের করাই Professional Hardware Repairing-এর মূল ভিত্তি।

### Hardware Repairing-এর প্রধান কাজ

1. **Diagnosis:** কম্পিউটারের সমস্যার প্রকৃত কারণ শনাক্ত করা।
2. **Testing:** Multimeter, Power Supply এবং অন্যান্য Diagnostic Tools দিয়ে Component ও Circuit পরীক্ষা করা।
3. **Repairing:** নষ্ট Circuit, Component, Connector বা PCB-এর সমস্যা সমাধান করা।
4. **Replacement:** কোনো Component মেরামতযোগ্য না হলে সেটি পরিবর্তন করা।
5. **Performance Checking:** Repairing-এর পর কম্পিউটার স্বাভাবিকভাবে কাজ করছে কি না পরীক্ষা করা।

### Hardware Repairing-এর উদাহরণ

ধরুন, একটি Laptop-এর Motherboard-এ Power আসছে না।

প্রথমে Technician Charger এবং DC Input পরীক্ষা করবেন। এরপর Motherboard-এর Input Fuse, Protection MOSFET এবং সংশ্লিষ্ট Power Circuit পরীক্ষা করবেন।

যদি কোনো Fuse Open পাওয়া যায়, তাহলে শুধু Fuse পরিবর্তন করলেই কাজ শেষ নয়। Fuse কেন নষ্ট হয়েছে, তার পেছনে Short Circuit বা অন্য কোনো সমস্যা আছে কি না, সেটিও খুঁজে বের করতে হবে। কারণ, মূল সমস্যা সমাধান না করে শুধু Fuse পরিবর্তন করলে নতুন Fuse-টিও নষ্ট হতে পারে।

> **মনে রাখবেন:** Professional Hardware Repairing মানে হলো সমস্যার লক্ষণ দেখে অনুমান করা নয়; বরং সঠিক Measurement, Circuit Understanding এবং Logical Diagnosis-এর মাধ্যমে সমস্যার কারণ বের করা।

## ২. Hardware Technician ও Chip-Level Technician-এর পার্থক্য

Computer Hardware Repairing-এর ক্ষেত্রে সাধারণত দুই ধরনের কাজ দেখা যায়। একটি হলো সাধারণ **Hardware Servicing** এবং অন্যটি হলো **Chip-Level Repairing**।

দুটো কাজই গুরুত্বপূর্ণ, তবে কাজের ধরন ও প্রয়োজনীয় দক্ষতার মধ্যে পার্থক্য রয়েছে।

### Hardware Technician কী করেন?

একজন Hardware Technician সাধারণত কম্পিউটারের বিভিন্ন Hardware Component পরীক্ষা, পরিবর্তন, সংযোজন এবং সাধারণ সমস্যার সমাধান করেন।

উদাহরণ:

- Laptop বা Desktop খোলা ও পুনরায় সংযোজন করা।
- RAM পরিবর্তন করা।
- HDD বা SSD পরিবর্তন করা।
- Keyboard পরিবর্তন করা।
- Laptop Display পরিবর্তন করা।
- Cooling Fan পরিষ্কার বা পরিবর্তন করা।
- Thermal Paste পরিবর্তন করা।
- Battery ও Charger পরীক্ষা করা।
- Desktop-এর Power Supply Unit (PSU) পরিবর্তন করা।
- Operating System Installation এবং Driver Setup করা।

এ ধরনের কাজে সাধারণত Screwdriver Set, Multimeter, Cleaning Tools এবং অন্যান্য Basic Servicing Tools প্রয়োজন হয়।

### Chip-Level Technician কী করেন?

একজন Chip-Level Technician Motherboard-এর Electronic Circuit এবং ছোট ছোট Electronic Component নিয়ে কাজ করেন।

Motherboard-এ অসংখ্য Resistor, Capacitor, MOSFET, Diode, IC, Inductor এবং অন্যান্য Component থাকে। এগুলোর কোনো একটি নষ্ট হলে সম্পূর্ণ Motherboard কাজ করা বন্ধ করে দিতে পারে।

Chip-Level Technician-এর কাজ হলো Circuit অনুসরণ করে Fault শনাক্ত করা এবং প্রয়োজন অনুযায়ী Component Repair বা Replacement করা।

উদাহরণ:

- Motherboard-এর Short Circuit শনাক্ত করা।
- Power Rail-এর Voltage পরীক্ষা করা।
- MOSFET পরিবর্তন করা।
- Charging Circuit Repair করা।
- BIOS IC Programming করা।
- Damaged PCB Track Repair করা।
- SMD Component Replacement করা।
- Power Sequence Diagnosis করা।
- প্রয়োজন অনুযায়ী BGA Rework করা।

এই কাজের জন্য Multimeter, DC Power Supply, Soldering Station, Hot Air Rework Station, Microscope এবং BIOS Programmer-এর মতো Tools প্রয়োজন হতে পারে।

![Stereo Microscope ও Soldering Iron দিয়ে Chip-Level PCB Repair](/images/volume-01/part-01/chip-level-soldering.jpg)

### দুই ধরনের Technician-এর পার্থক্য

| বিষয় | Hardware Technician | Chip-Level Technician |
|---|---|---|
| কাজের ধরন | Hardware Servicing | Circuit-Level Repairing |
| প্রধান কাজ | Component পরিবর্তন ও Servicing | Electronic Component ও Circuit Repair |
| Motherboard | সাধারণ পরীক্ষা ও পরিবর্তন | Board-Level Diagnosis |
| Electronics Knowledge | Basic | Advanced |
| Multimeter | Basic ব্যবহার | বিস্তারিত ব্যবহার |
| Soldering | সাধারণত সীমিত | নিয়মিত প্রয়োজন |
| BIOS Programming | সাধারণত প্রয়োজন হয় না | প্রয়োজন হতে পারে |
| Circuit Diagram | সাধারণত কম প্রয়োজন | গুরুত্বপূর্ণ |
| Microscope | সব কাজে প্রয়োজন হয় না | SMD Repair-এ গুরুত্বপূর্ণ |

### বাস্তব উদাহরণ

একটি Laptop চালু হচ্ছে না।

Hardware Technician প্রথমে Charger, Battery, RAM এবং অন্যান্য সাধারণ বিষয় পরীক্ষা করবেন। প্রয়োজন হলে পরিচিত ভালো Component দিয়ে পরীক্ষা করবেন।

কিন্তু এসব পরীক্ষা করেও সমস্যা সমাধান না হলে Motherboard-এর Power Circuit পরীক্ষা করতে হবে।

এ পর্যায়ে Chip-Level Technician Multimeter দিয়ে বিভিন্ন Power Rail পরীক্ষা করবেন, Input Circuit অনুসরণ করবেন এবং প্রয়োজন অনুযায়ী Faulty Component শনাক্ত করবেন।

### একজন শিক্ষার্থী কোনটি শিখবেন?

শুরুতে Basic Hardware Servicing এবং Electronics-এর ভিত্তি শক্ত করতে হবে। এরপর ধাপে ধাপে Circuit Diagnosis, SMD Component Testing, Soldering এবং Chip-Level Repairing শিখতে হবে।

কারণ, Motherboard-এর কোনো Component পরিবর্তন করতে গেলেও সেটি কীভাবে কাজ করে, কেন নষ্ট হয়েছে এবং নতুন Component সঠিকভাবে কাজ করছে কি না - এসব বোঝা প্রয়োজন।

## ৩. Laptop ও Desktop-এর ইতিহাস ও বিবর্তন

আজকের Laptop ও Desktop Computer একদিনে তৈরি হয়নি। কয়েক দশকের প্রযুক্তিগত উন্নতির মাধ্যমে কম্পিউটার ছোট, দ্রুত, শক্তিশালী এবং সহজে ব্যবহারযোগ্য হয়েছে।

Hardware Technician হিসেবে এই ইতিহাস সম্পর্কে ধারণা থাকা প্রয়োজন। কারণ পুরোনো ও নতুন কম্পিউটারের Hardware Architecture, Component এবং Repairing পদ্ধতির মধ্যে অনেক পার্থক্য রয়েছে।

### কম্পিউটারের প্রাথমিক যুগ

প্রথম দিকের Electronic Computer ছিল আকারে অনেক বড়। এগুলোতে **Vacuum Tube** ব্যবহার করা হতো।

Vacuum Tube ছিল ইলেকট্রনিক Signal নিয়ন্ত্রণের একটি উপাদান। এগুলো আকারে বড় ছিল, বেশি বিদ্যুৎ ব্যবহার করত এবং প্রচুর তাপ উৎপন্ন করত।

পরবর্তীতে Transistor আবিষ্কারের ফলে কম্পিউটার প্রযুক্তিতে বড় পরিবর্তন আসে।

### Transistor-এর যুগ

Transistor Vacuum Tube-এর তুলনায় ছোট, কম বিদ্যুৎ খরচ করে এবং অধিক নির্ভরযোগ্য।

এর ফলে কম্পিউটারের আকার কমতে শুরু করে এবং Electronic Circuit আরও উন্নত হয়।

### Integrated Circuit (IC)-এর যুগ

Integrated Circuit বা IC-এর মাধ্যমে একাধিক Electronic Component একটি ছোট Semiconductor Chip-এর মধ্যে তৈরি করা সম্ভব হয়।

এটি কম্পিউটারের আকার আরও কমিয়ে দেয় এবং Processing Capability বাড়াতে সাহায্য করে।

### Microprocessor-এর যুগ

Microprocessor হলো একটি Integrated Circuit, যার মধ্যে Computer-এর প্রধান Processing Unit-এর কাজ সম্পাদনের জন্য প্রয়োজনীয় Circuit থাকে।

Microprocessor-এর উন্নতির ফলে Personal Computer তৈরি ও ব্যবহার আরও সহজ হয়ে ওঠে।

### Desktop Computer-এর বিকাশ

Desktop Computer সাধারণত একটি নির্দিষ্ট জায়গায় রেখে ব্যবহার করার জন্য তৈরি করা হয়। এর প্রধান অংশগুলো হলো:

- Motherboard
- Processor
- RAM
- Storage Device
- Power Supply Unit
- Cooling System
- Monitor
- Keyboard
- Mouse

Desktop Computer-এর একটি সুবিধা হলো এর অনেক Component সহজে পরিবর্তন বা Upgrade করা যায়।

### Laptop Computer-এর বিকাশ

Laptop Computer এমনভাবে তৈরি করা হয়েছে, যাতে প্রয়োজনীয় Computer Hardware একটি বহনযোগ্য ডিভাইসের মধ্যে রাখা যায়। Laptop-এর মধ্যে সাধারণত থাকে:

- Motherboard
- Processor
- RAM
- SSD
- Battery
- Display Panel
- Keyboard
- Touchpad
- Cooling Fan
- Wireless Card
- Charging Circuit

Desktop-এর তুলনায় Laptop-এর Component অনেক বেশি Compact এবং অনেক ক্ষেত্রে Integrated থাকে।

এ কারণে Laptop Repairing-এর সময় ছোট Component, Flexible Cable, Connector এবং Multi-layer PCB নিয়ে কাজ করতে হয়।

### আধুনিক কম্পিউটারের পরিবর্তন

বর্তমান কম্পিউটারে প্রযুক্তিগত অনেক পরিবর্তন এসেছে।

| পুরোনো প্রযুক্তি | আধুনিক প্রযুক্তি |
|---|---|
| HDD | SSD ও NVMe SSD |
| DDR2/DDR3 RAM | DDR4/DDR5 RAM |
| Traditional BIOS | UEFI Firmware |
| VGA Port | HDMI ও DisplayPort |
| Mechanical Storage | Solid-State Storage |
| বড় ও আলাদা Component | Compact ও Integrated Design |
| Traditional Charging | USB-C Power Delivery |

> **Repairing-এর ক্ষেত্রে ইতিহাস জানার গুরুত্ব:** পুরোনো Laptop-এর BIOS, RAM, Storage এবং Power Circuit-এর ধরন নতুন Laptop থেকে আলাদা হতে পারে। তাই Technician-কে বিভিন্ন Generation-এর Hardware সম্পর্কে ধারণা রাখতে হবে।

## ৪. Computer Hardware-এর Basic Architecture

Computer Architecture বলতে একটি Computer-এর বিভিন্ন Hardware Component কীভাবে সাজানো থাকে, কীভাবে একে অপরের সঙ্গে যোগাযোগ করে এবং কীভাবে একসঙ্গে কাজ করে - সেই কাঠামোকে বোঝায়।

একজন Hardware Technician-এর জন্য এটি অত্যন্ত গুরুত্বপূর্ণ। কারণ কোনো Component নষ্ট হলে সেটি পুরো Computer-এর কোন অংশের কাজকে প্রভাবিত করছে, তা বুঝতে Hardware Architecture জানতে হয়।

### Computer-এর প্রধান Hardware Component

#### ১. CPU (Central Processing Unit)

CPU-কে Computer-এর প্রধান Processing Unit বলা হয়। এটি বিভিন্ন Instruction Execute করে, হিসাব-নিকাশ করে এবং Computer-এর অন্যান্য অংশের কাজ নিয়ন্ত্রণে ভূমিকা রাখে।

CPU-এর প্রধান অংশ:

- **ALU (Arithmetic Logic Unit):** গাণিতিক ও Logical Operation সম্পাদন করে।
- **Control Unit:** Instruction পরিচালনা ও নিয়ন্ত্রণ করে।
- **Registers:** CPU-এর ভেতরে অল্প পরিমাণ দ্রুতগতির Data সংরক্ষণ করে।
- **Cache Memory:** বারবার প্রয়োজনীয় Data দ্রুত সরবরাহ করতে সাহায্য করে।

![আধুনিক Desktop CPU Processor (AMD Ryzen 7 5800X)](/images/volume-01/part-01/cpu-processor.jpg)

> **Repairing Example:** CPU অতিরিক্ত গরম হলে Computer হঠাৎ বন্ধ হয়ে যেতে পারে বা Performance কমে যেতে পারে। তবে শুধু অতিরিক্ত গরম হওয়ার লক্ষণ দেখেই CPU নষ্ট বলে সিদ্ধান্ত নেওয়া যাবে না। Cooling System, Thermal Paste, Fan এবং Power Delivery পরীক্ষা করতে হবে।

#### ২. Motherboard

Motherboard হলো Computer-এর প্রধান Circuit Board। এর মাধ্যমে CPU, RAM, Storage, Power Circuit এবং অন্যান্য Component একে অপরের সঙ্গে যোগাযোগ করে।

Motherboard-এর গুরুত্বপূর্ণ অংশ:

- CPU Socket অথবা CPU Soldering Area
- RAM Slot
- BIOS/UEFI Chip
- Power Management Circuit
- Charging Circuit
- USB Controller
- Audio Circuit
- Display Output Circuit
- PCIe Slot
- Storage Connector
- Embedded Controller (EC)

Laptop Motherboard-এ অনেক Component সরাসরি PCB-এর ওপর Solder করা থাকে।

#### ৩. RAM (Random Access Memory)

RAM হলো Temporary বা অস্থায়ী Memory। Computer চালু থাকা অবস্থায় Operating System এবং Running Application-এর প্রয়োজনীয় Data এখানে রাখা হয়।

RAM-এর Data সাধারণত বিদ্যুৎ সরবরাহ বন্ধ হলে হারিয়ে যায়।

RAM-এর ধরন:

- DDR2
- DDR3
- DDR4
- DDR5

কিছু Laptop-এ RAM আলাদা Module হিসেবে থাকে, আবার কিছু Laptop-এ RAM সরাসরি Motherboard-এ Solder করা থাকে।

![DDR4 RAM Module (Desktop Memory Stick)](/images/volume-01/part-01/ram-module.jpg)

#### ৪. Storage Device

Storage Device-এ Operating System, Software, Personal File এবং অন্যান্য Data স্থায়ীভাবে সংরক্ষিত থাকে।

প্রধান Storage Device:

- HDD (Hard Disk Drive)
- SATA SSD
- NVMe SSD

HDD-তে Mechanical Disk ব্যবহার করা হয়। SSD-তে Flash Memory ব্যবহার করা হয়। NVMe SSD সাধারণত PCIe Interface ব্যবহার করে Data আদান-প্রদান করে।

![Laptop Motherboard-এ বসানো M.2 NVMe SSD ও পাশেই SATA Hard Disk](/images/volume-01/part-01/storage-devices.jpg)

#### ৫. Power Supply System

Computer-এর বিভিন্ন Component-এর কাজ করার জন্য নির্দিষ্ট Voltage প্রয়োজন।

Desktop Computer-এ PSU AC Input থেকে প্রয়োজনীয় DC Output তৈরি করে।

Laptop-এ সাধারণত External Adapter থেকে DC Power আসে। Motherboard-এর Power Circuit সেই Input থেকে বিভিন্ন Voltage Rail তৈরি করে। যেমন:

- 19V বা কাছাকাছি Adapter Input
- 5V Rail
- 3.3V Rail
- 1.8V Rail
- CPU Core Voltage
- RAM Voltage

এগুলো উদাহরণমাত্র। প্রকৃত Voltage নির্ভর করে নির্দিষ্ট Motherboard-এর Design ও Circuit-এর ওপর।

#### ৬. Cooling System

Processor, GPU এবং অন্যান্য Component কাজ করার সময় তাপ উৎপন্ন করে। Cooling System এই তাপ নিয়ন্ত্রণে রাখে।

এর প্রধান অংশ:

- Cooling Fan
- Heatsink
- Heat Pipe
- Thermal Paste
- Thermal Pad

Cooling System ঠিকভাবে কাজ না করলে Computer অতিরিক্ত গরম হতে পারে।

![Laptop Cooling Fan, Heat Pipe ও Heatsink Fins (ধুলা জমলে Overheating হয়)](/images/volume-01/part-01/cooling-system.jpg)

### Computer Architecture কীভাবে কাজ করে?

একটি সাধারণ উদাহরণ দেখা যাক।

আপনি Power Button চাপলেন। Power Management Circuit প্রয়োজনীয় Power সরবরাহের প্রক্রিয়া শুরু করে। Motherboard-এর বিভিন্ন Controller এবং Power Circuit নির্দিষ্ট শর্ত পূরণ হলে Processor চালু হওয়ার জন্য প্রয়োজনীয় Signal ও Voltage সরবরাহ করে।

এরপর Firmware Hardware পরীক্ষা করে এবং Boot Device খুঁজে বের করে। Boot Device থেকে Operating System Load হয়। Operating System RAM ব্যবহার করে Application চালায়।

এখানে প্রতিটি Component-এর নিজস্ব দায়িত্ব রয়েছে। একটি অংশে সমস্যা হলে পুরো Boot Process বাধাগ্রস্ত হতে পারে।

> **প্র্যাকটিক্যাল শিক্ষা:** কোনো Laptop চালু না হলে শুধু RAM বা Processor পরীক্ষা করলেই হবে না। Power Input থেকে শুরু করে Motherboard-এর বিভিন্ন Power Rail এবং Startup Signal পর্যায়ক্রমে পরীক্ষা করতে হবে।

## ৫. Laptop, Desktop ও Motherboard-এর পরিচিতি

Hardware Repairing শেখার আগে Laptop, Desktop এবং Motherboard-এর গঠন ও কাজ সম্পর্কে পরিষ্কার ধারণা থাকা প্রয়োজন।

### Laptop Computer কী?

Laptop হলো একটি Portable Personal Computer। এটি এমনভাবে তৈরি করা হয়, যাতে Display, Keyboard, Touchpad, Battery এবং অন্যান্য প্রয়োজনীয় Component একই Device-এর মধ্যে থাকে।

![Laptop-এর বাহ্যিক প্রধান অংশ - Display Panel, Keyboard ও Touchpad](/images/volume-01/part-01/laptop-overview.jpg)

#### Laptop-এর প্রধান অংশ

1. **Display Panel:** Display Panel Computer-এর Visual Output দেখায়। এটি সাধারণত LCD বা LED-backlit LCD Technology ব্যবহার করে। কিছু আধুনিক Laptop-এ OLED Display থাকে।
2. **Keyboard:** Keyboard-এর মাধ্যমে User Computer-এ Text ও Command Input দেন।
3. **Touchpad:** Mouse ছাড়াই Cursor নিয়ন্ত্রণ করার জন্য Touchpad ব্যবহার করা হয়।
4. **Battery:** Laptop-কে External Power ছাড়া চালানোর জন্য Battery ব্যবহৃত হয়।
5. **Motherboard:** Laptop-এর সব গুরুত্বপূর্ণ Hardware-এর মধ্যে যোগাযোগ ও Power Distribution পরিচালনা করে।
6. **Cooling Fan:** Laptop-এর ভেতরের তাপ বাইরে বের করতে সাহায্য করে।
7. **Storage:** Operating System এবং User Data সংরক্ষণ করে।
8. **RAM:** Running Program এবং প্রয়োজনীয় Data সাময়িকভাবে সংরক্ষণ করে।

### Desktop Computer কী?

Desktop Computer সাধারণত একটি নির্দিষ্ট জায়গায় রেখে ব্যবহার করা হয়। এর Component বিভিন্ন অংশে আলাদা থাকে।

![Desktop Computer Case-এর ভেতরের অংশ - Motherboard, CPU Cooler, RAM, GPU ও PSU](/images/volume-01/part-01/desktop-internal.jpg)

Desktop-এর প্রধান অংশ:

- Computer Case
- Motherboard
- Processor
- CPU Cooler
- RAM
- HDD অথবা SSD
- Power Supply Unit
- Graphics Card
- Monitor
- Keyboard
- Mouse

Desktop-এর ক্ষেত্রে Component পরিবর্তন এবং Upgrade করার সুযোগ তুলনামূলক বেশি।

### Motherboard কী?

Motherboard হলো একটি Printed Circuit Board (PCB), যার ওপর Computer-এর গুরুত্বপূর্ণ Component এবং Circuit সংযুক্ত থাকে।

Motherboard-এর কাজ শুধু Component ধরে রাখা নয়। এটি Power Distribution, Data Communication, Signal Control এবং Hardware Coordination-এর কাজও করে।

![Desktop Motherboard-এর পূর্ণ গঠন - CPU Socket, RAM Slot, NVMe SSD, PCIe Slot ও VRM](/images/volume-01/part-01/motherboard-overview.jpg)

#### Motherboard-এর গুরুত্বপূর্ণ অংশগুলো

| Component | কাজ |
|---|---|
| CPU | Processing |
| RAM | Temporary Memory |
| BIOS/UEFI Chip | Firmware সংরক্ষণ |
| EC | Laptop-এর বিভিন্ন Embedded Function নিয়ন্ত্রণ |
| MOSFET | Power Switching ও Control |
| Capacitor | Charge সংরক্ষণ ও Voltage Filtering |
| Inductor | Power Conversion Circuit-এ Energy Transfer |
| Resistor | Current ও Voltage নিয়ন্ত্রণে সহায়তা |
| Fuse | অতিরিক্ত Current-এর বিরুদ্ধে Protection |
| Charging IC | Battery Charging নিয়ন্ত্রণ |
| Audio IC | Audio Processing |
| USB Controller | USB Communication পরিচালনা |

#### Motherboard-এর ধরন

- **Desktop Motherboard:** সাধারণত ATX, Micro-ATX এবং Mini-ITX-এর মতো Form Factor অনুসরণ করে।
- **Laptop Motherboard:** Laptop-এর Model এবং Chassis অনুযায়ী Custom Design করা হয়।
- **All-in-One Motherboard:** Monitor এবং Computer একই Housing-এর মধ্যে থাকে। এ ধরনের Computer-এর Motherboard সাধারণ Desktop Board থেকে আলাদা হতে পারে।

#### Motherboard-এর PCB সম্পর্কে ধারণা

PCB-এর পূর্ণরূপ **Printed Circuit Board**। এর ওপর Copper Layer এবং Insulating Material ব্যবহার করে Electronic Circuit তৈরি করা হয়।

PCB-এর গুরুত্বপূর্ণ অংশ:

- Track বা Trace
- Pad
- Via
- Component Footprint
- Ground Plane
- Power Plane
- Signal Layer

একজন Chip-Level Technician-কে PCB-এর এসব অংশ চিনতে ও বুঝতে হবে।

## ৬. Hardware Repairing-এর কাজের ক্ষেত্র

Computer Hardware Repairing একটি বাস্তবভিত্তিক Technical Profession। Laptop, Desktop, Server এবং অন্যান্য Electronic Device-এর ব্যবহার যত বাড়ছে, সেগুলোর Servicing ও Repairing-এর প্রয়োজনও তত বাড়ছে।

এই কাজের ক্ষেত্র শুধু দোকানে বসে Laptop মেরামত করার মধ্যে সীমাবদ্ধ নয়।

### ১. Laptop Servicing

Laptop Servicing-এর মধ্যে রয়েছে:

- Laptop Disassembly ও Assembly
- Keyboard Replacement
- Display Replacement
- Battery Replacement
- Cooling Fan Replacement
- Thermal Paste Replacement
- RAM ও SSD Upgrade
- Charging Problem Diagnosis
- Internal Cleaning

### ২. Desktop Computer Servicing

Desktop Computer-এর ক্ষেত্রে:

- Motherboard Installation
- RAM Installation
- Processor Installation
- PSU Replacement
- Graphics Card Installation
- HDD ও SSD Installation
- CPU Cooling System Maintenance
- BIOS Configuration
- Booting Problem Diagnosis

### ৩. Motherboard Repairing

এটি Chip-Level Repairing-এর অন্যতম গুরুত্বপূর্ণ ক্ষেত্র। এখানে কাজ করতে হয়:

- Short Circuit Diagnosis
- Power Circuit Repair
- MOSFET Replacement
- Capacitor Replacement
- Fuse Replacement
- Charging Circuit Repair
- Damaged Track Repair
- SMD Component Replacement

### ৪. BIOS ও Firmware Service

BIOS বা Firmware-সংক্রান্ত সমস্যায় কাজ করতে হয়:

- BIOS Backup
- BIOS Programming
- BIOS Recovery
- Firmware Corruption Diagnosis
- BIOS Chip Replacement
- Compatible Firmware Verification

> **সতর্কতা:** Firmware Programming করার আগে অবশ্যই সঠিক Model, Board Revision এবং Chip Compatibility নিশ্চিত করতে হবে। ভুল Firmware ব্যবহার করলে Motherboard আরও বড় সমস্যায় পড়তে পারে।

### ৫. Data Storage ও Upgrade Service

এখানে কাজের মধ্যে রয়েছে:

- HDD Replacement
- SSD Installation
- NVMe SSD Upgrade
- Storage Health Checking
- Data Migration
- Operating System Installation

Data Recovery একটি আলাদা দক্ষতার ক্ষেত্র। বিশেষ করে Physical Damage বা গুরুতর Storage Failure-এর ক্ষেত্রে সাধারণ Servicing-এর চেয়ে বেশি বিশেষায়িত সরঞ্জাম ও জ্ঞান প্রয়োজন।

### ৬. Corporate Hardware Maintenance

বিভিন্ন Office, School, College, Hospital এবং Business Organization-এ নিয়মিত Computer Maintenance প্রয়োজন হয়। এই কাজের মধ্যে থাকতে পারে:

- Computer Inspection
- Hardware Maintenance
- Component Replacement
- Preventive Maintenance
- Hardware Inventory
- Troubleshooting

### ৭. নিজের Repairing Business

একজন Technician চাইলে নিজের Repairing Shop বা Service Center প্রতিষ্ঠা করতে পারেন।

শুরুতে সাধারণ Laptop ও Desktop Servicing দিয়ে কাজ শুরু করা যায়। দক্ষতা এবং প্রয়োজনীয় Equipment বাড়ার সঙ্গে সঙ্গে Chip-Level Repairing-এর কাজও যুক্ত করা সম্ভব।

তবে ব্যবসা শুরু করার আগে Repairing Skill, Tool Investment, Spare Parts Availability এবং Customer Handling সম্পর্কে বাস্তব অভিজ্ঞতা অর্জন করা গুরুত্বপূর্ণ।

> **এই Part-এর মূল শিক্ষা:** Hardware Repairing শেখার মাধ্যমে শুধু চাকরি নয়, Freelance Servicing, Corporate Maintenance এবং নিজের Repairing Business-এর মতো বিভিন্ন ক্ষেত্রে কাজ করার সুযোগ তৈরি হতে পারে।

## ৭. Hardware Fault-এর ধরন

Computer Hardware-এর সমস্যা বিভিন্ন ধরনের হতে পারে। একজন Technician-এর প্রথম দায়িত্ব হলো সমস্যার ধরন বুঝতে পারা।

একটি Laptop চালু হচ্ছে না - এটি একটি **Symptom** বা লক্ষণ। কিন্তু এর পেছনে Power Circuit, RAM, BIOS, CPU অথবা অন্য কোনো Hardware-এর সমস্যা থাকতে পারে।

তাই **Symptom** এবং **Actual Fault**-এর মধ্যে পার্থক্য বুঝতে হবে।

### ১. Power-Related Fault

Power-Related Fault হলে Computer প্রয়োজনীয় বিদ্যুৎ পায় না অথবা Power Management সঠিকভাবে কাজ করে না।

**লক্ষণ:**

- Power Button চাপলে কোনো Response নেই।
- Charging Indicator জ্বলে না।
- Adapter লাগালে Power আসে না।
- Laptop চালু হয়ে সঙ্গে সঙ্গে বন্ধ হয়ে যায়।

**সম্ভাব্য কারণ:**

- Faulty Adapter
- Damaged DC Jack
- Open Fuse
- Shorted MOSFET
- Faulty Charging IC
- Power Rail Short Circuit

### ২. Display-Related Fault

**লক্ষণ:**

- Laptop চালু হয়, কিন্তু Display আসে না।
- Display Flickering করে।
- Screen-এ Vertical বা Horizontal Line দেখা যায়।
- Display-তে কোনো Image নেই।
- External Monitor-এ Image আসে, কিন্তু Internal Display-তে আসে না।

**সম্ভাব্য কারণ:**

- Display Panel Damage
- Display Cable Fault
- Connector Damage
- Backlight Circuit Fault
- GPU বা Display Controller-সংক্রান্ত সমস্যা

### ৩. RAM-Related Fault

**লক্ষণ:**

- Computer Boot হয় না।
- Beep Code পাওয়া যায়।
- Display আসে না।
- বারবার Restart হয়।
- Memory Error দেখা যায়।

**সম্ভাব্য কারণ:**

- Faulty RAM
- RAM Slot Damage
- RAM Contact Dirty
- RAM Power Circuit Fault
- Memory Controller সমস্যা

### ৪. Storage-Related Fault

**লক্ষণ:**

- Operating System Boot হয় না।
- Storage Device শনাক্ত হয় না।
- Boot Device Not Found দেখায়।
- File Read করতে সমস্যা হয়।
- Computer অস্বাভাবিক ধীরগতিতে কাজ করে।

**সম্ভাব্য কারণ:**

- Faulty HDD বা SSD
- Damaged SATA Connector
- NVMe Slot Problem
- Storage Firmware Fault
- File System Corruption

### ৫. Overheating Fault

**লক্ষণ:**

- Laptop অতিরিক্ত গরম হয়।
- Fan খুব দ্রুত ঘোরে।
- Performance কমে যায়।
- কিছুক্ষণ পর Computer বন্ধ হয়ে যায়।

**সম্ভাব্য কারণ:**

- Dust Accumulation
- Faulty Cooling Fan
- Poor Heatsink Contact
- Dried Thermal Paste
- Damaged Thermal Pad
- Airflow Blockage

### ৬. Charging-Related Fault

**লক্ষণ:**

- Battery Charge হয় না।
- Charging Indicator বারবার জ্বলে-নিভে।
- Charger লাগালে Laptop চলে, কিন্তু Battery Charge হয় না।
- Battery Percentage বাড়ে না।

**সম্ভাব্য কারণ:**

- Faulty Adapter
- Charging Port Damage
- Charging IC Fault
- Battery Failure
- Charging MOSFET Fault
- Battery Communication Problem

### ৭. Physical Damage

**লক্ষণ:**

- USB Port ভাঙা।
- Charging Connector নড়াচড়া করে।
- Laptop পড়ে গিয়ে Display ভেঙে গেছে।
- Motherboard-এর কোনো Connector ক্ষতিগ্রস্ত।
- PCB Track ছিঁড়ে গেছে।

এ ধরনের সমস্যায় Mechanical Inspection-এর পাশাপাশি Electrical Testing প্রয়োজন হতে পারে।

### ৮. Liquid Damage

Laptop-এর ওপর পানি, চা, কফি বা অন্য কোনো তরল পড়ে গেলে Motherboard-এর Circuit ক্ষতিগ্রস্ত হতে পারে।

Liquid Damage-এর কারণে:

- Corrosion হতে পারে।
- Component-এর Pin নষ্ট হতে পারে।
- PCB Track ক্ষতিগ্রস্ত হতে পারে।
- Short Circuit হতে পারে।
- Connector-এর Contact নষ্ট হতে পারে।

![Liquid Damage-এর ফলে PCB ও IC Pin-এ সৃষ্ট Corrosion](/images/volume-01/part-01/liquid-damage-corrosion.jpg)

> **সতর্কতা:** Liquid Damage হলে প্রথম কাজ হলো নিরাপদে Power বিচ্ছিন্ন করা। Battery সংযোগ বিচ্ছিন্ন না করে Laptop চালু করার চেষ্টা করা উচিত নয়।

### Fault Diagnosis-এর একটি গুরুত্বপূর্ণ নিয়ম

কোনো একটি লক্ষণ দেখেই Component পরিবর্তন করা যাবে না।

উদাহরণস্বরূপ, Laptop-এর Display না এলে সরাসরি RAM পরিবর্তন করা সঠিক Diagnosis নয়। প্রথমে Power, RAM, Display Cable, External Display এবং প্রয়োজন অনুযায়ী Motherboard Circuit পরীক্ষা করতে হবে।

## ৮. প্রয়োজনীয় Basic Knowledge

Hardware Repairing ভালোভাবে শিখতে হলে শুধু Tools-এর নাম জানলেই হবে না। কয়েকটি মৌলিক বিষয়ে পরিষ্কার ধারণা থাকতে হবে।

### ১. Basic Electronics

আপনাকে জানতে হবে:

- Voltage কী?
- Current কী?
- Resistance কী?
- Power কী?
- AC ও DC কী?
- Ohm's Law কী?
- Series ও Parallel Circuit কী?
- Short Circuit ও Open Circuit কী?

এই বিষয়গুলো না বুঝলে Motherboard-এর Circuit Diagnosis করা কঠিন হবে।

### ২. Electronic Components

প্রতিটি Component-এর নাম, Symbol, কাজ এবং Testing Method জানতে হবে। যেমন:

- Resistor
- Capacitor
- Diode
- MOSFET
- Transistor
- Inductor
- Fuse
- IC

![বিভিন্ন আকারের SMD Ceramic Capacitor - আঙুলের ডগায় তুলনামূলক আকার](/images/volume-01/part-01/electronic-components.jpg)

### ৩. Multimeter Operation

Multimeter Hardware Repairing-এর সবচেয়ে গুরুত্বপূর্ণ Diagnostic Tools-এর একটি। আপনাকে শিখতে হবে:

- DC Voltage Measurement
- AC Voltage Measurement
- Resistance Measurement
- Continuity Test
- Diode Mode
- Capacitance Measurement
- Current Measurement

বিশেষ করে Voltage ও Resistance Measurement করার সময় সঠিক Mode এবং Probe Connection নির্বাচন করতে হবে।

![Digital Multimeter (Fluke 115) - Voltage, Resistance, Continuity, Diode ও Capacitance Mode](/images/volume-01/part-01/digital-multimeter.jpg)

### ৪. Soldering Knowledge

Motherboard Repairing-এর জন্য Soldering জানা অত্যন্ত গুরুত্বপূর্ণ। আপনাকে জানতে হবে:

- Soldering Iron কীভাবে ব্যবহার করতে হয়।
- Flux কেন ব্যবহার করা হয়।
- Solder Wire কীভাবে নির্বাচন করতে হয়।
- SMD Component কীভাবে Remove করতে হয়।
- নতুন Component কীভাবে Install করতে হয়।
- PCB Pad কীভাবে নিরাপদ রাখতে হয়।

### ৫. PCB Understanding

Motherboard-এর Track, Pad, Via, Ground এবং Power Line চিনতে জানতে হবে।

পরবর্তী পর্যায়ে Schematic Diagram ও Boardview ব্যবহার করে Circuit অনুসরণ করতে হবে।

### ৬. Computer Hardware Architecture

CPU, RAM, Storage, BIOS, EC, Power Circuit এবং অন্যান্য Hardware কীভাবে কাজ করে তা বুঝতে হবে।

### ৭. Troubleshooting Skill

Troubleshooting হলো সমস্যার কারণ পর্যায়ক্রমে খুঁজে বের করার পদ্ধতি।

একজন ভালো Technician সব সময় নির্দিষ্ট ধাপে পরীক্ষা করেন। তিনি অপ্রয়োজনীয়ভাবে Component পরিবর্তন করেন না।

## ৯. Hardware Repairing-এর কাজের ধাপ

একটি Computer Repair করার সময় নির্দিষ্ট Workflow অনুসরণ করা উচিত।

### Step 01: Customer-এর কাছ থেকে সমস্যা জানা

প্রথমে Customer-এর কাছ থেকে জানতে হবে:

- কী সমস্যা হচ্ছে?
- সমস্যাটি কখন থেকে শুরু হয়েছে?
- Laptop পড়ে গিয়েছিল কি না?
- Liquid Damage হয়েছিল কি না?
- আগে অন্য কোথাও Repair করা হয়েছে কি না?
- সমস্যাটি সব সময় হয়, নাকি মাঝে মাঝে হয়?

Customer-এর বর্ণনা Diagnosis-এর জন্য গুরুত্বপূর্ণ, তবে সেটিই চূড়ান্ত প্রমাণ নয়।

### Step 02: Physical Inspection

Computer খোলার আগে বাইরের অবস্থা পরীক্ষা করতে হবে। পরীক্ষা করুন:

- Body Damage
- Display Damage
- Charging Port
- USB Port
- Keyboard
- Hinge
- Screw Condition
- Liquid Damage-এর দৃশ্যমান চিহ্ন

### Step 03: Safety Preparation

Repairing শুরু করার আগে:

1. Laptop বন্ধ করুন।
2. Charger বিচ্ছিন্ন করুন।
3. প্রয়োজন অনুযায়ী Internal Battery Disconnect করুন।
4. ESD Protection ব্যবহার করুন।
5. কাজের জায়গা পরিষ্কার রাখুন।

> **সতর্কতা:** Desktop-এর ক্ষেত্রে PSU থেকে AC Power Cable বিচ্ছিন্ন করতে হবে। PSU-এর ভেতরে বিপজ্জনক Voltage থাকতে পারে, তাই প্রশিক্ষণ ছাড়া PSU খুলে কাজ করা উচিত নয়।

### Step 04: Initial Testing

সমস্যা অনুযায়ী প্রাথমিক পরীক্ষা করুন। যেমন:

- Charger Voltage পরীক্ষা।
- Battery Condition পরীক্ষা।
- RAM Reseat করে দেখা।
- Storage Detection পরীক্ষা।
- External Display দিয়ে পরীক্ষা।
- Power Button ও Connector পরীক্ষা।

### Step 05: Diagnosis

প্রাথমিক পরীক্ষায় সমস্যা সমাধান না হলে প্রয়োজন অনুযায়ী Multimeter, DC Power Supply, Schematic Diagram এবং অন্যান্য Diagnostic Tools ব্যবহার করুন।

### Step 06: Repairing

Fault শনাক্ত হওয়ার পর Repairing শুরু করুন। যেমন:

- Damaged Connector Replacement
- Faulty Fuse Replacement
- MOSFET Replacement
- Charging Circuit Repair
- Broken Track Repair

### Step 07: Final Testing

Repairing শেষ হলে পরীক্ষা করুন:

- Computer Power On হচ্ছে কি না।
- Display ঠিক আছে কি না।
- Keyboard ও Touchpad কাজ করছে কি না।
- USB Port কাজ করছে কি না।
- Charging হচ্ছে কি না।
- Fan সঠিকভাবে কাজ করছে কি না।
- অতিরিক্ত Heating হচ্ছে কি না।

### Step 08: Customer Handover

Customer-কে সমস্যার কারণ, কী কাজ করা হয়েছে এবং কোন Component পরিবর্তন করা হয়েছে তা পরিষ্কারভাবে জানাতে হবে।

## ১০. Safety ও Precautions

Hardware Repairing-এর সময় সামান্য অসতর্কতার কারণে Motherboard, Component এমনকি Technician নিজেও ক্ষতিগ্রস্ত হতে পারেন।

তাই Safety কোনো ঐচ্ছিক বিষয় নয়। এটি Repairing-এর বাধ্যতামূলক অংশ।

### ১. Power Disconnect

Laptop খোলার আগে Charger বিচ্ছিন্ন করতে হবে। Internal Battery থাকলে Motherboard-এ কাজ করার আগে সেটি Disconnect করতে হবে।

### ২. ESD Protection

মানবদেহে জমে থাকা Static Electricity সংবেদনশীল Electronic Component নষ্ট করতে পারে। তাই ESD-Safe Wrist Strap এবং Anti-Static Mat ব্যবহার করা উচিত।

### ৩. Capacitor Safety

কিছু Circuit-এ Power বিচ্ছিন্ন করার পরও Capacitor-এ Charge থাকতে পারে। বিশেষ করে Desktop PSU এবং High-Voltage Circuit-এ বিপজ্জনক Charge থাকতে পারে।

প্রশিক্ষণ ও উপযুক্ত Equipment ছাড়া এসব Circuit স্পর্শ করা যাবে না।

### ৪. Correct Tool ব্যবহার

ভুল Screwdriver ব্যবহার করলে Screw-এর Head নষ্ট হতে পারে। ভুল Tweezer বা Metal Tool দিয়ে Connector খোলার সময় PCB ক্ষতিগ্রস্ত হতে পারে।

### ৫. Soldering Safety

Soldering Iron এবং Hot Air Station-এর Tip বা Nozzle অত্যন্ত গরম থাকে।

- গরম Tip হাতে স্পর্শ করবেন না।
- কাজের জায়গায় Ventilation রাখুন।
- ধোঁয়া সরাসরি শ্বাসের সঙ্গে গ্রহণ করবেন না।
- গরম Tool নিরাপদ Stand-এ রাখুন।
- কাজ শেষে Power বন্ধ করুন।

### ৬. Battery Safety

Laptop Battery-তে Lithium-Ion বা Lithium-Polymer Cell থাকতে পারে। Battery ফুলে গেলে, ফুটো হলে বা অস্বাভাবিক গরম হলে সেটি ব্যবহার করা উচিত নয়।

Battery-তে ছিদ্র করা, চাপ দেওয়া বা আগুনের কাছে রাখা বিপজ্জনক।

### ৭. Component Handling

Electronic Component খোলার সময় অতিরিক্ত চাপ প্রয়োগ করবেন না। Connector খোলার আগে Locking Mechanism বুঝে নিতে হবে। ZIF Connector-এর Lock না খুলে Cable টানলে Connector ভেঙে যেতে পারে।

## ১১. ESD কী এবং কেন ক্ষতিকর?

ESD-এর পূর্ণরূপ **Electrostatic Discharge**।

দুটি বস্তুর মধ্যে Static Electricity জমে থাকার পর তাদের মধ্যে হঠাৎ Electrical Charge স্থানান্তরিত হলে তাকে Electrostatic Discharge বলা হয়।

**সহজ উদাহরণ:** শীতকালে বা শুষ্ক পরিবেশে কার্পেটের ওপর হাঁটার পর ধাতব কোনো বস্তু স্পর্শ করলে অনেক সময় ছোট একটি Shock অনুভব হয়। এটি Static Electricity Discharge-এর পরিচিত উদাহরণ।

মানুষের শরীরেও Static Charge জমতে পারে। কিন্তু Electronic Component-এর ক্ষেত্রে খুব অল্প পরিমাণ Discharge-ও ক্ষতিকর হতে পারে।

### ESD কেন ক্ষতিকর?

Motherboard-এর অনেক Component Semiconductor Technology দিয়ে তৈরি। যেমন:

- CPU
- RAM
- MOSFET
- BIOS IC
- Controller IC
- GPU

এসব Component-এর ভেতরে অত্যন্ত ক্ষুদ্র Semiconductor Structure থাকে।

ESD-এর কারণে:

- Internal Semiconductor Junction Damage হতে পারে।
- Component সম্পূর্ণ নষ্ট হতে পারে।
- Component-এর কার্যক্ষমতা কমে যেতে পারে।
- Intermittent Fault তৈরি হতে পারে।
- ভবিষ্যতে Component Failure হতে পারে।

সব ESD Damage সঙ্গে সঙ্গে বোঝা যায় না। কোনো Component বাইরে থেকে ঠিক দেখালেও তার ভেতরে ক্ষতি হতে পারে।

### ESD Protection-এর উপায়

![ESD Protection সরঞ্জাম - Anti-Static Mat ও Wrist Strap-সহ Laptop কাজের জায়গা](/images/volume-01/part-01/esd-protection.jpg)

1. **Anti-Static Wrist Strap:** এটি হাতে পরা হয় এবং সঠিক ESD Grounding Point-এর সঙ্গে সংযুক্ত থাকে। এটি শরীরে জমে থাকা Static Charge নিয়ন্ত্রিতভাবে Discharge হতে সাহায্য করে।
2. **Anti-Static Mat:** Motherboard ও Electronic Component রাখার জন্য ESD-Safe Work Surface হিসেবে ব্যবহার করা হয়।
3. **ESD-Safe Tools:** বিশেষভাবে তৈরি Tweezer, Brush এবং অন্যান্য Tool ব্যবহার করলে ESD Risk কমানো যায়।
4. **Component Handling:** IC বা Electronic Component ধরার সময় সম্ভব হলে এর Pin বা Contact Area স্পর্শ না করে Body-এর উপযুক্ত অংশ ধরে কাজ করতে হবে।
5. **Proper Storage:** Electronic Component ESD-Safe Bag-এ সংরক্ষণ করা উচিত।

> **গুরুত্বপূর্ণ সতর্কতা:** ESD Wrist Strap কখনো সরাসরি AC Mains-এর Live বা Neutral লাইনে সংযুক্ত করা যাবে না। উপযুক্ত ESD Grounding ব্যবস্থা ব্যবহার করতে হবে।

## ১২. Professional Technician-এর দক্ষতা ও দায়িত্ব

একজন Professional Hardware Technician শুধু Computer খুলতে বা Component পরিবর্তন করতে জানলেই দক্ষ হয়ে যান না। তাঁকে Technical Knowledge, Practical Skill, Diagnosis, Safety এবং Customer Handling - সবকিছুতে দক্ষ হতে হয়।

### ১. Technical Knowledge

একজন Technician-এর জানতে হবে:

- Computer Hardware Architecture
- Basic Electronics
- Electronic Component
- Power Circuit
- Motherboard Layout
- BIOS ও Firmware
- Soldering Technology
- PCB Repairing

### ২. Diagnostic Skill

সমস্যার প্রকৃত কারণ শনাক্ত করার দক্ষতা থাকতে হবে। একজন ভালো Technician অনুমানের ওপর নির্ভর না করে Measurement এবং Logical Troubleshooting করেন।

### ৩. Tool Operation

প্রয়োজনীয় Tool সঠিকভাবে ব্যবহার করতে জানতে হবে। যেমন:

- Digital Multimeter
- DC Power Supply
- Soldering Station
- Hot Air Station
- Microscope
- BIOS Programmer
- Oscilloscope

### ৪. Patience ও Attention to Detail

Motherboard Repairing-এ অনেক সময় খুব ছোট Component নিয়ে কাজ করতে হয়। একটি ভুল Measurement, অতিরিক্ত Heat অথবা ভুলভাবে বসানো Component পুরো Board-এর ক্ষতি করতে পারে।

তাই ধৈর্য ও মনোযোগ অত্যন্ত গুরুত্বপূর্ণ।

### ৫. Documentation

একজন Professional Technician-এর উচিত প্রতিটি Repairing-এর তথ্য সংরক্ষণ করা। যেমন:

- Customer-এর সমস্যা
- Laptop Model
- Motherboard Model
- Diagnosis Result
- Faulty Component
- Repairing Details
- Replacement Part
- Final Testing Result

এতে ভবিষ্যতে একই ধরনের সমস্যা সমাধান করা সহজ হয়।

### ৬. Customer Communication

Customer-কে সমস্যার প্রকৃত অবস্থা সহজ ভাষায় বুঝিয়ে বলতে হবে। কোনো সমস্যা নিশ্চিত না হয়ে অযথা বড় ধরনের Repairing-এর কথা বলা উচিত নয়।

কাজের খরচ, সময় এবং Warranty বা Service Policy থাকলে তা আগে থেকেই পরিষ্কার করতে হবে।

### ৭. Professional Ethics

- Customer-এর ব্যক্তিগত Data গোপন রাখতে হবে।
- অনুমতি ছাড়া ব্যক্তিগত File দেখা যাবে না।
- অপ্রয়োজনীয় Component পরিবর্তনের পরামর্শ দেওয়া যাবে না।
- নষ্ট Component পরিবর্তন করলে Customer-কে জানাতে হবে।
- নিজের দক্ষতার বাইরে ঝুঁকিপূর্ণ কাজ এড়িয়ে চলতে হবে।
- Repairing-এর পর যথাযথ Testing করতে হবে।

## Part 01-এর Practical Exercise

নিচের প্রশ্নগুলোর উত্তর নিজে দেওয়ার চেষ্টা করুন। এগুলো Part 01-এর শেখা বিষয়গুলো যাচাই করার জন্য।

1. Computer Hardware Repairing বলতে কী বোঝায়?
2. Hardware Technician ও Chip-Level Technician-এর মধ্যে পাঁচটি পার্থক্য লিখুন।
3. Motherboard-এর প্রধান কাজ কী?
4. CPU, RAM এবং Storage-এর কাজ কী?
5. Laptop ও Desktop Motherboard-এর মধ্যে পার্থক্য কী?
6. Power-Related Fault-এর পাঁচটি লক্ষণ লিখুন।
7. Short Circuit এবং Open Circuit কী?
8. ESD কীভাবে Electronic Component নষ্ট করতে পারে?
9. Repairing শুরু করার আগে কী কী Safety Precaution নিতে হবে?
10. একজন Professional Technician-এর অন্তত পাঁচটি গুরুত্বপূর্ণ দক্ষতা লিখুন।

## গুরুত্বপূর্ণ বিষয় মনে রাখুন

- Hardware Repairing-এর মূল ভিত্তি হলো Diagnosis।
- Motherboard Computer-এর প্রধান Circuit Board।
- Chip-Level Repairing-এর জন্য Electronics ও Circuit Understanding প্রয়োজন।
- Multimeter হলো Hardware Diagnosis-এর অন্যতম গুরুত্বপূর্ণ Tool।
- Repairing-এর আগে Power Isolation এবং ESD Protection নিশ্চিত করতে হবে।
- কোনো Component পরিবর্তনের আগে Fault-এর প্রকৃত কারণ শনাক্ত করতে হবে।

> **Part 01 সম্পন্ন**
