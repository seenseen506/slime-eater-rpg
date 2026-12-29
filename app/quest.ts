export const modes = [
  ["ผจญภัย", "60 ชั้น · รับงานชั้น 5 และกลับไปชั้น 8 ของแต่ละเขตเพื่อเปิดตลาดลับ", 60],
  ["Endless", "เปลี่ยนกฎหลังบอสทุก 10 ชั้น · สะสมสัญญาทุก 60 ชั้น", 0],
  ["รอบสั้น", "ลุย 12 ชั้น เริ่มระดับ 2 พร้อมแก่นหนึ่งชิ้น · เติบโตครั้งละ 3 ระดับ", 12],
  ["บอสรัช", "ประลองกับบอสทั้ง 6 ตัว รับพลังพิเศษหลังชนะ", 6],
  ["รายวัน", "18 ชั้น ชุดด่านเปลี่ยนทุกเที่ยงคืนเวลาไทย", 18],
  ["ฝันร้าย", "60 ชั้น ศัตรูชั้นยอดบ่อยขึ้น โจมตีแรงขึ้น 25% · ระวังบอสหลอกชาร์จ", 60],
  ["ชาเลนจ์", "12 ชั้น · เลือกกฎท้าทาย 1 ข้อก่อนเริ่ม · ชนะครั้งแรกปลดเหรียญและแต้มพรสวรรค์", 12],
] as const;
export const zones = ["ป่าโบราณ", "ถ้ำน้ำแข็ง", "ภูเขาไฟ", "ทะเลทราย", "ป่าต้องสาป", "วิหารมังกร"];
export const names = [
  "หมาป่าพงไพร",
  "เห็ดพิษคลั่ง",
  "ด้วงเกราะหนาม",
  "ต้นไม้เดินได้",
  "ผึ้งนักล่า",
  "ราชันกวางพฤกษา",
  "กระต่ายหิมะ",
  "โกเลมน้ำแข็ง",
  "ค้างคาวผลึก",
  "จิ้งจอกหิมะ",
  "ภูตเกล็ดหิมะ",
  "มังกรเหมันต์",
  "ซาลาแมนเดอร์",
  "หมาลาวา",
  "ปีศาจไฟ",
  "โกเลมหินหนืด",
  "วิหคเพลิง",
  "ไททันภูเขาไฟ",
  "แมงป่อง",
  "งูเห่าทราย",
  "มัมมี่",
  "ด้วงสุริยะ",
  "หนอนทราย",
  "จักรพรรดิแมงป่อง",
  "ภูตผี",
  "วิญญาณเร่ร่อน",
  "หมาป่าเงา",
  "แมงมุมราตรี",
  "อัศวินต้องสาป",
  "ราชันภูตผี",
  "มังกรน้อย",
  "การ์กอยล์",
  "ผู้พิทักษ์วิหาร",
  "มหาจอมเวท",
  "มังกรกระดูก",
  "ราชินีไฮดรา",
  "กบหยก",
  "หอยทากเห็ด",
  "ตั๊กแตนดาบคู่",
  "พญาฮูกพฤกษา",
  "เพนกวินพายุ",
  "แกะเขาน้ำแข็ง",
  "แมมมอธธารา",
  "เสือดาวหิมะ",
  "ตัวนิ่มหินหนืด",
  "อิมป์ถ่าน",
  "หมูป่าค้อนเพลิง",
  "เต่าภูเขาไฟ",
  "หมาไนเนินทราย",
  "ภูตนาฬิกาทราย",
  "แร้งปีกมีด",
  "สฟิงซ์ปริศนา",
  "อีกาเงา",
  "เทียนต้องสาป",
  "ยมทูตเคียวจันทร์",
  "จิ้งจอกเก้าหาง",
  "ปลาคาร์ปสำริด",
  "ภูตระฆัง",
  "เทวาผู้เฝ้าประตู",
  "นาคาดารา",
  "ราชันคราส",
];
export const titles = [
  "เพลิง",
  "น้ำแข็ง",
  "สายฟ้า",
  "พิษ",
  "ดูดเลือด",
  "เกราะ",
  "คลั่ง",
  "พฤกษา",
  "อัญเชิญ",
  "เงา",
  "เวทมนตร์",
  "กลืนกิน",
];
export const colors = [
  "#ff9660",
  "#8ee7ff",
  "#ffd959",
  "#bbf56e",
  "#ff829a",
  "#7eb6ff",
  "#ff765a",
  "#76f4b5",
  "#ffb8e7",
  "#c9a3ff",
  "#94baff",
  "#e99aff",
];
export const perks = [
  "เผาไหม้ · ฟื้น 4 HP ต่อเทิร์น หรือ 6 เมื่อเป็นสายหลัก",
  "สะสมความเย็นให้ครบ 3 เพื่อแช่แข็ง",
  "สายฟ้าชิ่ง · ลดแรงสวนของเป้าหมาย 25%",
  "พิษสะสมข้ามเทิร์นและแพร่ได้",
  "ดูดเลือดและทำให้เลือดไหล",
  "สร้างเกราะและสะท้อนดาเมจ",
  "เลือดยิ่งน้อยยิ่งโจมตีแรง",
  "งอกรากฟื้นฟูพลังชีวิตทุกตา",
  "บริวารช่วยตีและเพิ่มเกราะตามกำลังของกองทัพ",
  "หลบหลีกและเพิ่มคริติคอล",
  "ใช้พลังมานาเสริมดาเมจ",
  "ทำรอยล่าเพิ่มเกณฑ์กลืนกิน",
];
export const forms = [
  ["หยดไฟ", "ฟีนิกซ์อมตะ"],
  ["ละอองหิมะ", "ราชินีเหมันต์"],
  ["ประกายอัสนี", "เทพสายฟ้า"],
  ["สปอร์ตะไคร่", "อสรพิษมรกต"],
  ["เขี้ยวโลหิต", "แวมไพร์จันทรา"],
  ["อัศวินผลึก", "ป้อมปราการฟ้า"],
  ["อสูรเดือด", "จอมมารโทสะ"],
  ["ต้นอ่อน", "ผู้พิทักษ์พงไพร"],
  ["ผู้เรียกภูต", "เจ้าแห่งบริวาร"],
  ["นักล่าราตรี", "จักรพรรดิเงา"],
  ["ดาราจิ๋ว", "จอมเวทสุริยุปราคา"],
  ["นักกินแก่น", "ราชันกลืนโลก"],
];
export const palettes = ["grove", "ember", "prism"] as const;
// The three palettes are visual only. Combat bonuses follow the active path.
export const palette = (t: number) => [1, 2, 2, 0, 1, 2, 1, 0, 2, 2, 2, 0][t];
export const traits = [
  "ท่าไฟแรงขึ้น 16% · เริ่มศึกด้วยเกราะ 7",
  "แช่แข็งได้ 2 MP และเกราะ 2",
  "ท่าสายฟ้าได้เกราะ 6 · จบชุดเร่งได้เกราะ 4",
  "ศัตรูเริ่มศึกด้วยพิษ 2",
  "เลือดไหลนานขึ้น 1 เทิร์น",
  "เริ่มด้วยเกราะ 4 · สะท้อน 15%",
  "HP ต่ำกว่าครึ่ง ลดดาเมจที่รับ 27%",
  "รากฟื้นฟูอยู่นานขึ้น 1 เทิร์น",
  "เริ่มศึกพร้อมบริวาร 1 ตัว · กองทัพช่วยเสริมเกราะเมื่อลงมือ",
  "หลบสำเร็จได้พลังไม้ตาย 6%",
  "เมื่อ MP ถึงครึ่ง ลดดาเมจที่รับ 4%",
  "เกณฑ์กลืน +6% · กลืนแล้วฟื้น 3 HP",
];
export const dailyPath = (day: string) => starters[Math.floor(Date.parse(day) / 86400000) % 12];
export const starters = [11, 0, 5, 1, 2, 3, 4, 6, 7, 8, 9, 10];
export const skillNames = [
  ["ศรเพลิง", "ฝนสะเก็ดไฟ", "ปราการเพลิง", "สุริยคราส"],
  ["หอกเหมันต์", "พายุหิมะ", "โล่ผลึก", "สลายผลึก"],
  ["อัสนีฟาด", "สายฟ้าชิ่ง", "ม่านประจุ", "ฟ้าคำราม"],
  ["เขี้ยวกรด", "หมอกมรณะ", "เกราะหนาม", "พิษระบาด"],
  ["เขี้ยวโลหิต", "ฝนสีชาด", "ม่านเลือด", "จุมพิตเลือด"],
  ["โล่ศิลา", "คลื่นเหล็ก", "ป้อมฟ้า", "สะท้อนผลึก"],
  ["หมัดเดือด", "พายุคลั่ง", "เกราะอสูร", "ฟันปิดบัญชี"],
  ["รากชีวิต", "พายุใบมีด", "โล่เถาวัลย์", "ผืนป่าตื่น"],
  ["แตรสหาย", "ฝูงภูต", "ธงพิทักษ์", "ทัพสไลม์"],
  ["คมรัตติกาล", "ระบำเงา", "ผ้าคลุมเงา", "แทงจุดตาย"],
  ["ดาวตก", "ฝนดาวหาง", "ม่านมานา", "เวทสูญญากาศ"],
  ["รากล่าเหยื่อ", "วงแหวนล่า", "เยื่อชีวิต", "เขี้ยวกลืนฟ้า"],
];
export const ultNames = [
  "ฟีนิกซ์ผลาญภพ",
  "ศูนย์สัมบูรณ์นิรันดร์",
  "ทัณฑ์อัสนีสวรรค์",
  "มหาสมุทรพิษร้าย",
  "จันทราโลหิตนิรันดร์",
  "มหาป้อมเทวราช",
  "พิโรธทลายนภา",
  "พรพฤกษาโลกา",
  "กรีธาทัพจอมราชัน",
  "รัตติกาลไร้ดาว",
  "มหาซูเปอร์โนวา",
  "ปากเหวกลืนโลกา",
];
export const synergies: [number, number, string, string][] = [
  [0, 6, "โทสะเพลิง", "ท่าคลั่งโจมตีศัตรูติดไฟแรงขึ้น 25%"],
  [0, 10, "เปลวมนตรา", "ระเบิดไฟสะสมแล้วฟื้น 4 MP"],
  [1, 5, "ปราการน้ำแข็ง", "แช่แข็งแล้วได้รับเกราะ 5"],
  [1, 9, "เงาเหมันต์", "หลบสำเร็จเพิ่มความเย็น 1 ขั้น สูงสุด 2"],
  [2, 10, "ประจุเวท", "ท่าเวทมนตร์เพิ่มพลังไม้ตายอีก 5%"],
  [3, 11, "เขี้ยวพิษ", "กลืนศัตรูติดพิษแล้วฟื้น 8 HP"],
  [4, 9, "เงาโลหิต", "ท่าเงาโจมตีศัตรูเลือดไหลแรงขึ้น 25%"],
  [4, 11, "งานเลี้ยงโลหิต", "ศัตรูเลือดไหลมีเกณฑ์กลืนเพิ่ม 5%"],
  [5, 6, "หมัดเหล็ก", "เริ่มศึกด้วยเกราะ +6 · ท่าคลั่งปิดคอมโบตีทะลุเพิ่มครึ่งเกราะ"],
  [7, 8, "สวนภูต", "พฤกษาเรียกบริวารตอนเริ่มศึก · เมื่อรากทำงาน เพิ่มเกราะตามจำนวนบริวาร (ขั้นต่ำ 3)"],
  [0, 3, "พิษเพลิง", "โจมตีด้วยไฟหรือพิษ ระเบิดสถานะอีกธาตุเป็นดาเมจเพิ่ม"],
  [1, 2, "สายฟ้าเยือกแข็ง", "สายฟ้าทำดาเมจเพิ่ม 60% ต่อเป้าหมายที่มีความเย็น"],
  [4, 6, "เลือดเดือด", "ยิ่งบาดเจ็บ ท่าดูดเลือดยิ่งฟื้นมาก"],
  [5, 7, "เกราะหนาม", "สะท้อนดาเมจที่กันได้ 60%"],
  [8, 3, "บริวารพิษ", "บริวารทำให้ศัตรูติดพิษทุกเทิร์น"],
  [9, 11, "นักล่าในเงา", "กลืนได้เร็วขึ้นอีก 2% และได้พลังท่าไม้ตายเพิ่ม"],
  [7, 10, "มานาผลิบาน", "มานา +2 และเกราะ +2 เมื่อมีรากฟื้นฟู"],
  [2, 8, "ฝูงอัสนี", "สายฟ้าชิ่งเพิ่มตามจำนวนบริวาร"],
  [0, 4, "โลหิตอัคคี", "ท่าไฟหรือดูดเลือดใส่ศัตรูที่ติดอีกสถานะ ฟื้น 4 HP"],
  [1, 7, "เหมันต์พฤกษา", "เริ่มศึกมีราก 2 ตา · ศัตรูติดเย็นโดนรากฟื้นเพิ่มเกราะ 3"],
  [2, 9, "เงาอสนีบาต", "หลบสำเร็จฟื้น 2 MP และชิ่งสายฟ้า 6 ใส่ศัตรู"],
  [3, 5, "ปราการกรด", "กันดาเมจได้ใส่พิษ 2 ชั้นให้ผู้โจมตี"],
  [6, 8, "จอมทัพคลั่ง", "เมื่อมีบริวาร ท่าคลั่งเพิ่มโทสะอีก 8"],
  [10, 11, "กลืนกินดารา", "กลืนศัตรูสำเร็จฟื้น 4 MP และชาร์จไม้ตาย +15%"],
];
export const relics = [
  ["เขี้ยวหมาป่า", "โจมตีแรงขึ้น 12%"],
  ["แก่นมรกต", "HP สูงสุด +25"],
  ["เยื่อหุ้ม", "เริ่มสู้ด้วยเกราะ 12"],
  ["ถุงทหารรับจ้าง", "ทองจากการต่อสู้ +50%"],
  ["หยดมานา", "MP สูงสุด +6"],
  ["ตานักล่า", "คริติคอล +10%"],
  ["เมล็ดชีวิต", "ฟื้น 2 HP ทุกตา"],
  ["ปีกผีเสื้อ", "หลบหลีก +6%"],
  ["หินปะทุ", "กดป้องกันขณะศัตรูติดไฟเพื่อยืดไฟและรับเกราะ 5"],
  ["เข็มพิษ", "ท่าปิดฉากรีดพิษเป็นดาเมจอีกเท่าตัว แลกกับพิษลดครึ่งหนึ่ง"],
  ["หิมะนิรันดร์", "ความเย็นเริ่มที่ 1"],
  ["กิ่งไม้ทอง", "การรักษาแรงขึ้น 25%"],
  ["ลูกแก้ว", "ใช้สกิลสลับสายแล้วฟื้น 2 MP"],
  ["หนังมังกร", "รับดาเมจน้อยลง 12%"],
  ["ตราผู้กล้า", "ตีบอสแรงขึ้น 25%"],
  ["เกราะกระจก", "สะท้อน 35% ของดาเมจที่กันได้"],
  ["กำไลแม่มด", "สกิลใช้ MP น้อยลง 1"],
  ["ขนนกอาทิตย์", "เริ่มต่อสู้ด้วยพลังท่าไม้ตาย +25"],
  ["แหวนคอมโบ", "ใช้ท่าปิดฉากด้วยคอมโบ 3 ขึ้นไปแล้วคืน 2 แต้ม"],
  ["หัวใจทมิฬ", "เมื่อ HP ต่ำกว่าครึ่ง โจมตี +30%"],
  ["เปลือกหอย", "สร้างเกราะเพิ่ม 50%"],
  ["มงกุฎสไลม์", "ป้องกันเพื่อขยายเกณฑ์กลืน 8% ในตาถัดไป"],
  ["เศษดาว", "ใช้ท่าไม้ตายแล้วฟื้น 20 HP"],
  ["กรงเล็บ", "ท่าที่ใช้คอมโบเต็มจะคริติคอลแน่นอน"],
  ["ป้ายกองทัพ", "เริ่มสู้พร้อมบริวาร 1 ตัว"],
  ["หอกลม", "โจมตีเทิร์นแรกแรงขึ้น 45%"],
  ["นาฬิกาทราย", "คูลดาวน์สกิลลดลง 1 ตา"],
  ["ปีกทมิฬ", "หลบสำเร็จแล้วฟื้น 8 HP"],
  ["เหรียญกษัตริย์", "ร้านค้าลดราคา 30%"],
  ["มรกตภูต", "บริวารโจมตีแรงขึ้น 60%"],
  ["ดอกไม้พันปี", "ชนะภายใน 4 เทิร์น ฟื้นเพิ่ม 12 HP"],
  ["ไข่มังกร", "ผ่านอีก 5 ชั้นแล้วเรียกมังกรช่วยโจมตี"],
  ["หัวใจอมตะ", "คืนชีพ 50% หนึ่งครั้งต่อรอบ"],
  ["ผลึกสะท้อน", "มีโอกาส 20% ทำดาเมจซ้ำ"],
  ["ดวงตาโกลาหล", "สุ่มเอฟเฟกต์ธาตุเพิ่มในการโจมตี"],
  ["ดาวหาง", "ไม้ตายใช้ MP ที่เหลือทั้งหมดเพื่อเพิ่มดาเมจ 3% ต่อ MP"],
  ["บัลลังก์ปีศาจ", "ดาเมจ +5% ต่อสายที่ปลดล็อก"],
  ["จิตราชัน", "กลืนแล้วฟื้น 20 HP และมานาเต็ม"],
  ["ห่วงเวลา", "ท่าไม้ตายหยุดศัตรูทุกตัว 1 ตา"],
  ["ดวงใจทะเล", "ท่ากระแทกทำดาเมจตาม HP สูงสุดอีก 10%"],
  ["สัญญาปีศาจ", "ทุกสกิลใช้ HP แทน MP · สกิลทุกท่าแรงขึ้น 30%"],
  ["มงกุฎราชาฝูง", "ผู้เล่นตีเบาลง 25% · บริวารทุกตัวตี 2 ครั้งต่อตา"],
  ["หัวใจนิรันดร์", "ห้ามฟื้น HP ระหว่างสู้ · คืนชีพ 80% หนึ่งครั้ง และตีแรง +20%"],
  ["นาฬิกาย้อนเวลา", "กดใช้ · ย้อน HP/MP/เกราะของตัวเองกลับ 1 เทิร์นและล้างพิษ"],
  ["ตะวันแตกดับ", "ไม้ตายระเบิดไฟก่อนออกท่า เจาะเกราะ 6 ต่อชั้น ดับไฟหลังออกท่า"],
  ["โล่จันทรคราส", "ตั้งรับแล้วขโมยเกราะที่เหลือของเป้าสูงสุด 15"],
  ["จักรย้อนดารา", "ใช้สกิลต่างสายติดกัน รีเซ็ตเวลาพักสกิลก่อนหน้า"],
  ["ขลุ่ยพงไพร", "เริ่มศึกเรียกบริวารเพิ่ม 1 ตัว ตั้งรับฟื้นบริวารตัวละ 8 HP"],
  ["เขี้ยวจันทร์ดับ", "คริติคอลใส่เป้าที่เลือดไหล ฟื้น 9 HP"],
  ["กรามบรรพกาล", "กระแทกประทับรอยล่า 3 ตา กลืนสำเร็จได้เกราะ 18 และ 3 MP"],
];
export const modifiers = ["สายธารมานา", "แสงจันทร์", "พายุหนาม", "พรตะวัน", "หมอกพิษ", "คืนดาวตก"];
export const rules = [
  "ฟื้น MP เพิ่ม 2 ต่อเทิร์น",
  "คริติคอลของทั้งสองฝ่ายมีพลังเพิ่ม",
  "ทุก 3 ตาทั้งสองฝ่ายเสีย HP 4%",
  "ฟื้นฟูแรงขึ้น 35%",
  "เริ่มสู้ด้วยพิษทั้งสองฝ่าย",
  "พลังท่าไม้ตายเพิ่มเร็วขึ้น",
];
export const affixes = [
  "ดูดเลือด",
  "หุ้มเกราะ",
  "สะท้อน",
  "คลั่ง",
  "หลบหลีก",
  "พิษร้าย",
  "ด่านเหล็ก",
  "สูบมนตรา",
  "ล่าแต้ม",
];
export const affixTips = [
  "ฟื้นครึ่งหนึ่งของดาเมจที่ทำได้",
  "ได้เกราะใหม่ทุกตาที่ 3",
  "สะท้อน 10% ของดาเมจตรง",
  "โจมตีแรงขึ้นเมื่อบาดเจ็บ",
  "หลบการโจมตีทุกตาที่ 4",
  "โจมตีแล้วติดพิษ",
  "เริ่มศึกด้วยเกราะเท่าพลังโจมตี",
  "ทำให้เสีย HP แล้วดูด 2 MP",
  "โจมตีแรงขึ้น 35% เมื่อคอมโบถึง 3",
];
export const phases = ["คำราม", "คลุ้มคลั่ง", "พิโรธ"];
export const moves = [
  "โจมตี",
  "ชาร์จ",
  "ตั้งรับ",
  "ฟื้นฟู",
  "พ่นพิษ",
  "เรียกพวก",
  "ดูดมานา",
  "หลบหลีก",
  "ตรึง",
  "สลับธาตุ",
  "ดูดเลือด",
  "ชิงเกราะ",
];
const patterns = [
  "0102",
  "4031",
  "2011",
  "0321",
  "1704",
  "5013021",
  "7010",
  "2081",
  "6071",
  "8701",
  "3810",
  "8012561",
  "4010",
  "1102",
  "6901",
  "2101",
  "3107",
  "1209510",
  "4102",
  "7401",
  "3b01",
  "20b1",
  "1701",
  "4512b10",
  "6701",
  "9361",
  "a10a",
  "8401",
  "2b10",
  "a156910",
  "1901",
  "2701",
  "2b81",
  "9601",
  "a120",
  "95014a1",
  "4071",
  "2304",
  "01710",
  "04213",
  "0617",
  "2010",
  "21018",
  "70180",
  "2b10",
  "4010",
  "10b10",
  "21040",
  "0716",
  "2800",
  "10b70",
  "86012",
  "6041",
  "a240",
  "a0610",
  "760a1",
  "02a1",
  "3602",
  "210b1",
  "1b602",
  "20104",
];
const affinities = [
  6, 3, 5, 7, 8, 7, 1, 5, 9, 1, 10, 1, 0, 6, 4, 0, 2, 0, 3, 3, 4, 5, 11, 6, 9, 10, 9, 3, 5, 9, 0, 5, 7, 10, 4,
  11, 7, 3, 6, 8, 1, 5, 1, 9, 5, 0, 6, 0, 9, 10, 2, 5, 9, 4, 11, 9, 7, 10, 5, 2, 10,
];
export const weak = [1, 0, 5, 7, 10, 2, 4, 0, 3, 11, 9, 6];
export type Foe = {
  pressure?: number;
  broken?: boolean;
  exposed?: boolean;
  safeThrough?: number;
  counterAt?: number;
  plan?: { turn: number; type: number };
  role?: "root" | "vent" | "toxin" | "regen";
  duel?: boolean;
  capturedPhase?: number;
  smog?: number;
  landing?: number;
  id: number;
  hp: number;
  max: number;
  atk: number;
  shield: number;
  bleed: number;
  burn: number;
  venom: number;
  cold: number;
  mark: number;
  phase: number;
  phaseTurn?: number;
  mod: number;
  element: number;
  stun: number;
};
export type Room =
  | "fight"
  | "swarm"
  | "elite"
  | "boss"
  | "camp"
  | "shop"
  | "shrine"
  | "chest"
  | "portal"
  | "traveller"
  | "secret"
  | "trial";
export type Route = { kind: Room; lane: number; enemy: number };
export const rooms: Record<Room, [string, string]> = {
  fight: ["ออกล่า", "เลือกฟื้นฟู เติบโต หรือเพิ่มพลังโจมตี"],
  swarm: ["ฝูงอสูร", "สู้พร้อมกัน 2 ตัว ทองและรางวัลเพิ่ม"],
  elite: ["นักล่าชั้นยอด", "การ์ดทองให้สมบัติและ DNA"],
  boss: ["ผู้ครองเขต", "เปิดเขตใหม่ · การ์ดทองให้สมบัติและ DNA"],
  camp: ["แคมป์", "ฟื้น HP หรือฝึกฝน"],
  shop: ["ตลาดพเนจร", "ซื้อสมบัติหรือเติมพลังด้วยทอง"],
  shrine: ["แท่นบูชา", "เลือกสายรองหรือขอพร"],
  chest: ["หีบปริศนา", "อาจพบสมบัติหรือกับดัก"],
  portal: ["ประตูมิติ", "เรียนพลังหรือคว้าทอง"],
  traveller: ["ผู้พเนจร", "รับภารกิจหรือขอเสบียง"],
  secret: ["ห้องลับ", "ฝึกสายหลักหรือสายรอง"],
  trial: ["บททดสอบ", "ชนะใน 6 ตาเพื่อรับสมบัติชั้นสูง"],
};
export type Screen = "oath" | "map" | "battle" | "reward" | "event" | "shop" | "relic" | "clear" | "loss";
export type Run = {
  defeat?: { cause: string; advice: string };
  rulesVersion?: number;
  usedTerrain?: boolean;
  // Missing on older runs. Their current and future loot must keep the original table.
  dropVersion?: 24;
  v: ReturnType<typeof buildState>;
  mode: number;
  day: string;
  seed: number;
  worldSeed: number;
  oath: number;
  floor: number;
  lane: number;
  screen: Screen;
  hp: number;
  max: number;
  mp: number;
  cap: number;
  guard: number;
  power: number;
  charge: number;
  combo: number;
  rank: number[];
  primary: number;
  skills: number[]; // Active path skills only. Basic attacks and Devour never occupy these slots.
  relics: number[];
  essence: number[];
  gold: number;
  score: number;
  kills: number;
  eaten: number;
  revived: boolean;
  egg: number;
  quest: number;
  enemies: Foe[];
  target: number;
  turn: number;
  pet: number;
  roots: number;
  poison: number;
  dodge: number;
  cd: Record<number, number>;
  damage: number;
  room: Room;
  options: number[];
  log: string[];
  last: number;
  ult: number;
  bonus: number;
  talents: number[];
  found: number[];
  visited: number[];
  forms: number[];
  prize: string;
  reroll: number;
  ascension?: number;
};
export type Wallet = { essence: number; crystals: number; research: number };
function amount(n?: number) {
  return n !== undefined && Number.isSafeInteger(n) && n > 0 ? n : 0;
}
function wallet(w?: Wallet): Wallet {
  return { essence: amount(w?.essence), crystals: amount(w?.crystals), research: amount(w?.research) };
}
export type Profile = {
  wallet: Wallet;
  legacy?: Legacy;
  research?: Research;
  dnaSets?: (Sample[] | null)[];
  huntTarget?: number;
  setTarget?: number;
  best: number;
  depth: number;
  xp: number;
  pts: number;
  talents: number[];
  seen: number[];
  forms: number[];
  essence: number[];
  recipes?: number[];
  items: number[];
  records: number[];
  wins: number[];
  daily: string;
  dailyBest: number;
  runs: number;
  builds: number[];
  achievements?: number[];
  dress?: Dress;
  archive: RunSummary[];
  endings: number[];
  medals: number[];
  ascUnlocked?: number;
};
export const talentTree = [
  ["ป้องกัน", "พลังชีวิต", "HP เริ่มต้น +6"],
  ["บุก", "กำลัง", "โจมตี +1"],
  ["ทรัพยากร", "ขุมทรัพย์", "ทองเริ่มต้น +12"],
  ["คอมโบ", "ส่งแรง", "เพิ่มพลังท่าปิดฉากและไม้ตาย 0.5 ต่อคอมโบ"],
  ["ป้องกัน", "แนวหน้า", "เริ่มศึกด้วยเกราะ +1"],
  ["ทรัพยากร", "บ่อมานา", "MP เริ่มต้นและเพดาน +1"],
  ["บุก", "บุกทะลวง", "โจมตีปกติแรงขึ้น 1"],
  ["คอมโบ", "สะสมประจุ", "เริ่มศึกด้วยชาร์จไม้ตาย +2%"],
];
export const normalizeTalents = (levels: number[] = []) =>
  talentTree.map((_, i) => (Number.isInteger(levels[i]) ? Math.min(10, Math.max(0, levels[i])) : 0));
export const spentTalents = (profile: Profile) =>
  normalizeTalents(profile.talents).reduce((total, rank) => total + rank, 0);

export function refundTalents(profile: Profile) {
  const points = spentTalents(profile);
  profile.talents = normalizeTalents();
  profile.pts += points;
  return points;
}

export const speciesIn = (z: number) => [
  ...Array.from({ length: 6 }, (_, k) => 6 * z + k),
  ...Array.from({ length: 4 }, (_, k) => 36 + 4 * z + k),
  ...(z === 5 ? [60] : []),
];
// Keep IDs 0–17 stable for previous journals, finales and medals.
type Honor = {
  name: string;
  goal: string;
  check: (p: Profile) => boolean | undefined;
  group?: string;
  progress?: (p: Profile) => number;
  target?: number;
};
function honorGoal(
  group: string,
  name: string,
  goal: string,
  target: number,
  progress: (p: Profile) => number,
): Honor {
  return { group, name, goal, target, progress, check: (p) => progress(p) >= target };
}
const perZone = (label: string, action: string, count: number, read: (p: Profile, id: number) => boolean) =>
  zones.map((zone, i) => {
    const ids = speciesIn(i);
    return honorGoal(
      "สำรวจ",
      label + zone,
      action + "ใน" + zone + " " + count + " ชนิด",
      count,
      (p) => ids.filter((id) => read(p, id)).length,
    );
  });
const extraHonors = () => {
  const collection = (name: string, goal: string, n: number, f: (p: Profile) => number) =>
    honorGoal("สะสม", name, goal, n, f);
  const run = (name: string, goal: string, n: number, f: (p: Profile) => number) =>
    honorGoal("ผจญภัย", name, goal, n, f);
  return [
    ...titles.map((title, i) =>
      honorGoal("ชำนาญ", "ศิษย์" + title, "Path Mastery · " + title + " Lv.5", 5, (p) =>
        pathLevel(p.legacy?.paths[i].xp ?? 0),
      ),
    ),
    ...titles.map((title, i) =>
      honorGoal("ชำนาญ", "ปรมาจารย์" + title, "Path Mastery · " + title + " Lv.30", 30, (p) =>
        pathLevel(p.legacy?.paths[i].xp ?? 0),
      ),
    ),
    ...titles.map((title, i) =>
      honorGoal("วิวัฒน์", "ตำนาน" + title, "ปลดล็อกร่าง Lv.20 ของสาย" + title, 1, (p) =>
        Number(p.forms.includes(24 + i)),
      ),
    ),
    ...perZone("นักสำรวจ", "ค้นพบศัตรู", 8, (p, id) => p.seen.includes(id)),
    ...perZone("ยอดนักชิม", "กลืนศัตรู", 5, (p, id) => p.essence.includes(id)),
    ...perZone("นักวิจัย", "วิจัยถึง 5 ดาว", 4, (p, id) => p.research?.stars?.[id] === 5),
    ...["บุก", "ป้องกัน", "เวทมนตร์", "กลืนกิน", "ค้าขาย", "วิวัฒนาการ"].map((branch, i) =>
      honorGoal(
        "ต้นกำเนิด",
        "ผู้พิทักษ์แขนง" + branch,
        "เรียนพรสวรรค์แขนง" + branch + " ครบ 12 จุด",
        12,
        (p) => p.legacy?.kit.nodes.filter((n) => Math.floor(n / 12) === i).length ?? 0,
      ),
    ),
    ...[12, 25, 50].map((n, i) =>
      collection(
        ["นักขุดสมบัติ", "เจ้าของหอสมบัติ", "คลังแห่งราชา"][i],
        "พบสมบัติ " + n + " ชิ้น",
        n,
        (p) => p.items.length,
      ),
    ),
    ...[3, 10, 18].map((n, i) =>
      collection(
        ["ลองชิม", "พ่อครัวพเนจร", "เชฟแห่งแก่นอสูร"][i],
        "ค้นพบสูตรแก่น " + n + " สูตร",
        n,
        (p) => p.recipes?.length ?? 0,
      ),
    ),
    ...[12, 24, 36].map((n, i) =>
      collection(
        ["นักแปลงกาย", "พันโฉม", "สมุดร่างสมบูรณ์"][i],
        "ปลดล็อก " + n + " ร่าง",
        n,
        (p) => p.forms.length,
      ),
    ),
    ...[30, 100, 200, 305].map((n, i) =>
      collection(
        ["ผู้เพาะยีน", "นักพันธุศาสตร์", "ผู้ถอดรหัสชีวิต", "บิดาแห่งสไลม์"][i],
        "เก็บดาววิจัย DNA " + n + " ดวง",
        n,
        (p) => p.research?.stars?.reduce((sum, x) => sum + x, 0) ?? 0,
      ),
    ),
    ...[2, 3, 4, 5].map((mode, i) =>
      run(
        ["นักวิ่งสายฟ้า", "นักปราบราชัน", "ผู้พิชิตประจำวัน", "ผู้ตื่นจากฝันร้าย"][i],
        "ชนะโหมด" + modes[mode][0],
        1,
        (p) => p.wins[mode] ?? 0,
      ),
    ),
    run("ก้าวที่ห้า", "เล่นจบ 5 รอบ", 5, (p) => p.runs),
    run("ผู้เดินทางนิรันดร์", "เล่นจบ 20 รอบ", 20, (p) => p.runs),
    run("เหนือร้อยชั้น", "ถึงชั้น 100 ใน Endless", 100, (p) => p.depth),
    run("ผู้ไร้ขีดจำกัด", "ถึงชั้น 150 ใน Endless", 150, (p) => p.depth),
    run("ผู้ปีนยอดเขา", "ปลดล็อกระดับท้าทาย 5", 5, (p) => p.ascUnlocked ?? 0),
  ];
};
export const achievements: Honor[] = [
  { name: "นักชิมฝึกหัด", goal: "กลืนศัตรูชนิดแรก", check: (p: Profile) => p.essence.length > 0 },
  { name: "นักสะสม", goal: "พบสมบัติ 5 ชิ้น", check: (p: Profile) => p.items.length >= 5 },
  { name: "จ้าวการแปลงร่าง", goal: "ปลดล็อก 3 ร่าง", check: (p: Profile) => p.forms.length >= 3 },
  { name: "พิชิตด่าน", goal: "ชนะโหมดใดก็ได้", check: (p: Profile) => p.wins.some(Boolean) },
  { name: "นักเดินทาง", goal: "ถึงชั้น 20 ใน Endless", check: (p: Profile) => p.depth >= 20 },

  { name: "นักสำรวจ", goal: "พบ 10 สายพันธุ์", check: (p: Profile) => p.seen.length >= 10 },
  { name: "ผู้กลายพันธุ์", goal: "เปิด 6 ร่าง", check: (p: Profile) => p.forms.length >= 6 },
  { name: "เจ้าแห่งวิหาร", goal: "จบผจญภัย", check: (p: Profile) => p.wins[0] > 0 },
  { name: "ข้ามขีดจำกัด", goal: "Endless ชั้น 61", check: (p: Profile) => p.depth >= 61 },
  { name: "นักชิม", goal: "กลืน 36 สายพันธุ์", check: (p: Profile) => p.essence.length >= 36 },
  { name: "ผู้พิชิตระดับท้าทาย", goal: "ผ่านท้าทาย Lv.1+", check: (p: Profile) => (p.ascUnlocked ?? 0) >= 2 },
  ...["รุ่งเช้าที่วิหาร", "คาราวานกลับบ้าน", "ฟ้าที่ไร้บัลลังก์", "ผู้กลืนสุริยัน"].map((name, i) => ({
    name,
    goal: "ปลดล็อกฉากจบ " + name,
    check: (p: Profile) => p.endings?.includes(i),
  })),
  ...["ร้อยกระบวน", "อดอาหาร", "ก่อนเที่ยงคืน"].map((name, i) => ({
    name,
    goal: "ชนะชาเลนจ์ " + name,
    check: (p: Profile) => p.medals?.includes(i),
  })),
  ...extraHonors(),
];
export function profile(): Profile {
  return {
    wallet: wallet(),
    research: { stars: names.map(() => 0), loadout: [] },
    legacy: {
      kit: { nodes: [], keys: [] },
      presets: Array(5).fill(null),
      paths: titles.map(() => entry()),
      returned: 0,
    },
    best: 0,
    depth: 0,
    xp: 0,
    pts: 0,
    talents: normalizeTalents(),
    achievements: [],
    dress: plainDress(),
    archive: [],
    endings: [],
    medals: [],
    seen: [],
    forms: [],
    essence: [],
    recipes: [],
    items: [],
    records: modes.map(() => 0),
    wins: modes.map(() => 0),
    daily: "",
    dailyBest: 0,
    runs: 0,
    builds: titles.map(() => 0),
    ascUnlocked: 0,
  };
}
// Unlock content without manufacturing victories, leaderboard records or an active run.
export function unlockedProfile(): Profile {
  return {
    ...profile(),
    talents: normalizeTalents(),
    pts: 8,
    research: { stars: names.map(() => 5), loadout: [] },
    legacy: {
      kit: { nodes: all(72), keys: [10, 23] },
      presets: Array(5).fill(null),
      paths: titles.map(() => entry(undefined, true)),
      returned: 0,
    },
    ascUnlocked: 5,
    achievements: all(achievements.length),
    seen: all(names.length),
    essence: all(names.length),
    forms: all(forms.flat().length + titles.length),
    items: all(relics.length),
    recipes: all(feastRecipes.length),
    endings: all(finales.length),
    medals: all(challenges.length),
  };
}
export const level = (p: Profile) => 1 + Math.floor(Math.sqrt(p.xp / 100));
export function dayKey(now = Date.now()) {
  return new Date(now + 25200000).toISOString().slice(0, 10);
}
export function roll(seed: number) {
  let s = (seed + 0x6d2b79f5) | 0;
  s = Math.imul(s ^ (s >>> 15), s | 1);
  s ^= s + Math.imul(s ^ (s >>> 7), s | 61);
  return ((s ^ (s >>> 14)) >>> 0) / 4294967296;
}
const rnd = (r: Run) => roll(++r.seed);
const int = (r: Run, max: number) => Math.floor(rnd(r) * max);
const all = (n: number) => Array.from({ length: n }, (_, i) => i);
const add = (a: number[], v: number) => {
  if (!a.includes(v)) a.push(v);
};
export const length = (r: Run) => modes[r.mode][2];
export const span = (r: Run) => (length(r) ? length(r) / 6 : 10);
export const zone = (r: Run) => Math.floor((r.floor - 1) / span(r)) % 6;
export const cycle = (r: Run) => Math.floor((r.floor - 1) / 60);
export const weather = (r: Run) => (zone(r) + cycle(r) + r.worldSeed) % 6;
// Original IDs stay stable, including in saved combats and portrait URLs.
export const speciesZone = (id: number) =>
  id === 60 ? 5 : id < 36 ? Math.floor(id / 6) : Math.floor((id - 36) / 4);
export const secretBoss = (id: number) => id >= 36 && id < 60 && id % 4 === 3;
export const miniBoss = (id: number) => id >= 36 && id < 60 && id % 4 === 2;
export const boss = (id: number) => id === 60 || (id < 36 && id % 6 === 5) || secretBoss(id);
export const rankTitle = (id: number) =>
  id === 60
    ? "บอสสุดท้ายลับ"
    : secretBoss(id)
      ? "บอสลับ"
      : miniBoss(id)
        ? "มินิบอส"
        : boss(id)
          ? "ผู้ครองเขต"
          : "";
export const huntOpen = (r: Run, floor = r.floor) => r.v.keyFloor === floor;
export const shadowNames = ["สายตาราตรี", "ล่าบนหิมะ", "กระดองหลอม", "ปริศนาทราย", "เงาเก้าหาง", "ผนึกดารา"];
export const shadowPatterns = [
  ["60143", "ตาโจมตีปกติดูด 3 MP · ตั้งรับเพื่อกัน"],
  ["71018", "โจมตีแรงขึ้น 40% เมื่อคุณไม่มีเกราะ"],
  ["210b4", "ชาร์จหลังสร้างเกราะ · ทำลายเกราะเพื่อลดแรงชาร์จ 40%"],
  ["86101", "สลับท่ากับตาก่อนเพื่อเลี่ยงโดนตรึงซ้ำ"],
  ["7a160", "หลบแล้วดูดเลือด · ท่าหมู่ติดรอยล่า 2 ตา"],
  ["1b601", "เปิดด้วยชาร์จ · ท่าปิดคอมโบลดแรงชาร์จ 50%"],
] as const;
export const patternFor = (id: number) =>
  id === 60
    ? ["16012", "ตั้งรับตอนชาร์จเพื่อทำลายเกราะคราส · ห้ามใช้สกิลเดิมติดกัน"]
    : secretBoss(id)
      ? shadowPatterns[speciesZone(id)]
      : bossPatterns[speciesZone(id)];
export const miniTips = [
  "ชาร์จแล้วหลบ · ตีหมู่เมื่อศัตรูหลบ",
  "สร้างเกราะแล้วชาร์จ · ตั้งรับให้ทัน",
  "ระวังชิงเกราะก่อนชาร์จ",
  "หลบหลังชิงเกราะ · ใช้ท่าหมู่",
  "ดูดเลือดแล้วดูด MP · กันดาเมจให้หมด",
  "ชิงเกราะก่อนชาร์จ · เก็บ MP ไว้ตั้งรับ",
];
export const linkTips = [
  "สร้างเกราะให้กบ",
  "เสริมแรงโจมตีเพนกวิน 30%",
  "ทุบเกราะด้วยแรงร้อน",
  "แบ่ง HP ให้หมาไน",
  "เติมพิษเมื่ออีกาโจมตีเข้า HP",
  "ฟื้น HP ให้ปลาคาร์ป",
];
export const linkPartner = (r: Run, e: Foe) =>
  e.id >= 36 && e.id % 4 === 0 && e.hp > 0
    ? r.enemies.find((x) => x.id === e.id + 1 && x.hp > 0 && x.stun === 0)
    : undefined;
export function linkNote(r: Run) {
  const lead = r.enemies.find((e) => linkPartner(r, e));
  if (!lead) return "";
  return names[lead.id + 1] + " · " + linkTips[speciesZone(lead.id)] + " · กำจัดตัวช่วยเพื่อตัดคู่";
}

export const has = (r: Run, i: number) => (r.relics.includes(i) ? 1 : 0);
export const path = (s: number) => Math.floor(s / 4);
export const synergy = (r: Run, a: number, b: number) =>
  r.rank[a] > 0 && r.rank[b] > 0 && [a, b].every((t) => t === r.primary || supports(r).includes(t));
export const main = (r: Run) => r.primary;
export const formLevel = (r: Run) =>
  r.rank[r.primary] >= 20 ? 3 : r.rank[r.primary] >= 5 ? 2 : r.rank[r.primary] >= 2 ? 1 : 0;
export const secondary = (r: Run) => {
  let other = -1;
  for (let t = 0; t < r.rank.length; t++) if (t !== r.primary && r.rank[t] > (r.rank[other] ?? 0)) other = t;
  return other;
};
export const petDragon = (r: Run) => !!has(r, 31) && r.floor >= r.egg;
export function start(
  mode: number,
  p: Profile,
  starter = 11,
  seed = Math.floor(Math.random() * 1e8),
  day = dayKey(),
  ascension = 0,
  quickBase = -1,
  trialCode = 0,
  style = 0,
): Run {
  if (mode === 4) starter = dailyPath(day);
  const asc = mode === 4 ? 0 : Math.max(0, Math.min(5, ascension));
  const talents = normalizeTalents(mode === 4 ? [] : p.talents);
  const hp = 130 + talents[0] * 6 + (mode === 3 ? 50 : 0);
  const r: Run = {
    rulesVersion: 35,
    dropVersion: 24,
    v: buildState(),
    mode,
    day,
    oath: -1,
    worldSeed: mode === 4 ? Number(day.replaceAll("-", "")) : seed,
    seed: mode === 4 ? Number(day.replaceAll("-", "")) : seed,
    floor: 1,
    lane: 1,
    screen: "map",
    hp,
    max: hp,
    mp: 18 + talents[5],
    cap: 18 + talents[5],
    guard: 0,
    power: 0,
    charge: 0,
    combo: 0,
    rank: Array(12).fill(0),
    primary: starter,
    skills: pathSkills(starter, mode === 3 ? 2 : 1),
    relics: [],
    essence: [],
    gold: 45 + talents[2] * 12,
    score: 0,
    kills: 0,
    eaten: 0,
    revived: false,
    egg: 0,
    quest: 0,
    enemies: [],
    target: 0,
    turn: 1,
    pet: 0,
    roots: 0,
    poison: 0,
    dodge: 0,
    cd: {},
    damage: 0,
    room: "fight",
    options: [],
    log: [],
    last: -1,
    ult: 0,
    bonus: 0,
    talents,
    found: [],
    visited: [],
    forms: [],
    prize: "",
    reroll: 0,
    ascension: asc,
  };
  if (mode === 6 && Number.isInteger(trialCode) && challenges[trialCode]) r.v.trialCode = trialCode;
  r.rank[starter] = 1;
  launchLegacy(r, p);
  if (mode !== 4 && p.research) {
    for (const { id, level } of validPlan(p.research)) {
      const organ = organFor(id);
      r.v.body.push(organ);
      r.v.dna[organ] = level;
      r.v.inheritedDNA[organ] = level;
    }
  }
  if (
    mode !== 4 &&
    starter === 11 &&
    p.huntTarget !== undefined &&
    Number.isInteger(p.huntTarget) &&
    organs[p.huntTarget]
  )
    r.v.pinned = p.huntTarget;
  if (mode === 4) {
    const pack = dailyKit(day);
    r.gold += pack.gold;
    r.mp = r.cap += pack.mp;
    r.charge = pack.charge;
  }
  if (mode === 2 || mode === 6) {
    gain(r, starter);
    if (mode === 2 && quickBases.includes(quickBase))
      r.v.feast = { id: affinities.indexOf(quickBase), element: quickBase, rooms: 2 };
  }
  if (mode === 3) {
    r.rank[starter] = 2;
    r.max += 20;
    r.hp = r.max;
    add(r.forms, starter * 2);
  }
  setBuild42(r, style);
  enter(r, routes(r)[0]);
  return r;
}
export function routes(r: Run, offset = 0): Route[] {
  const floor = r.floor + offset,
    step = span(r),
    z = Math.floor((floor - 1) / step) % 6;
  if (floor === 60 && hasFinalRoute(r))
    return [
      { kind: "boss", lane: 1, enemy: 35 },
      { kind: "boss", lane: 2, enemy: 60 },
    ];
  if (floor % step === 0) return [{ kind: "boss", lane: 1, enemy: z * 6 + 5 }];
  const luck = (i: number) => roll(r.worldSeed + floor * 127 + i * 239);
  if (floor === 1) return [{ kind: "fight", lane: 1, enemy: 0 }];
  const support: Room[] = ["shop", "shrine", "chest", "portal", "traveller", "secret", "camp"];
  const rest = support[Math.floor(luck(1) * support.length)];
  const tough: Room[] = ["elite", "swarm", "trial"];
  return [0, 1, 2]
    .map(
      (lane): Route => ({
        lane,
        kind:
          lane === 0
            ? r.mode === 0 && floor % 10 === 9 && r.v.helped === z
              ? "secret"
              : floor === 2
                ? "elite"
                : tough[Math.floor(luck(0) * 3)]
            : lane === 1
              ? "fight"
              : floor === 3
                ? "shrine"
                : episodeFloor(r, floor)
                  ? "traveller"
                  : (step > 3 && floor % step === step - 1) || floor % step === 4
                    ? "camp"
                    : floor % step === 3 || floor % step === 7
                      ? "shop"
                      : floor % step === 6 && ["chest", "portal", "secret"].includes(rest)
                        ? "traveller"
                        : rest,
        enemy: z * 6 + Math.floor(luck(lane + 2) * 5),
      }),
    )
    .map((n): Route => {
      const k = ((floor - 1) % step) + 1,
        id = 36 + 4 * z;
      // New hunts occupy existing lanes. Never replace a zone boss or the shrine.
      if (step === 10) {
        const depth = dungeonLevel(r, floor, n.lane);
        if (depth === 1) return { ...n, kind: "swarm", enemy: id + 1 };
        if (depth === 2) return { ...n, kind: "elite", enemy: id + 2 };
        if (n.lane === 0 && (k === 3 || k === 6)) return { ...n, kind: "elite", enemy: id + Number(k === 6) };
        if (n.lane === 0 && k === 7) return { ...n, kind: "elite", enemy: id + 2 };
        if (n.lane === 0 && k === 8) return { ...n, kind: "swarm", enemy: id };
        if (n.lane === 1 && k === 9 && huntOpen(r, floor)) return { ...n, kind: "elite", enemy: id + 3 };
        if (n.lane === 1 && k === 8) return { ...n, enemy: id + Number(luck(8) > 0.5) };
      } else if (n.lane === 0 && floor !== 3)
        return { ...n, kind: "elite", enemy: id + (step === 3 && k === 2 ? 2 : Number(luck(7) > 0.5)) };
      return n;
    })
    .filter(
      (n) =>
        offset ||
        (step === 10 && floor % 10 === 7) ||
        floor === 3 ||
        episodeFloor(r, floor) ||
        Math.abs(n.lane - r.lane) <= 1 ||
        floor % step === step - 1,
    );
}
export function log(r: Run, line: string) {
  r.log.push(line);
  r.log = r.log.slice(-32);
}
const healing = (r: Run, n: number) => Math.ceil(n * (weather(r) === 3 ? 1.35 : 1));
function heal(r: Run, n: number) {
  if (r.screen === "battle" && has(r, 42)) return;
  let gain = healing(r, n);
  if (r.screen === "battle" && r.v.debt) {
    const paid = Math.min(gain, r.v.debt);
    gain -= paid;
    r.v.debt -= paid;
    if (!r.v.debt) log(r, "ชำระหนี้เลือดครบ");
  }
  const total = r.hp + gain;
  if (r.screen === "battle" && r.primary === 4 && owns(r, 4) && total > r.max)
    r.guard += Math.min(10, total - r.max);
  r.hp = Math.min(r.max, total);
}
function mana(r: Run, n: number) {
  r.mp = Math.min(r.cap, r.mp + n);
}
export const scaling = (r: Run) =>
  1 +
  (r.floor - 1) * (r.mode === 3 ? 0.36 : r.mode === 2 || r.mode === 6 ? 0.14 : r.mode === 4 ? 0.095 : 0.046);
export const swarmCompanion = (r: Run, id: number) =>
  id >= 36 && id % 4 < 2 ? id ^ 1 : zone(r) * 6 + ((id + 2) % 5);
function eliteRoll(r: Run, kind: Room) {
  return (
    kind === "elite" ||
    kind === "trial" ||
    (r.mode === 5 && r.floor > 1 && rnd(r) < 0.22) ||
    ((r.ascension || 0) >= 5 && r.floor > 2 && rnd(r) < 0.15)
  );
}
// Only the current floor has a known combat RNG state. Preview it without consuming a roll.
export function previewRoom(r: Run, node: Route): Room {
  return node.kind === "fight" && eliteRoll({ ...r }, node.kind) ? "elite" : node.kind;
}
// Preserve Endless's lead in raw boss stats. Adventure bosses gain breakable
// armor instead, and their increased damage is telegraphed from phase two.
function adventurePressure(r: Run) {
  return r.mode === 0 && !r.ascension ? Math.max(0, Math.min(1, (r.floor - 10) / 32)) : 0;
}
export const bossSurge = (r: Run) => adventurePressure(r) * 0.55;
// An intact zone-boss barrier dampens chained hits, low-HP burst and echoes.
// Breaking it with any action removes the penalty straight away.
export const fortified42 = (r: Run, e?: Foe) => !!e && e.shield > 0 && boss(e.id) && adventurePressure(r) > 0;
export function foe(r: Run, id: number, kind: Room, ally = false): Foe {
  const asc = r.ascension || 0;
  const b = boss(id),
    elite = secretBoss(id) ? false : eliteRoll(r, kind);
  const scale = scaling(r);
  const pressure = r.mode === 1 ? Math.min(1, (r.floor - 1) / 60) : 0;
  const baseTier = r.mode === 0 || r.mode === 1 || r.mode === 5;
  const ramp = baseTier ? Math.max(0, Math.min(1, (r.floor - 8) / 44)) : 0;
  const mid = adventurePressure(r);
  const ascHp = 1 + (asc >= 1 ? 0.12 : 0) + (asc >= 5 ? 0.06 : 0);
  const ascAtk = 1 + (asc >= 2 ? 0.1 : 0) + (asc >= 4 ? 0.04 : 0) + (asc >= 5 ? 0.05 : 0);
  const hp = Math.round(
    (1 + 0.2 * pact(r, 1)) *
      ascHp *
      (b ? 1 : 1 + mid * 0.41) *
      (1 + ramp * (asc >= 4 ? 0.085 : r.mode === 5 ? 0.06 : r.mode === 0 ? 0.034 : 0)) *
      (id === 60
        ? 258
        : secretBoss(id)
          ? 166
          : miniBoss(id)
            ? 108
            : id >= 36
              ? id % 2 === 0
                ? 84
                : 76
              : b
                ? r.mode === 3
                  ? 163
                  : 206
                : [82, 76, 98, 88, 72][id % 6]) *
      (1 + ramp * (asc >= 4 || r.mode === 5 ? 0.68 : 0.59 - Math.min(0.11, cycle(r) * 0.055))) *
      (r.mode === 5 ? 1.06 : 1) *
      (elite ? (b ? 1.25 : id >= 36 && r.mode === 5 ? 1.24 : 1.36) : 1) *
      (kind === "swarm" ? 0.74 : ally ? 0.44 : 1) *
      scale *
      (1 + pressure * 0.04) *
      (1 + 0.15 * cycle(r)) *
      (1 + Math.min(2.1, (r.floor - 1) * 0.052)),
  );
  const atk = Math.ceil(
    (1 + 0.18 * pact(r, 0)) *
      ascAtk *
      (b ? 1 : 1 + mid * 0.3) *
      (id === 60 ? 16 : secretBoss(id) ? 13 : miniBoss(id) ? 10 : b ? 15 : 8 + ((id * 7) % 4)) *
      (elite ? (b ? 1.14 : id >= 36 && r.mode === 5 ? 1.1 : 1.2) : 1) *
      (id === 23 && r.mode !== 3 ? 0.94 : 1) *
      (kind === "swarm" ? 0.72 : 1) *
      (ally ? 0.58 : 1) *
      (1 + ramp * (asc >= 4 || r.mode === 5 ? 0.74 : 0.69 - Math.min(0.08, cycle(r) * 0.04))) *
      (r.mode === 5 ? 1.07 : 1) *
      (1 + (scale - 1) * (r.mode === 5 ? 0.44 : baseTier ? 0.42 : 0.33)) *
      (1 + 0.06 * cycle(r) + pressure * 0.05),
  );
  return {
    id,
    hp,
    max: hp,
    atk,
    shield: b ? (asc >= 4 ? Math.ceil(atk * 1.35) : Math.round(hp * mid * 0.79)) : 0,
    bleed: 0,
    burn: 0,
    venom: r.primary === 3 ? 2 : 0,
    cold: has(r, 10),
    mark: 0,
    phase: 1,
    mod: elite ? int(r, affixes.length) : -1,
    element: affinities[id],
    stun: 0,
  };
}
export function enter(r: Run, n: Route) {
  if (r.screen !== "map") return;
  if (n.enemy === 60 && (!hasFinalRoute(r) || r.floor !== 60 || n.kind !== "boss" || n.lane !== 2)) return;
  if (r.floor % span(r) === 1 || span(r) === 1) r.v.trail = {};
  r.v.trail[r.floor] = n.lane;
  r.lane = n.lane;
  r.room = n.kind;
  r.prize = "";
  r.options = [];
  r.log = [];
  if (["fight", "elite", "swarm", "boss", "trial"].includes(n.kind)) {
    r.screen = "battle";
    r.turn = 1;
    r.cd = {};
    r.target = 0;
    r.last = n.enemy;
    r.damage = mod(r, 17) ? Math.floor(r.damage / 2) : 0;
    r.dodge = 0;
    r.combo = 0;
    r.roots = 0;
    r.poison = (weather(r) === 4 ? 2 : 0) + ((r.ascension || 0) >= 5 ? 1 : 0);

    r.guard = r.talents[4] + 12 * has(r, 2) + (r.primary === 0 ? 7 : r.primary === 5 ? 4 : 0);
    r.charge = Math.min(100, r.charge + 2 * r.talents[7] + 25 * has(r, 17));
    startEncounter(r);
    r.enemies = [foe(r, n.enemy, n.kind)];
    if (n.kind === "fight" && r.enemies[0].mod >= 0) r.room = "elite";
    if (n.kind === "swarm") r.enemies.push(foe(r, swarmCompanion(r, n.enemy), n.kind));
    for (const e of r.enemies) {
      add(r.visited, e.id);
      if (miniBoss(e.id) && span(r) === 10) log(r, "ชัยชนะเปิดทางบอสลับชั้น " + (r.floor + 2));
      if (dna(r, 22) === 4) e.burn = Math.min(6, e.burn + 2);
      if (dna(r, 24) === 4) e.cold = Math.min(2, e.cold + 1);
      if (e.mod === 6) e.shield += e.atk;
      if (r.room === "boss" && r.mode === 0 && r.v.helped === zone(r)) {
        e.atk = Math.max(1, Math.floor(e.atk * 0.85));
        log(r, "พันธมิตรซุ่มโจมตี · พลังบอสลดลง 15%");
      }
      if (setCount(r, 5) >= 2) e.mark = 2;
      if (dna(r, 3) === 4) e.mark = 3;
      if (mod(r, 10)) e.venom += 3;
      if (weather(r) === 4) e.venom += 3;
    }
    if (r.room === "boss" || r.room === "elite") r.v.fusionCd = 0;
    if (r.v.feast?.recipe !== undefined) {
      const recipe = r.v.feast.recipe;
      r.v.feast = null;
      r.v.mixActive = recipe;
      if (recipe === 0) r.guard += 16;
      if (recipe === 1) {
        recruit(r, 0);
        r.roots = Math.max(r.roots, 3);
      }
      if (recipe === 2) r.guard += 10;
      if (recipe >= 3) openMixture(r, recipe);
      log(r, "แก่นผสม · " + feastRecipes[recipe].name + " · " + feastRecipes[recipe].tip);
    } else if (r.v.feast && r.v.feast.rooms > 0) {
      const f = r.v.feast.element;
      r.v.feastActive = f;
      r.v.feast.rooms--;
      if (r.v.feast.rooms <= 0) r.v.feast = null;
      if (f === 0) for (const e of r.enemies) e.burn = Math.min(6, e.burn + 3);
      if (f === 1) for (const e of r.enemies) e.cold = Math.min(2, e.cold + 1);
      if (f === 2) mana(r, 4);
      if (f === 3) for (const e of r.enemies) e.venom += 4;
      if (f === 5) r.guard += 16;
      if (f === 7) r.roots = Math.max(r.roots, 3);
      if (f === 8) recruit(r, 0);
      if (f === 9) r.dodge = Math.max(r.dodge, 1);
      if (f === 10) r.charge = Math.min(100, r.charge + 25);
      log(r, "บัฟกลืนกินทำงาน · " + feastNames[f] + " (" + feastTips[f] + ")");
    }
    startLegacy(r);
    applyWorld(r);
    beginTide(r);
    log(r, names[n.enemy] + " ขวางทาง! เลือกสกิลเพื่อโจมตี");
  } else if (n.kind === "shop" || n.kind === "chest") {
    r.screen = n.kind === "shop" ? "shop" : "event";
    r.options = loot(r, 3);
  } else {
    r.screen = "event";
    r.options = [];
  }
}
export const bossPatterns = [
  ["21043", "ฟื้นเลือดจากราก · กำจัดรากก่อน"],
  ["18602", "บินหลบท่าเดี่ยวตอนชาร์จ · ใช้เกราะหรือท่าหมู่"],
  ["41020", "ทำลายปล่องลาวาเพื่อลดชาร์จ 45%"],
  ["b1802", "ชิงเกราะก่อนชาร์จ · ตั้งรับเพื่อกันใยพิษ"],
  ["6701a0", "ทุก 3 ตาเลียนแบบท่าก่อนหน้า · ล่อด้วยท่าเบา"],
  ["a4102", "กลืนหัวเพื่อยืมพลังในศึกนี้"],
];
// Decisions are written only on turn boundaries. Reading an intent or a forecast never rolls RNG.
export const roleNames = [
  "นักล่า",
  "ผู้พิทักษ์",
  "ผู้เยียวยา",
  "ผู้ควบคุม",
  "นักลอบสังหาร",
  "ผู้เรียกพวก",
  "นักรบคลั่ง",
  "นักลวง",
];
export const roleIds = [
  0, 3, 1, 2, 4, 5, 7, 1, 0, 4, 2, 4, 0, 0, 6, 1, 4, 6, 3, 4, 2, 1, 5, 3, 7, 2, 0, 3, 1, 7, 0, 1, 1, 3, 6, 5,
  2, 1, 4, 5, 3, 0, 1, 4, 1, 2, 6, 1, 0, 3, 4, 7, 4, 2, 6, 7, 2, 3, 1, 6, 7,
];
export const roleTips = [
  "โจมตีจุดอ่อนเมื่อ HP คุณเหลือไม่ถึงครึ่ง",
  "เสริมเกราะให้เพื่อนที่อ่อนแอ",
  "ฟื้น HP ให้เพื่อนที่บาดเจ็บ",
  "ดูด MP เมื่อคุณมีมานาสูง",
  "ซุ่มชาร์จเมื่อคุณไม่มีเกราะ",
  "เรียกพวกเมื่อเหลือตัวเดียว",
  "ชาร์จเมื่อ HP เหลือไม่ถึงครึ่ง",
  "หลบท่าเดี่ยวเมื่อคุณใช้สกิลต่อเนื่อง",
];
export function breakCap(e: Foe) {
  return e.id === 60 || secretBoss(e.id)
    ? 120
    : boss(e.id)
      ? 100
      : miniBoss(e.id)
        ? 70
        : e.mod >= 0
          ? 50
          : 30;
}
function planEnemy(r: Run, e: Foe) {
  delete e.plan;
  if (boss(e.id) || miniBoss(e.id) || e.role || r.turn < 3 || (r.turn + e.id) % 4 !== 0) return;
  const ally = r.enemies.find((x) => x !== e && x.hp > 0);
  const role = roleIds[e.id];
  const kind = [
    r.hp * 2 < r.max ? 1 : -1,
    ally && !ally.shield ? 2 : -1,
    ally && ally.hp < ally.max ? 3 : -1,
    r.mp * 2 >= r.cap ? 6 : -1,
    r.guard === 0 ? 1 : -1,
    !ally && r.turn <= 7 ? 5 : -1,
    e.hp * 2 < e.max ? 1 : -1,
    r.v.prior >= 0 ? 7 : -1,
  ][role];
  if (kind >= 0) e.plan = { turn: r.turn, type: kind };
}
export const pathBreakTips = [
  "ระเบิดไฟ",
  "สะสมเย็นครบ 3",
  "โจมตีระหว่างเร่งสายฟ้า",
  "ตีศัตรูที่มีพิษ 4 ขึ้นไป",
  "โจมตีเป้าเลือดไหล",
  "ตั้งรับถูกจังหวะ",
  "โจมตีขณะ HP ไม่เกินครึ่ง",
  "โจมตีเมื่อมีพืชโตเต็มวัย",
  "โจมตีพร้อมบริวาร 2 ตัวขึ้นไป",
  "โจมตีจากที่ซ่อน",
  "ร่ายเวทขณะมี MP อย่างน้อยครึ่ง",
  "โจมตีเป้าที่มีรอยล่า",
];
export function impactPlan(r: Run, s: number, e = r.enemies[r.target], a = skill(r, s, e)) {
  const target = r.enemies[r.target] === e;
  const move = intent(r, e);
  const landed = !!a.damage && (a.all || target) && !targetEvasion(r, s, e, a).dodge;
  const charge = move.type === 1 && !feint(r, e) && a.guard;
  const counter =
    e.counterAt === r.turn || e.broken
      ? ""
      : charge
        ? "รับชาร์จ"
        : !landed
          ? ""
          : move.type === 1 && feint(r, e) && !a.guard
            ? "ตีสวน"
            : move.type === 2 && (a.ult || r.v.edges[s] === 1)
              ? "เจาะเกราะ"
              : move.type === 7 && (a.all || s === -1)
                ? "จับทาง"
                : move.type === 5 && a.k === 3
                  ? "ตัดกำลัง"
                  : "";
  const bonus = counter === "เจาะเกราะ" ? 12 : counter === "จับทาง" ? 10 : counter ? 15 : 0;
  const base = !landed ? 0 : a.ult ? 20 : s === -1 ? 5 : a.k === 3 ? 15 : 8;
  const v = r.v;
  const trait =
    target &&
    (r.primary === 5
      ? charge && !!counter
      : landed &&
        a.t === r.primary &&
        [
          (a.ult || a.k === 3) && !!e.burn,
          e.cold >= 2 || a.ult || a.k === 3,
          v.rush,
          e.venom >= 4,
          e.bleed,
          false,
          r.hp * 2 <= r.max,
          v.garden.some((g) => g.age >= 3),
          r.pet >= 2,
          v.hidden,
          r.mp * 2 >= r.cap,
          e.mark,
        ][r.primary]);
  const locked = !!e.broken || (e.safeThrough ?? 0) >= r.turn;
  const web = e.id === 23 ? scorpionTarget(r) : undefined;
  const window =
    e.phase >= 2 &&
    ((e.id === 11 && e.landing === r.turn && landed) ||
      (e.id === 23 && web !== undefined && (a.guard || s === web)) ||
      (e.id === 29 && (r.turn - (e.phaseTurn ?? 1)) % 3 === 1 && a.guard) ||
      (e.id === 60 && s >= 0 && r.v.prior >= 0 && r.v.prior !== s && landed));
  const gain = locked
    ? 0
    : (window ? 8 : 0) + Math.ceil(base * (weak[e.element] === a.t ? 1.5 : 1)) + bonus + (trait ? 3 : 0);
  return {
    gain,
    window: window && !locked,
    counter,
    mp: counter === "รับชาร์จ" ? 2 : 0,
    landed,
    breaks: gain > 0 && (e.pressure ?? 0) + gain >= breakCap(e),
  };
}
function stagger(r: Run, e: Foe, amount: number) {
  if (e.hp <= 0 || !amount || e.broken || (e.safeThrough ?? 0) >= r.turn) return;
  e.pressure = (e.pressure ?? 0) + amount;
  if (e.pressure < breakCap(e)) return;
  e.pressure = 0;
  e.broken = true;
  e.exposed = true;
  log(r, "เสียสมดุล · " + names[e.id] + " เสีย 1 ตา · โจมตีถัดไป +35%");
}
function settleImpact(r: Run, e: Foe, plan: ReturnType<typeof impactPlan>) {
  if (plan.landed) delete e.exposed;
  if (plan.counter) {
    e.counterAt = r.turn;
    if (plan.mp) mana(r, plan.mp);
    log(r, plan.counter + " · " + names[e.id] + (plan.mp ? " · MP +2" : ""));
  }
  stagger(r, e, plan.gain);
}
export const terrain = [
  ["รากไม้โบราณ", "ฟื้น 8% HP"],
  ["ผลึกน้ำแข็ง", "เพิ่มเย็น 2 ให้เป้าหมาย สูงสุด 2 · ได้เกราะ 6"],
  ["สะเก็ดลาวา", "ทุกเป้าหมายติดไฟ 2 และเสียสมดุล +5"],
  ["เสาทราย", "ลดเกราะศัตรูทุกตัวครึ่งหนึ่ง · ได้เกราะ 10"],
  ["โคมวิญญาณ", "ฟื้น 4 MP · ล้างพิษ"],
  ["แท่นมังกร", "ชาร์จไม้ตาย 15% · เสียสมดุลเป้าหมาย +10"],
] as const;
export function terrainReason(r: Run) {
  if (r.screen !== "battle" || !r.enemies[r.target]) return "ใช้ระหว่างต่อสู้";
  if (r.usedTerrain) return "ใช้แล้วในศึกนี้";
  if (r.v.used) return "ใช้คำสั่งเตรียมแล้วในตานี้";
  if (zone(r) === 0 && r.hp >= r.max) return "HP เต็ม";
  if (zone(r) === 4 && !r.poison && r.mp >= r.cap) return "MP เต็มและไม่มีพิษ";
  return "";
}
export function useTerrain(r: Run) {
  const e = r.enemies[r.target];
  if (terrainReason(r)) return false;
  const z = zone(r);
  switch (z) {
    case 0:
      heal(r, Math.ceil(r.max * 0.08));
      break;
    case 1:
      e.cold = Math.max(e.cold, Math.min(2, e.cold + 2));
      r.guard += 6;
      break;
    case 2:
      for (const f of r.enemies) {
        f.burn = Math.min(6, f.burn + 2);
        stagger(r, f, 5);
      }
      break;
    case 3:
      for (const f of r.enemies) f.shield = Math.floor(f.shield / 2);
      r.guard += 10;
      break;
    case 4:
      mana(r, 4);
      r.poison = 0;
      break;
    case 5:
      r.charge = Math.min(100, r.charge + 15);
      stagger(r, e, 10);
      break;
  }
  r.usedTerrain = true;
  r.v.used = true;
  r.v.special = "สนาม";
  log(r, terrain[z][0] + " · " + terrain[z][1]);
  return true;
}

export function intent(r: Run, e: Foe) {
  if (e.broken) return { type: 12, amount: 0, label: "เสียสมดุล" };
  if (e.role === "vent") return { type: 12, amount: 0, label: "เร่งลาวา" };
  const seq = patterns[e.id];
  const pattern = boss(e.id) && e.phase >= 2 ? patternFor(e.id)[0] : null;
  let type = pattern
    ? parseInt(pattern[Math.max(0, r.turn - (e.phaseTurn ?? 1)) % pattern.length], 12)
    : parseInt(seq[(r.turn + e.phase - 2) % seq.length], 12);
  if (e.plan?.turn === r.turn) type = e.plan.type;
  if (type === 5 && (r.enemies.length > 1 || r.turn === 1 || e.role)) type = 0;
  if (e.mod === 4 && r.turn % 4 === 0) type = 7;
  if (feint(r, e)) type = 1;
  if ((r.v.shackle && e === r.enemies[r.target]) || (r.v.echo42.taunt && !boss(e.id) && !e.role)) type = 0;
  if (e.stun > 0 && !(boss(e.id) && r.v.immune)) type = 12;
  let amount = Math.round(
    e.atk *
      (1 + (e.phase - 1) * 0.18) *
      (boss(e.id) && e.phase >= 2 ? 1 + bossSurge(r) : 1) *
      (type === 1
        ? e.id === 23 && e.phase >= 2
          ? 1.58
          : 1.78
        : type === 0
          ? 1
          : [2, 3, 5, 7, 9, 12].includes(type)
            ? 0
            : 0.75) *
      (e.mod === 3 ? 2 - e.hp / e.max : e.mod === 8 && r.combo >= 3 ? 1.35 : 1),
  );
  if (e.phase >= 2 && e.id === 39 && type === 0) type = 6;

  if (e.id === 43 && e.phase >= 2 && !r.guard) amount = Math.ceil(amount * 1.4);
  if (linkPartner(r, e) && e.id === 40) amount = Math.ceil(amount * 1.3);
  let label = type === 12 ? "แช่แข็ง" : moves[type];
  if (
    e.id === 29 &&
    e.phase >= 2 &&
    (r.turn - (e.phaseTurn ?? 1)) % 3 === 2 &&
    r.v.copied &&
    type !== 12 &&
    !r.v.shackle
  ) {
    type = 0;
    amount = r.v.copyDamage;
    label = "เงา · " + r.v.copied;
  }
  if (e.plan?.turn === r.turn && e.plan.type === type && r.enemies.length > 1) {
    if (type === 2) label = "ป้องกันเพื่อน";
    if (type === 3) label = "รักษาเพื่อน";
  }
  if (type === 1) {
    if (e.id === 47 && e.phase >= 2 && !e.shield) amount = Math.ceil(amount * 0.6);
    if (feint(r, e)) label = "หลอกชาร์จ · ตีสวน";
    if (e.id === 17 && e.phase >= 2 && !r.enemies.some((x) => x.role === "vent" && x.hp > 0))
      amount = Math.ceil(amount * 0.55);
    if (r.v.steam) amount = Math.ceil(amount * 0.4);
    if (e.smog) amount = Math.ceil(amount * 0.5);
  }
  if (r.primary === 1 && e.cold > 0) amount = Math.ceil(amount * 0.94);
  return { type, amount, label };
}
export function threshold(r: Run, e: Foe) {
  return Math.floor(
    e.max *
      Math.min(
        0.56,
        (boss(e.id) ? 0.11 : 0.21) +
          0.12 * pact(r, 2) +
          O(r, 36) * 0.01 +
          (e.mark ? O(r, 41) * 0.02 : 0) +
          (boss(e.id) ? O(r, 43) * 0.01 : 0) +
          (r.primary === 11 ? 0.06 + (build42(r) === 1 && r.v.echo42.hunger >= 60 ? 0.05 : 0) : 0) +
          (r.v.prior === -2 || r.v.prior % 4 === 2 ? 0.08 * has(r, 21) : 0) +
          (e.bleed && synergy(r, 4, 11) ? 0.05 : 0) +
          (e.mark ? 0.15 : 0) +
          (r.v.feastActive === 11 ? 0.08 : 0) +
          (synergy(r, 9, 11) ? 0.02 : 0) +
          0.012 * Math.min(7, r.rank[11]),
      ),
  );
}
export const canEat = (r: Run, e: Foe) =>
  !noDevour(r) && !!e && e.role !== "vent" && e.hp > 0 && e.hp <= threshold(r, e);
export const unlockRanks = [1, 2, 3, 1] as const;
export const pathSkills = (t: number, rank: number) =>
  [0, 3, 1, 2].filter((k) => rank >= unlockRanks[k]).map((k) => t * 4 + k);
export const known = (r: Run) => [
  ...new Set([
    -1,
    -2,
    ...r.rank.flatMap((v, i) => pathSkills(i, v)),
    ...(r.v.earlySkill >= 0 ? [r.v.earlySkill] : []),
  ]),
];
export const learned = (r: Run, s: number) => s === -1 || s === -2 || r.skills.includes(s);
export function skill(r: Run, s: number, e = r.enemies[r.target]) {
  const ult = s === -3,
    t = ult ? r.primary : path(s),
    k = s % 4,
    guard = s === -2 || k === 2,
    up = s >= 0 && isUpgraded(r, s);
  const style = r.v.echo42;
  const baseCost =
    s < 0 ? 0 : Math.max(up ? 1 : 0, [3, 5, 4, 6][k] - (up ? 1 : 0) - (style.inferno && t === 0 ? 2 : 0));
  const hpCost = s >= 0 && ((t === 4 && r.primary === 4) || !!has(r, 40));
  const borrowed = r.primary === 4 && r.v.loan && hpCost ? Math.min(baseCost, r.v.blood) : 0;
  const cost = baseCost - borrowed;
  const cooldown = s < 0 ? 0 : Math.max(0, [0, 1, 2, 2][k] - has(r, 26) - (up ? 1 : 0));
  const hit = ult ? 48 : s === -1 ? 13 : s === -2 ? 0 : [17, 14, 8, 29][k];
  const charged = guard && r.enemies.some((x) => intent(r, x).type === 1);
  const block = guard
    ? Math.ceil(
        Math.max(
          (s === -2 ? 13 : 18) + r.power * 0.55,
          charged ? r.enemies.reduce((a, b) => a + intent(r, b).amount, 0) * 0.87 : 0,
        ) *
          (up ? 1.25 : 1) +
          (s === -2 ? 2 * O(r, 14) : 0) +
          (charged ? 5 * O(r, 20) : 0),
      )
    : 0;
  const damage = Math.round(
    (hit +
      (ult ? 4 * O(r, 28) : 0) +
      (s === -2
        ? 0
        : (s === -1 ? 2 * O(r, 1) : 0) +
          (k === 0 ? 2 * O(r, 2) : 0) +
          (k === 1 ? 2 * O(r, 5) : 0) +
          (k === 3 ? 3 * O(r, 8) : 0) +
          (r.v.prior === -99 ? 3 * O(r, 3) : 0) +
          (e && boss(e.id) ? 3 * O(r, 6) : 0) +
          (r.hp <= r.max / 2 ? 3 * O(r, 9) : 0)) +
      r.power * (s === -2 ? 0 : 1) +
      r.talents[1] * (s === -2 ? 0 : 1) +
      (s === -1 ? r.talents[6] + has(r, 39) * r.max * 0.1 : 0) +
      (k === 3 || ult ? r.combo * (5 + r.talents[3] * 0.5) : 0)) *
      (up ? 1.25 : 1) *
      (r.v.prior === -99 ? 1 + 0.22 * O(r, 10) : 1) *
      (ult ? 1 + 0.2 * O(r, 34) : 1) *
      (1 +
        0.44 * pact(r, 0) +
        rankBonus(r.rank[t] || 0) +
        (owns(r, 0) && s >= 0 && r.turn === 1 ? 0.18 : 0) +
        (ult && owns(r, 5) ? 0.25 : 0) +
        (t >= 0 && r.rank[t] >= 20 ? 0.15 : 0) +
        (r.primary === 0 ? r.v.heat * 0.0045 + (style.selfFire || style.queued === "ignite" ? 0.2 : 0) : 0) +
        (r.primary === 6 ? style.momentum * 0.035 : 0) +
        (r.primary === 11
          ? style.hunger * ((r.ascension ?? 0) >= 4 ? 0.0004 : 0.001) +
            (build42(r) === 1 && e && boss(e.id) ? 0.08 : 0)
          : 0) +
        (r.hp < r.max / 2 ? 0.3 * has(r, 19) : 0) +
        (r.v.feastActive === 6 ? 0.15 : 0) +
        (r.primary === 0 && t === 0 ? 0.16 : 0)) *
      (r.v.artifact === 0 ? 1.5 : 1) *
      (has(r, 40) && s >= 0 ? 1.3 : 1) *
      (has(r, 41) ? 0.75 : 1) *
      (has(r, 42) ? 1.2 : 1) *
      (r.v.edges[s] === 1 ? (k === 1 ? 1.38 : 1.12) : r.v.edges[s] === 2 ? (k === 1 ? 1.18 : 0.82) : 1) *
      (r.v.rush ? (fortified42(r, e) ? 0.24 : (r.ascension ?? 0) >= 4 ? 0.33 : 0.41) : 1) *
      (r.v.artifact === 7 ? 0.5 : 1) *
      (e?.landing === r.turn ? 1.4 : 1) *
      (e && weak[e.element] === t ? 1.35 : 1) *
      (e?.burn && t === 6 && synergy(r, 0, 6) ? 1.25 : 1) *
      (e?.bleed && t === 9 && synergy(r, 4, 9) ? 1.25 : 1) *
      (ult ? 1 + has(r, 35) * 0.03 * r.mp : 1) *
      (t === 6
        ? 1.09 + (1 - r.hp / r.max) * (fortified42(r, e) ? 0.83 : (r.ascension ?? 0) >= 4 ? 1.29 : 1.68)
        : t === 10
          ? 1 + r.mp / ((r.ascension ?? 0) >= 4 ? 32 : 29)
          : t === 2 && e?.cold && synergy(r, 1, 2)
            ? 1.6
            : 1),
  );
  const reason =
    r.mode === 6 && r.v.trialCode === 0 && s >= 0 && s === r.v.prior
      ? "สลับท่าก่อน"
      : ult && r.charge < 100
        ? "พลัง " + r.charge + "%"
        : r.cd[s] > 0
          ? "รอ " + r.cd[s] + " ตา"
          : hpCost
            ? cost >= r.hp
              ? "HP ไม่พอ"
              : ""
            : cost > r.mp
              ? "MP ไม่พอ"
              : "";
  const baseLabel = ult
    ? ultimateName(r)
    : s === -1
      ? "กระแทกเมือก"
      : s === -2
        ? "เกราะเจล"
        : skillNames[t][k];
  const label = up ? baseLabel + "+" : baseLabel;
  return {
    label,
    damage,
    borrowed,
    cost,
    cooldown,
    reason,
    block,
    t,
    k,
    ult,
    hpCost,
    all: r.v.edges[s] === 2 || (k === 1 && r.v.edges[s] !== 1) || ult || r.v.artifact === 25,
    guard,
  };
}
// Scoped to one player command; passive poison and enemy turns cannot consume exposure.
const boostedHits = new WeakSet<Foe>();
function hit(e: Foe, n: number, pierce = false, leave = false) {
  n = Math.max(0, Math.round(n * (boostedHits.has(e) ? 1.35 : 1)));
  const shield = pierce ? 0 : Math.min(n, e.shield);
  e.shield -= shield;
  const amount = Math.min(n - shield, Math.max(0, e.hp - (leave ? 1 : 0)));
  e.hp -= amount;
  return amount;
}
// Small defensive rewards for executing the class mechanic in harder battles.
export function hardGuard(mode: number, asc: number, path: number) {
  if (mode !== 5 && !(mode === 0 && asc >= 4)) return 0;
  return [8, 2, -4, 6, 0, 0, 0, 0, 3, 0, 0, 5][path] ?? 0;
}
const classGuard = (r: Run) => hardGuard(r.mode, r.ascension ?? 0, r.primary);
function effect(r: Run, e: Foe, t: number, burst: boolean) {
  const n = 1 + r.power * 0.044;
  switch (t) {
    case 0:
      if (synergy(r, 0, 3)) hit(e, e.venom * 2, true);
      if (burst && e.burn) {
        hit(e, e.burn * 9 * n, true);
        if (r.primary === 0 && e === r.enemies[r.target]) r.guard += ignitionGuard(r, e.burn);
        if (synergy(r, 0, 10)) mana(r, 4);
        e.burn = 0;
      } else e.burn = Math.min(6, e.burn + 3);
      if (r.primary === 0 && owns(r, 4) && e.burn >= 6) {
        e.burn = 2;
        for (const foe of r.enemies) hit(foe, 14, true);
      }
      break;
    case 1:
      e.cold += burst ? 3 : 1;
      if (e.cold >= 3) {
        e.cold = 0;
        e.stun = 1;
        if (r.primary === 1) {
          mana(r, 2);
          r.guard += 2 + (e === r.enemies[r.target] ? classGuard(r) : 0);
        }
        if (synergy(r, 1, 5)) r.guard += 5;
        if (r.primary === 1 && owns(r, 4) && !(boss(e.id) && r.v.immune)) r.guard += 12;
      }
      break;
    case 2:
      for (const a of r.enemies)
        hit(a, (r.v.rush ? 0.82 : 1) * ((burst ? 15 : 9) + (synergy(r, 2, 8) ? r.pet * 3 : 0)) * n, true);
      break;
    case 3:
      if (synergy(r, 0, 3)) hit(e, e.burn * 5 * n, true);
      e.venom += Math.round((burst ? 6 : 3) * n);
      if (r.primary === 3) r.guard += burst ? 5 : 3;
      if (burst) for (const a of r.enemies) if (a !== e) a.venom += e.venom;
      break;
    case 4:
      e.bleed = r.primary === 4 ? 4 : 3;
      heal(
        r,
        (burst ? 14 : 7.5) *
          (r.primary === 4 ? 1.49 : 1) *
          (1 + r.power * 0.03) *
          (synergy(r, 4, 6) ? 2 - r.hp / r.max : 1),
      );
      if (r.primary === 4) r.guard += (burst ? 8 : 4) + Math.min(3, Math.floor(r.power / 12));
      break;
    case 5:
      if (burst && !(r.primary === 5 && ["สวนกลับ", "สร้างป้อม"].includes(r.v.special))) {
        hit(e, r.guard * 0.9 + r.damage * 0.35, true);
        r.damage = 0;
      }
      r.guard += Math.ceil(4 * (1 + r.power * 0.025));
      break;
    case 6:
      if (burst) hit(e, (r.max - r.hp) * 0.21 + (synergy(r, 5, 6) ? r.guard * 0.5 : 0), true);
      break;
    case 7:
      r.roots = (burst ? 5 : 3) + Number(r.primary === 7);
      heal(r, 2 + r.power * 0.072);
      break;

    case 9:
      r.dodge = burst ? 2 : 1;
      break;
    case 10:
      mana(r, burst ? 6 : 3);
      break;
    case 11:
      e.mark = 3;
      break;
  }
}

// Path and floor milestones can coincide. Store the source so a path swap never changes a pending choice.
type Milestone = { path: number; level: number; floor: number };
function milestone(r: Run, path: number, level = 0) {
  r.v.blessings.push({ path, level, floor: r.floor });
}
function gain(r: Run, t: number, n = 1) {
  const before = r.rank[t];
  if (before === undefined || (!before && (r.room !== "shrine" || secondary(r) !== -1))) return;
  if (!before && t !== r.primary) {
    r.gold += 20 * O(r, 65);
    n += O(r, 70);
  }
  const rank = (r.rank[t] += n);
  if (before < 2 && rank >= 2 && O(r, 61)) {
    r.max += 4;
    heal(r, 4);
  }
  if (before < 5 && rank >= 5 && O(r, 64)) {
    r.cap++;
    mana(r, 1);
  }
  if (before < 20 && rank >= 20) r.power += O(r, 67) * 2;
  if (rank >= 20) add(r.forms, 24 + t);
  for (const s of pathSkills(t, rank)) {
    if (unlockRanks[s % 4] <= before || s === r.v.earlySkill) continue;
    if (r.skills.length < 4) r.skills.push(s);
    else r.v.pending.push(s);
  }
  for (const lv of [2, 5]) {
    if (before >= lv || rank < lv) continue;
    add(r.forms, t * 2 + Number(lv === 5));
    milestone(r, t, lv);
  }
}
// Learning is deliberately non-blocking. Unresolved skills wait on the route screen.
export function learn(r: Run, slot: number) {
  if (
    r.screen !== "map" ||
    !r.v.pending.length ||
    !Number.isInteger(slot) ||
    slot < -1 ||
    slot >= r.skills.length
  )
    return;
  const s = r.v.pending.shift()!;
  if (slot === -1) r.power += 2;
  else {
    delete r.v.blooms[r.skills[slot]];
    r.skills[slot] = s;
  }
}
function sweep(r: Run) {
  const wanted = r.enemies[r.target];
  if (!r.enemies.some((x) => x.id === 17 && x.hp > 0)) r.enemies = r.enemies.filter((x) => x.role !== "vent");
  for (const e of r.enemies)
    if (e.hp <= 0) {
      if (e.role) {
        const owner = r.enemies.find(
          (x) => x.hp > 0 && x.id === ({ root: 5, vent: 17, regen: 35, toxin: 35 } as const)[e.role!],
        );
        if (owner) stagger(r, owner, 15);
      }
      r.kills++;
      momentum42(r, e);
      if (r.primary === 3 && owns(r, 4))
        for (const a of r.enemies) if (a.hp > 0) a.venom += Math.min(12, e.venom);
      if (mod(r, 26) && r.primary === 8) recruit(r, 6);
      if (r.v.challenge && e.duel && r.turn <= r.v.deadline) {
        r.v.fury = Math.min(5, r.v.fury + 2);
        r.v.challenge = false;
        log(r, "ชนะดวล · คลั่งต่อ 2 ตา");
      } else if (!r.v.duelDone && (r.v.fury > 0 || r.v.frenzy))
        r.v.fury = Math.min(5, r.v.fury + 1 + Number(mod(r, 19)));
      r.score += Math.ceil(
        (40 + r.floor * 6) * (boss(e.id) ? 6 : e.mod >= 0 ? 2 : 1) * ascScoreMult(r.ascension || 0),
      );
      log(r, "ชนะ " + names[e.id]);
    }
  r.enemies = r.enemies.filter((e) => e.hp > 0);
  r.target = Math.max(0, r.enemies.indexOf(wanted));
}
function survived(r: Run) {
  if (r.hp <= 0 && !r.v.revive && ((mod(r, 2) && r.v.heat >= 75) || (mod(r, 14) && r.v.blood >= 20))) {
    r.v.revive = true;
    r.v.blood = 0;
    r.v.heat = 0;
    r.hp = Math.ceil(0.3 * r.max);
    log(r, "คืนชีพด้วยพลังสายหลัก");
  }
  if (r.hp <= 0 && (has(r, 32) || has(r, 42)) && !r.revived) {
    r.revived = true;
    r.hp = Math.ceil(r.max * (has(r, 42) ? 0.8 : 0.5));
    log(r, has(r, 42) ? "หัวใจนิรันดร์คืนชีพ 80%!" : "หัวใจอมตะคืนชีพ!");
  }
  if (r.hp <= 0 && r.primary === 6 && owns(r, 4) && !r.v.savedByRage) {
    r.v.savedByRage = true;
    r.hp = Math.ceil(0.15 * r.max);
    r.v.fury = 2;
    log(r, "ไม่ยอมตาย");
  }
  if (r.hp <= 0 && r.v.insured) {
    r.v.insured = false;
    r.v.insuranceUsed = true;
    r.hp = Math.ceil(0.4 * r.max);
    log(r, "คืนชีพจากยันต์");
  }
  if (r.primary === 6 && r.hp <= 0 && r.screen === "battle" && r.enemies.length) {
    const x = r.v.echo42;
    if (!x.spent && ((r.ascension ?? 0) < 4 || x.momentum >= 5)) {
      x.spent = true;
      x.stand = 2;
      log(r, "ยืนหยัด · ล้มศัตรูใน 2 ตา");
    }
    if (x.stand) r.hp = 1;
  }
  if (r.hp <= 0) {
    r.hp = 0;
    r.screen = "loss";
    r.defeat = { cause: "HP หมดระหว่างใช้ท่า", advice: "ตรวจค่า HP ที่ต้องจ่ายและดาเมจสะท้อนก่อนเลือกท่า" };
    if (r.v.practice) r.score = 0;
    return false;
  }
  return true;
}
function targetEvasion(r: Run, s: number, e: Foe, a: ReturnType<typeof skill>) {
  const { ult, t } = a;
  const flyingBoss = e.id === 11 && !feint(r, e) && intent(r, e).type === 1;
  const dodge = (intent(r, e).type === 7 || flyingBoss) && !ult && s >= 0 && !a.all && t !== 11;
  return { flyingBoss, dodge };
}
function strike(r: Run, s: number, e: Foe, a: ReturnType<typeof skill>, crit: boolean) {
  const { ult, t, k } = a,
    burst = k === 3 || ult;
  const dmg = (a.all ? skill(r, s, e).damage : a.damage) * (crit ? 1.5 + (weather(r) === 1 ? 0.25 : 0) : 1);
  const direct = hit(
    e,
    dmg + (dmg ? Math.min(6 * dna(r, 7), Math.floor(r.guard / 4)) : 0),
    ult || r.v.edges[s] === 1,
    t === 11 && !burst,
  );
  return direct;
}
// First hit only. No RNG, follow-ups, enemy response or ticking effects.
export function previewStrike(r: Run, s: number, e = r.enemies[r.target]) {
  if (!e || r.screen !== "battle") return null;
  const a = skill(r, s, e);
  if (!a.damage || (!a.all && e !== r.enemies[r.target])) return null;
  const { dodge } = targetEvasion(r, s, e, a);
  const crit = ((a.k === 3 || a.ult) && r.combo === 4 && has(r, 23)) || r.v.artifact === 5;
  const copy = { ...e };
  if (copy.exposed) boostedHits.add(copy);
  const damage = dodge ? 0 : strike(r, s, copy, a, !!crit);
  return { damage, dodge, hp: copy.hp, blocked: e.shield - copy.shield };
}
// Optional output only. Resolve against original object references even when sweep()
// reorders two foes of the same species or a reaction kills the attacker.
export type ResponseEvent = { foe: Foe; kind: "dodge" | "evade" | "reply"; blocked: number; lost: number };
export function act(r: Run, s: number, responses?: ResponseEvent[]) {
  if (r.screen !== "battle" || (s !== -3 && !learned(r, s))) return;
  const target = r.enemies[r.target];
  if (!target) return;
  const a = skill(r, s);
  if (a.reason) return;
  const { cost, ult, k, t, guard, block, label, cooldown } = a;
  const burst = k === 3 || ult;
  const x42 = r.v.echo42,
    queued = x42.queued,
    coldBefore = target.cold,
    parried = r.v.parries,
    formulaBefore = r.v.mix;
  const impacts = r.enemies.map((e) => ({ e, plan: impactPlan(r, s, e, a) }));
  for (const { e, plan } of impacts) if (e.exposed && plan.landed) boostedHits.add(e);
  const threatened = scorpionTarget(r);
  const repeated = r.v.prior === s && s >= 0;
  const v = r.v;
  if (a.borrowed) {
    v.loan = false;
    v.blood -= a.borrowed;
    v.debt = a.borrowed;
    v.due = r.turn + 1;
    log(r, "ยืมเลือด " + v.debt + " · คืนภายในตา " + v.due);
  }
  if (a.hpCost) r.hp -= cost;
  else r.mp -= cost;
  command42(r, target, queued);
  if (owns(r, 2) && s >= 0 && t === r.primary) {
    r.charge = Math.min(100, r.charge + 5);
    if (r.primary === 0) v.heat = Math.min(100, v.heat + 5);
    else if (r.primary === 2) r.guard += 2;
    else if (r.primary === 4) v.blood = Math.min(40, v.blood + 2);
    else if (r.primary === 6) v.rage = Math.min(100, v.rage + 6);
    else if (r.primary === 10) mana(r, 1);
  }
  if (s === -2 && owns(r, 3)) {
    heal(r, 5);
    if (r.primary === 1) v.ice = Math.min(5, v.ice + 1);
    else if (r.primary === 5) r.guard += 5;
    else if (r.primary === 7) r.roots = Math.max(r.roots, 2);
    else if (r.primary === 9) r.dodge = Math.max(r.dodge, 1);
    else if (r.primary === 11) target.mark = Math.max(target.mark, 2);
  }
  if (ult) {
    r.ult++;
    r.charge = 0;
    if (has(r, 22)) heal(r, 20);
  }
  const combo = guard && r.enemies.some((x) => intent(r, x).type === 1) ? 2 : 1;
  if (s === -1 || combo === 2) mana(r, 3);
  if (burst && r.combo >= 3 && O(r, 11)) mana(r, 3);
  if (s === -1) mana(r, O(r, 26));
  if (s === -2) mana(r, O(r, 32));
  if (s >= 0 && v.prior >= 0 && path(v.prior) !== t) r.guard += 3 * O(r, 29);
  r.charge = Math.min(
    100,
    r.charge +
      (guard ? 4 * O(r, 17) : 0) +
      (s === -1 ? 3 * O(r, 4) : 0) +
      (s >= 0 && t !== r.primary ? 4 * O(r, 33) : 0),
  );
  if (guard) r.guard += block;
  if (guard && dna(r, 20)) {
    r.guard += 2 * dna(r, 20);
    if (dna(r, 20) === 4) mana(r, 1);
  }
  if (s === -1 && dna(r, 18)) {
    heal(r, 2 * dna(r, 18));
    if (dna(r, 18) === 4) mana(r, 2);
  }
  if (ult && dna(r, 29)) {
    r.guard += 5 * dna(r, 29);
    if (dna(r, 29) === 4) heal(r, 12);
  }
  if (guard && activeMutations(r).includes(11)) r.charge = Math.min(100, r.charge + 10);
  if (burst && activeMutations(r).includes(12))
    for (const foe of r.enemies) foe.burn = Math.min(6, foe.burn + 3);
  if (ult && activeMutations(r).includes(15)) mana(r, r.cap);
  if (s === -1 && activeMutations(r).includes(10)) target.mark = 3;
  if (a.all && activeMutations(r).includes(13)) mana(r, 2);
  const before = r.enemies.reduce((m, v) => m + v.hp, 0);
  if (ult && has(r, 44)) {
    for (const e of r.enemies) hit(e, 6 * e.burn, true);
    log(r, "ตะวันแตกดับ · จุดระเบิดไฟ");
  }
  const crit =
    (burst && r.combo === 4 && has(r, 23)) || v.artifact === 5 || rnd(r) < 0.09 + (t === 9 ? 0.35 : 0);

  v.lastCrit = crit && a.damage > 0;
  const echo = s >= 0 && a.damage > 0 && dna(r, 9) && ++v.echoCount % 3 === 0;
  let drained = false;
  if (s === -2 && dna(r, 13)) {
    target.cold = Math.min(3, target.cold + dna(r, 13));
    if (dna(r, 13) === 4) target.stun = 1;
  }
  let connected = false;
  const targets = a.all ? [...r.enemies] : [target];
  for (const e of targets) {
    const { flyingBoss, dodge } = targetEvasion(r, s, e, a);
    if (dodge) {
      responses?.push({ foe: e, kind: "evade", blocked: 0, lost: 0 });
      if (e === target) v.lastCrit = false;
      log(
        r,
        flyingBoss ? names[e.id] + " บินหลบสกิลเดี่ยว! ใช้ตีหมู่หรือกระแทก" : names[e.id] + " หลบสกิลเดี่ยว!",
      );
      continue;
    }
    if (e === target) connected = true;
    const direct = strike(r, s, e, a, !!crit);
    if (direct > 0) {
      if (dna(r, 19) && burst) {
        hit(e, 3 * dna(r, 19), true);
        if (dna(r, 19) === 4) e.bleed = Math.max(e.bleed, 2);
      }
      if (dna(r, 23) && e.burn) hit(e, 2 * dna(r, 23), dna(r, 23) === 4);
      if (dna(r, 25) && a.all) hit(e, 2 * dna(r, 25), dna(r, 25) === 4);
      if (dna(r, 26) && e.venom) {
        hit(e, 2 * dna(r, 26), true);
        if (dna(r, 26) === 4) e.burn = Math.min(6, e.burn + 1);
      }
      if (e.id === 55 && e.phase >= 2 && a.all) e.mark = Math.max(e.mark, 2);
      if (r.v.edges[s] === 1) e.bleed = Math.max(2, e.bleed);
      if (crit && activeMutations(r).includes(5)) r.dodge = Math.max(r.dodge, 1);
      if (crit && activeMutations(r).includes(9)) {
        e.venom += 3;
        e.bleed = Math.max(e.bleed, 2);
      }
      if (crit && !drained && dna(r, 8)) {
        heal(r, 3 * dna(r, 8));
        if (dna(r, 8) === 4) r.guard += 5;
        drained = true;
      }
      if (s >= 0 && r.primary === 9 && owns(r, 4) && (v.hidden || r.dodge)) hit(e, direct * 0.35);
      if (echo) hit(e, direct * (0.25 + 0.05 * dna(r, 9)), true, t === 11 && !burst);
      if (burst && dna(r, 14)) {
        e.burn = Math.min(6, e.burn + 1 + dna(r, 14));
        if (dna(r, 14) === 4) hit(e, 8, true);
      }
      if (
        activeMutations(r).includes(3) &&
        !v.interrupted &&
        !(boss(e.id) && v.immune) &&
        intent(r, e).type === 1
      ) {
        e.stun = 1;
        v.interrupted = true;
        log(r, "มังกรผู้หยั่งรู้ · ขัดจังหวะ");
      }
    }
    if (e.mod === 2) r.hp -= Math.floor(0.1 * direct);
    if (t >= 0) effect(r, e, t, burst);
    if (has(r, 34) && direct > 0) effect(r, e, int(r, 4), false);
    if (ult && has(r, 38)) e.stun = 1;
  }
  if (connected) {
    const mutation = branchOf(r, s);
    if (mutation) {
      mutation.apply({ r, e: target, damage: a.damage, leave: t === 11 && !burst });
      log(r, label + " · " + mutation.name);
    }
    if (r.relics.length) relicAction(r, s, guard, !!crit, target);
  }
  if (echo && dna(r, 9) === 4) mana(r, 3);
  if (echo && activeMutations(r).includes(6)) mana(r, 3);
  if (ult && has(r, 35)) r.mp = 0;
  if (ult && owns(r, 6)) {
    r.mp = r.cap;
    r.guard += 18;
  }
  tactics(r, s, target, t, burst, guard);
  play42(
    r,
    s,
    target,
    guard,
    burst,
    actions[r.primary].indexOf(v.special),
    formulaBefore,
    coldBefore,
    parried,
  );
  if (ult) {
    r.charge = Math.min(100, r.charge + 6 * O(r, 31));
    if (O(r, 34)) r.mp = Math.max(0, r.mp - 5);
    if (O(r, 35)) {
      mana(r, 6);
      r.guard += 4;
    }
    if (v.awaken) awake(r);
  }
  tideAction(r, s, guard, burst);
  for (const { e, plan } of impacts) {
    boostedHits.delete(e);
    settleImpact(r, e, plan);
  }
  if (s >= 0 && v.prior >= 0 && path(v.prior) !== t && has(r, 12)) mana(r, 2);
  v.prior = s;
  const bolt = owns(r, 4) && r.primary === 2 && t === 2 && r.combo === 4 && !v.freeBolt;
  if (bolt) {
    v.freeBolt = true;
    log(r, "สายฟ้าไร้พัก · เล่นต่อได้");
  }
  const extra =
    v.artifact === 36 ||
    bolt ||
    queued === "frenzy" ||
    (r.primary === 6 &&
      !x42.bonus &&
      r.enemies.some((f) => !f.role && f.hp <= 0) &&
      r.enemies.some((f) => f.hp > 0));
  if (extra && r.primary === 6) x42.bonus = true;
  if (v.rush) {
    const repeat = v.chain.includes(s);
    v.ap = Math.max(0, v.ap - 2 + (v.chain.length && !repeat ? 1 : 0));
    v.chain.push(s);
    if (repeat || v.ap < 1 || v.chain.length >= (mod(r, 6) ? 4 : 3) || guard) v.rush = false;
  }
  if (extra || v.rush) {
    if (burst) r.combo = has(r, 18) && r.combo >= 3 ? 2 : 0;
    if (extra) {
      v.artifact = -1;
      v.special = "";
      v.used = false;
    }
    if (!survived(r)) return;
    sweep(r);
    if (!r.enemies.length) return won(r);
    updateBossPhase(r, r.turn);
    log(r, label + " · เล่นต่อได้");
    r.cd[s] = cooldown;
    return;
  }
  if (t === 2 && r.primary === 2) {
    r.guard += (v.chain.length ? 4 : 6) + classGuard(r);
    if (!v.rush) mana(r, 1);
  }
  if (t === 10 && synergy(r, 2, 10)) r.charge = Math.min(100, r.charge + 5);
  r.combo = burst ? (has(r, 18) && r.combo >= 3 ? 2 : 0) : Math.min(4, r.combo + combo);
  if (!ult) r.charge = Math.min(100, r.charge + Math.round(22 * pact(r, 1)) + (weather(r) === 5 ? 27 : 18));
  if (r.roots) {
    heal(r, 3 + r.power * 0.1);
    if (v.mixActive === 1 && !v.mixSpent) {
      v.mixSpent = true;
      for (const u of v.army) u.hp = Math.min(u.max, u.hp + Math.ceil(u.max * 0.4));
      r.guard += 6;
      log(r, "รากพิทักษ์ · ฟื้น HP บริวาร 40% · เกราะ +6");
    }
    if (synergy(r, 7, 8)) r.guard += Math.max(3, r.pet);
    if (synergy(r, 1, 7) && r.enemies.some((x) => x.cold > 0 || x.stun > 0)) r.guard += 3;
    r.roots--;
    if (synergy(r, 7, 10)) {
      mana(r, 2);
      r.guard += 2;
    }
  }
  const aim = target.hp > 0 ? target : r.enemies.find((e) => e.hp > 0);
  if (aim) {
    if (v.armyRest > 0) {
      v.armyRest--;
      log(r, "กองทัพพักฟื้นประจุในตานี้");
    } else {
      r.guard += formationGuard(r);
      troops(r, aim);
      if (has(r, 41) && aim.hp > 0) troops(r, aim);
    }
  }
  if (r.enemies.some((e) => e.burn && e.hp > 0)) heal(r, r.primary === 0 ? 6 : 4);
  if (synergy(r, 0, 4) && (t === 0 || t === 4) && r.enemies.some((e) => e.burn > 0 && e.bleed > 0))
    heal(r, 4);
  for (const e of r.enemies) {
    if (e.bleed) {
      hit(e, 2 + r.power * 0.09, true);
      e.bleed--;
    }
    if (e.burn) {
      hit(e, 5 + r.power * 0.22, true);
      if (guard && has(r, 8)) r.guard += 5;
      else e.burn--;
    }
    if (e.venom) {
      const drain = burst && has(r, 9);
      hit(e, e.venom * (drain ? 2 : 1), true);
      if (drain) e.venom = Math.ceil(e.venom / 2);
    }
    if (weather(r) === 2 && r.turn % 3 === 0) hit(e, Math.ceil(0.04 * e.max), true);
  }
  const total = before - r.enemies.reduce((m, v) => m + v.hp, 0);
  log(
    r,
    "ตา " +
      r.turn +
      " · " +
      label +
      (crit && total ? " คริติคอล!" : "") +
      (total ? " −" + total + " HP" : "") +
      (block ? " เกราะ +" + block : ""),
  );
  for (const key of Object.keys(r.cd)) r.cd[+key] = Math.max(0, r.cd[+key] - 1);
  r.cd[s] = cooldown;
  if (!survived(r)) return;
  sweep(r);
  if (!r.enemies.length) return won(r);
  if (
    (guard && activeMutations(r).includes(0) && r.turn % 3 === 1) ||
    (r.turn === 1 && dna(r, 16)) ||
    (r.turn === 2 && dna(r, 16) === 4)
  )
    v.evade = true;
  let threat = { amount: 0, cause: "", advice: "" };
  let taken = tideAt(r) === 2 && !guard && r.turn % 2 === 1 ? Math.ceil(scaling(r)) : 0;
  const hazards: string[] = [];
  if (taken) hazards.push("กระแสน้ำ");
  if (r.poison) {
    hazards.push("พิษ");
    taken += Math.ceil(2 * scaling(r));
    r.poison--;
  }
  if (weather(r) === 2 && r.turn % 3 === 0) {
    hazards.push("พายุหนาม");
    taken += Math.ceil(r.max * 0.04);
  }
  if (taken)
    threat = {
      amount: taken,
      cause: hazards.join(" + "),
      advice: "ความเสียหายนี้ข้ามเกราะ เก็บ HP ให้พอด้วยการย่อยสลายก่อนเข้าศึก",
    };
  for (const e of [...r.enemies]) {
    if (e.broken) {
      delete e.broken;
      e.safeThrough = r.turn + 2;
      e.stun = 0;
      if (e.mark) e.mark--;
      if (boss(e.id)) v.immune = 2;
      log(r, names[e.id] + " เสียจังหวะ · งดออกท่า");
      continue;
    }
    // Forest Boss Root Totem heals the Boss every turn while alive
    if (e.id === 3 && r.enemies.some((x) => x.id === 5 && x.hp > 0)) {
      const deer = r.enemies.find((x) => x.id === 5)!;
      deer.hp = Math.min(deer.max, deer.hp + Math.ceil(deer.max * 0.08));
      log(r, "รากพฤกษาฟื้นเลือดให้ " + names[5] + "!");
    }
    const { type, amount, label } = intent(r, e);
    if (e.id === 60 && type !== 12) {
      if (type === 1 && guard) {
        e.shield = 0;
        r.guard += Math.ceil(e.atk * 0.6);
        log(r, "สะบั้นเกราะคราส · เสริมเกราะ");
      }
      if (e.phase >= 2 && repeated) {
        e.shield += e.atk;
        r.mp = Math.max(0, r.mp - 3);
        log(r, "คราสกลืนท่าซ้ำ · เสีย 3 MP");
      }
    }
    const partner = linkPartner(r, e);
    if (partner && !e.stun) {
      if (e.id === 36) e.shield += Math.ceil(partner.atk * 0.65);
      if (e.id === 44) r.guard = Math.max(0, r.guard - Math.ceil(partner.atk * 0.45));
      if (e.id === 48 || e.id === 56) {
        const drain = Math.min(e.max - e.hp, Math.ceil(partner.atk * 0.6), partner.hp - 1);
        e.hp += drain;
        if (e.id === 48) partner.hp -= drain;
      }
    }
    if (e.id === 51 && e.phase >= 2 && repeated && type !== 12) {
      r.cd[s] = Math.max(2, r.cd[s]);
      log(r, "ปริศนาทราย · ตรึงท่าซ้ำ");
    }
    if (e.id === 11 && type === 1) e.landing = r.turn + 1;
    if (e.role === "regen") {
      const queen = r.enemies.find((x) => x.id === 35 && x.hp > 0);
      if (queen) queen.hp = Math.min(queen.max, queen.hp + Math.ceil(queen.max * 0.025));
    }
    if (e.role === "toxin") r.poison = Math.max(r.poison, 2);
    if (e.role === "vent") continue;
    if (e.mark) e.mark--;
    if (e.stun) e.stun--;
    if (boss(e.id)) v.immune = type === 12 ? 2 : Math.max(0, v.immune - 1);
    const support =
      e.plan?.turn === r.turn && e.plan.type === type ? (r.enemies.find((x) => x !== e && x.hp > 0) ?? e) : e;
    if (type === 2) support.shield += e.atk + 6;
    if (type === 3) support.hp = Math.min(support.max, support.hp + e.atk);
    if (type === 5) {
      const friend = foe(r, zone(r) * 6 + int(r, 5), "fight", true);
      r.enemies.push(friend);
      add(r.visited, friend.id);
    }
    if (type === 9) e.element = (e.element + 5) % 12;
    if (type === 11) r.guard = Math.floor(r.guard / 2);
    if (e.mod === 1 && r.turn % 3 === 0) e.shield += e.atk;
    if (
      amount > 0 &&
      (v.evade ||
        v.artifact === 7 ||
        rnd(r) < [0, 0.04, 0.07, 0.1, 0.12][dna(r, 0)] + (r.dodge ? (r.primary === 9 ? 0.39 : 0.25) : 0))
    ) {
      v.evade = false;
      if (v.artifact === 7) v.artifact = -1;
      if (activeMutations(r).includes(0)) heal(r, 6);
      if (dna(r, 27)) {
        r.guard += 4 * dna(r, 27);
        if (dna(r, 27) === 4) mana(r, 3);
      }
      if (activeMutations(r).includes(14)) e.venom += 5;
      if (dna(r, 0) === 4) hit(e, 10, true);
      if (dna(r, 10) === 4) heal(r, 6);
      if (dna(r, 10)) for (const key of Object.keys(r.cd)) r.cd[+key] = Math.max(0, r.cd[+key] - dna(r, 10));
      if (dna(r, 0) && dna(r, 1)) hit(e, 6 * dna(r, 1), true);
      if (r.primary === 9) {
        r.charge = Math.min(100, r.charge + 6);
        if (v.copies.length) r.guard += 2 * v.copies.length;
      }
      if (synergy(r, 1, 9)) e.cold = Math.min(2, e.cold + 1);
      if (synergy(r, 2, 9)) {
        mana(r, 2);
        hit(e, 6, true);
      }
      if (has(r, 27)) heal(r, 8);
      responses?.push({ foe: e, kind: "dodge", blocked: 0, lost: 0 });
      log(r, "หลบ " + names[e.id] + " สำเร็จ");
      continue;
    }
    const shock = t === 2 && targets.includes(e);
    const damage = Math.ceil(
      amount *
        (type === 1 ? (1 - 0.04 * dna(r, 21)) * (e.id === 59 && e.phase >= 2 && burst ? 0.5 : 1) : 1) *
        (feint(r, e) && type === 1 && !guard && targets.includes(e) ? 0.3 : 1) *
        (r.primary === 10 && r.mp >= r.cap / 2 ? 0.96 : 1) *
        (r.primary === 6 && r.hp < r.max / 2 ? 0.8 : 1) *
        (shock ? 0.75 : 1) *
        (v.artifact === 0 ? 1.25 : 1) *
        (v.weak ? 0.7 : 1) *
        (1 - 0.015 * dna(r, 2)) *
        (weather(r) === 1 && rnd(r) < 0.1 ? 1.25 : 1),
    );
    if (type === 1 && amount > 0) {
      if (v.steam) v.steam = false;
      e.smog = 0;
    }
    const blocked = Math.min(r.guard, feint(r, e) && type === 1 ? Math.floor(damage * 0.56) : damage);
    if (type === 1 && dna(r, 21) === 4) mana(r, 2);
    if (blocked && dna(r, 22)) hit(e, 2 * dna(r, 22), true);
    const lost = defendArmy(r, damage - blocked, type === 1);
    if (amount > 0) responses?.push({ foe: e, kind: "reply", blocked, lost });
    r.guard -= blocked;
    if (blocked && !v.mixSpent) {
      if (v.mixActive === 0 && !r.guard) {
        v.mixSpent = true;
        for (const enemy of r.enemies) enemy.venom += 6;
        log(r, "เกราะพิษแตก · ศัตรูทุกตัวติดพิษ +6");
      } else if (v.mixActive === 2 && guard) {
        v.mixSpent = true;
        const counter = hit(e, 6 + blocked * 1.5, true);
        log(r, "เขี้ยวศิลา · สวนกลับทะลุเกราะ " + counter);
      }
    }
    if (damage && dna(r, 6)) {
      e.venom += dna(r, 6);
      if (dna(r, 6) === 4) for (const a of r.enemies) if (a !== e) a.venom++;
    }
    if (blocked && guard && dna(r, 7) === 4) hit(e, blocked * 0.15, true);
    if (blocked && !r.guard && activeMutations(r).includes(1))
      for (const enemy of r.enemies) enemy.venom += 3;
    r.damage += blocked;
    taken += lost;
    if (lost > threat.amount)
      threat = {
        amount: lost,
        cause: names[e.id] + " · " + label,
        advice:
          type === 1
            ? feint(r, e)
              ? "ท่าหลอกให้โจมตีสวนเพื่อลดแรงโจมตี"
              : "ใช้เกราะเจลในเทิร์นที่ขึ้นชาร์จ เพื่อลดดาเมจและเพิ่มคอมโบ"
            : r.enemies.length > 1
              ? "ลดจำนวนศัตรูก่อน ลองกลืนตัวที่ HP ถึงขีดม่วงเพื่อตัดการโจมตี"
              : "ใช้เกราะเจลเมื่อดาเมจสูงกว่า HP ที่เหลือ หรือเร่งเบรกด้วยการ" + pathBreakTips[r.primary],
      };
    hit(e, blocked * ((r.primary === 5 ? 0.15 : 0) + 0.35 * has(r, 15) + (synergy(r, 5, 7) ? 0.6 : 0)), true);
    if (blocked && synergy(r, 3, 5)) e.venom += 2;
    if (lost) {
      if (e.mod === 7) r.mp = Math.max(0, r.mp - 2);
      if (type === 4 || e.mod === 5) r.poison = 3;
      if (type === 6) r.mp = Math.max(0, r.mp - (e.id === 39 ? 3 : 5));
      if (partner && e.id === 52) r.poison = Math.max(2, r.poison);
      if (type === 8 && s >= 0) r.cd[s]++;
      if (type === 10 || e.mod === 0) e.hp = Math.min(e.max, e.hp + Math.floor(lost * 0.5));
    }
    log(
      r,
      names[e.id] +
        " · " +
        label +
        (damage ? " −" + lost + " HP" : "") +
        (blocked ? " กันได้ " + blocked : ""),
    );
  }
  if (v.debt && r.turn >= v.due) {
    if (v.debt > threat.amount)
      threat = { amount: v.debt, cause: "หนี้เลือด", advice: "ฟื้น HP ให้มากกว่ายอดหนี้ก่อนครบกำหนด" };
    taken += v.debt;
    log(r, "หนี้เลือดครบกำหนด −" + v.debt + " HP");
    v.debt = 0;
  }
  if (r.turn % 3 === 0 && dna(r, 28)) {
    heal(r, 3 * dna(r, 28));
    if (dna(r, 28) === 4) r.poison = 0;
  }
  if (r.turn === 2 && dna(r, 24)) {
    for (const k of Object.keys(r.cd)) r.cd[+k] = Math.max(0, r.cd[+k] - dna(r, 24));
  }
  r.hp -= taken;
  x42.taunt = false;
  if (r.primary === 6 && x42.stand && !r.enemies.some((f) => !f.role && f.hp <= 0) && --x42.stand === 0) {
    r.hp = 0;
    r.screen = "loss";
    r.prize = "หมดเวลายืนหยัด";
    r.defeat = { cause: r.prize, advice: "ใช้ท่าประหารหรือกลืนเป้าก่อนครบ 2 ตา" };
    return;
  }
  if (r.turn === 3 && dna(r, 17) === 4) r.cd = {};
  if (r.turn === 3 && dna(r, 17)) mana(r, 2 * dna(r, 17));
  if (r.hp > 0 && r.hp <= r.max * 0.3 && !v.heart && dna(r, 5)) {
    v.heart = true;
    for (const enemy of r.enemies) {
      hit(enemy, 9 + 3 * dna(r, 5), true);
      if (dna(r, 5) === 4) enemy.burn = Math.min(6, enemy.burn + 3);
    }
    log(r, "หัวใจมังกร · ระเบิดไฟ");
  }
  if (taken && r.primary === 6) v.rage = Math.min(100, v.rage + 15);
  v.ap = 4 + v.reserve;
  v.reserve = 0;
  v.chain = [];
  v.used = false;
  v.special = "";
  v.artifact = -1;
  v.shackle = 0;
  v.evade = false;
  v.weak = Math.max(0, v.weak - 1);
  if (!survived(r)) {
    r.defeat = {
      cause: "เสีย " + taken + " HP ในเทิร์นสุดท้าย · " + threat.cause + " −" + threat.amount,
      advice: threat.advice,
    };
    return;
  }
  sweep(r);
  if (!r.enemies.length) return won(r);
  updateBossPhase(r, r.turn + 1, true, guard || s === threatened ? undefined : threatened);
  if (r.enemies.some((x) => x.id === 29)) {
    v.copied = label;
    v.copyDamage = Math.min(
      Math.ceil((r.enemies.find((x) => x.id === 29)?.atk ?? 0) * 1.6),
      Math.ceil(a.damage * 0.7),
    );
  }
  v.history = { hp: r.hp, mp: r.mp, guard: r.guard };
  r.guard = Math.min(
    Math.floor(r.guard * (tideAt(r) === 3 ? 0.5 : r.primary === 5 ? (build42(r) === 1 ? 0.9 : 0.82) : 0.76)),
    r.max,
  );
  r.dodge = Math.max(0, r.dodge - 1);

  mana(r, 2 + (weather(r) === 0 ? 2 : 0));
  if (v.challenge && r.turn >= v.deadline) {
    v.challenge = false;
    v.rage = v.fury = 0;
    for (const enemy of r.enemies) enemy.duel = false;
    log(r, "ดวลไม่ทัน · เสียโทสะและร่างคลั่ง");
  }
  v.frenzy = false;
  if (v.fusionCd > 0) v.fusionCd--;
  if (r.mode === 6 && v.trialCode === 2 && r.turn >= 8) {
    r.screen = "loss";
    r.prize = "หมดเวลา 8 เทิร์น";
    r.defeat = { cause: r.prize, advice: "ลดเทิร์นตั้งรับ ใช้ท่าหมู่และกลืนเมื่อถึงขีดม่วง" };
    log(r, r.prize);
    return;
  }
  r.turn++;
  for (const foe of r.enemies) planEnemy(r, foe);
}
// The UI and resolver inspect the same ready slot before the player commits a move.
export function scorpionTarget(r: Run) {
  if (r.turn % 3 || !r.enemies.some((e) => e.id === 23 && !e.broken && e.phase >= 2 && e.hp > 0)) return;
  const ready = r.skills.filter((sk) => !r.cd[sk]);
  if (ready.length) return ready[(r.turn / 3 - 1) % ready.length];
}
function updateBossPhase(r: Run, firstTurn: number, endTurn = false, threatened?: number) {
  for (const e of r.enemies)
    if (boss(e.id)) {
      const phase = e.hp / e.max < 0.28 ? 3 : e.hp / e.max < 0.5 ? 2 : 1;
      if (phase > e.phase) {
        if (e.phase === 1) e.phaseTurn = firstTurn;
        e.phase = phase;
        e.shield += e.atk;
        log(r, names[e.id] + " " + phases[phase - 1] + "!");
        if (e.id === 60) {
          e.shield += Math.floor(e.atk * 0.5);
          if (phase === 3) {
            e.phaseTurn = firstTurn;
            log(r, "คราสเต็มดวง · ชาร์จทันที");
          }
        }
        // Unique Boss Phase Mechanics!
        if (e.id === 5 && r.enemies.length < 2) {
          const rootAlly = foe(r, 3, "fight", true);
          rootAlly.role = "root";
          rootAlly.hp = rootAlly.max = Math.max(24, Math.round(e.max * 0.22));
          r.enemies.push(rootAlly);
          log(r, names[5] + " ปลูกรากพฤกษา! ทำลายรากเพื่อหยุดการฟื้นเลือด");
        }
        if (e.id === 17 && r.enemies.length < 2) {
          const vent = foe(r, 14, "fight", true);
          vent.role = "vent";
          vent.atk = 0;
          vent.hp = vent.max = Math.max(12, Math.round(e.max * 0.09));
          r.enemies.push(vent);
          log(r, "ปล่องลาวาเปิด · ปิดปล่องเพื่อลดชาร์จ 45%");
        }
        if (e.id === 35 && phase === 3) {
          const old = r.enemies.find((x) => x.role === "regen");
          if (old) old.role = "toxin";
        }
        if (e.id === 35 && r.enemies.length < 2) {
          const head = foe(r, 30, "fight", true);
          head.role = phase === 2 ? "regen" : "toxin";
          head.hp = head.max = Math.max(40, Math.round(e.max * 0.3));
          r.enemies.push(head);
          log(r, names[35] + " แตกหัวไฮดราเพิ่มอีก 1 หัว!");
        }
      }
      if (e.id === 23 && endTurn && e.safeThrough !== r.turn + 2 && threatened !== undefined) {
        r.cd[threatened] = Math.max(2, r.cd[threatened] || 0);
        log(r, "ใยพิษผนึก " + skill(r, threatened).label + " 2 ตา");
      }
    }
}
export function eat(r: Run) {
  const e = r.enemies[r.target];
  if (r.screen !== "battle" || !canEat(r, e)) return;
  if (e.id === 60) r.v.ateSun = true;
  r.eaten++;
  feed42(r, e);
  const bite = 2 * O(r, 37) + (r.hp <= r.max / 2 ? 8 * O(r, 46) : 0);
  if (bite) heal(r, bite);
  mana(r, O(r, 38));
  r.charge = Math.min(100, r.charge + 4 * O(r, 39));
  r.gold += 3 * O(r, 40) + (r.room === "elite" ? 5 * O(r, 44) : 0);
  if (r.eaten % 4 === 0) r.v.dust += O(r, 45);
  if (O(r, 47)) {
    r.guard += 5;
    for (const other of r.enemies) if (other !== e) other.mark = Math.max(2, other.mark);
  }

  if (mod(r, 35)) r.v.hide = 4;
  if (mod(r, 36) && r.pet < 2) recruit(r, 0);
  if (r.primary === 11) {
    heal(r, 3);
    if (e.mark && ++r.v.hunts >= 3) {
      r.v.hunts = 0;
      collect(r, e.id);
      log(r, "ล่าครบ 3 ตัว · DNA " + organs[organFor(e.id, r)]);
    }
  }
  if (dna(r, 11)) {
    const count = dna(r, 11) >= 3 && rnd(r) < 0.35 ? 2 : 1;
    for (let i = 0; i < count && r.pet < capacity(r); i++) {
      recruit(r, 0);
      const u = r.v.army.at(-1)!;
      if (dna(r, 11) >= 2) u.hp = u.max = Math.ceil(u.max * 1.3);
    }
  }
  if (e.venom && synergy(r, 3, 11)) heal(r, 8);
  r.score += 45;
  add(r.found, e.id);
  if (pact(r, 2)) heal(r, 0.25 * pact(r, 2) * r.max);
  if (has(r, 37)) {
    heal(r, 20);
    r.mp = r.cap;
  }
  if (has(r, 49)) {
    r.guard += 18;
    mana(r, 3);
  }
  if (setCount(r, 5) >= 3) r.charge = Math.min(100, r.charge + 35);
  if (synergy(r, 9, 11)) r.charge = Math.min(100, r.charge + 25);
  if (synergy(r, 10, 11)) {
    mana(r, 4);
    r.charge = Math.min(100, r.charge + 15);
  }
  if (e.role === "regen" || e.role === "toxin") {
    if (e.role === "regen") r.roots = Math.max(r.roots, 3);
    else for (const x of r.enemies) if (x !== e) x.venom += 12;
    log(r, e.role === "regen" ? "ยืมหัวฟื้นฟู · ราก 3 ตา" : "ยืมหัวพิษ · พิษ +12");
  } else {
    r.v.feast = { id: e.id, element: e.element, rooms: 2 };
    r.v.mealPending = true;
  }
  log(r, "กลืนกิน " + names[e.id]);
  e.hp = 0;
  sweep(r);
  if (!r.enemies.length) won(r, true);
}
export const DNA = (id: number) => affinities[id];
export function absorbText(id: number) {
  return ["โจมตี +2", "HP สูงสุด +10", "MP สูงสุด +3"][id % 3];
}
function loot(r: Run, n: number, quality = 0) {
  const pool = all(relics.length).filter((i) => !has(r, i));
  const out: number[] = [];
  for (let j = 0; j < n && pool.length; j++) {
    const x = rnd(r);
    const tier = Math.max(quality, x < 0.34 ? 0 : x < 0.61 ? 1 : x < 0.81 ? 2 : x < 0.95 ? 3 : 4);
    const choices = pool.filter((i) => Math.min(4, Math.floor(i / 8)) === tier);
    const id = choices.length ? choices[int(r, choices.length)] : pool[int(r, pool.length)];
    out.push(id);
    pool.splice(pool.indexOf(id), 1);
  }
  return out;
}
export const price = (r: Run, id: number) =>
  Math.floor(priceForTier(id) * (has(r, 28) ? 0.7 : 1) * ((r.ascension || 0) >= 3 ? 1.2 : 1)) - 3 * O(r, 50);
function item(r: Run, id: number) {
  if (has(r, id)) return;
  r.relics.push(id);
  if (id === 31) r.egg = r.floor + 5;
}
export function buy(r: Run, id: number) {
  if (r.screen !== "shop" || !r.options.includes(id) || r.gold < price(r, id)) return;
  r.gold -= price(r, id);
  if (O(r, 54)) heal(r, 4);
  r.charge = Math.min(100, r.charge + 8 * O(r, 57));
  item(r, id);
  r.options = r.options.filter((i) => i !== id);
}
export const rerollCost = (r: Run) => (!r.reroll && O(r, 58) ? 0 : 15 + r.reroll * 10 - 3 * O(r, 53));
export function rerollShop(r: Run) {
  const cost = rerollCost(r);
  if (r.screen !== "shop" || r.gold < cost) return;
  const fresh = loot(r, 3);
  if (!fresh.length) return;
  r.gold -= cost;
  r.reroll++;
  r.options = fresh;
}
export const victoryGold = (room: Room, r?: Run) =>
  (room === "boss" ? 100 : room === "swarm" ? 68 : 34) +
  (!r
    ? 0
    : 2 * O(r, 49) +
      (room === "elite"
        ? 7 * O(r, 52)
        : room === "swarm"
          ? 8 * O(r, 55)
          : room === "boss"
            ? 15 * O(r, 56)
            : 0) +
      O(r, 59) * Math.min(9, Math.floor(r.gold * 0.03)));
function won(r: Run, beforeAction = false) {
  if (r.primary === 3) r.v.echo42.herbs = Math.min(9, r.v.echo42.herbs + 1);
  if (r.v.echo42.queued === "blade" && beforeAction) mana(r, 4);
  if (r.v.echo42.queued === "evolve" && beforeAction) mana(r, 5);
  r.v.echo42.queued = "";
  if (r.v.debt) {
    r.hp -= r.v.debt;
    r.v.debt = 0;
    if (!survived(r)) {
      r.defeat = { cause: "หนี้เลือดตอนจบศึก", advice: "ฟื้น HP ให้พอชำระหนี้ก่อนปิดศึก" };
      return;
    }
  }
  if (r.v.practice) {
    r.score = 0;
    r.screen = "clear";
    return;
  }
  if (boss(r.last)) r.v.bossKills++;
  if (miniBoss(r.last) && span(r) === 10 && r.floor % 10 === 7) r.v.keyFloor = r.floor + 2;
  if (r.mode === 0 && r.v.contract === zone(r) && [6, 7].includes(r.floor % 10)) r.v.delivered = true;
  // Only the final swallowed foe counts, even if the player finishes by attacking.
  const activeFeast = r.v.feastActive;
  const meal = r.v.feast;
  if (r.v.mealPending && meal) {
    const result = feastResult(r.v.feastActive, meal.element);
    if (result.recipe !== undefined) meal.recipe = result.recipe;
    meal.rooms = result.rooms;
    log(r, "ศึกหน้า · " + result.name + " " + result.rooms + " ศึก");
    r.v.mealPending = false;
  }
  r.v.feastActive = -1;
  r.v.mixActive = -1;
  r.v.mixSpent = false;
  // Devour or a free Fusion can end a fight before a prepaid formula is cast.
  if (r.v.used && r.v.special !== "สนาม" && (r.primary === 3 || r.primary === 10)) {
    if (beforeAction && r.v.special === actions[r.primary][0]) mana(r, formulaCost(r));
    r.v.used = false;
    r.v.special = "";
  }
  if (dna(r, 15) === 4) r.gold += 6;
  if (dna(r, 15)) heal(r, 3 * dna(r, 15));
  const gold = victoryGold(r.room, r) + (secretBoss(r.last) ? 75 : 0);
  r.gold += gold;
  if (!pact(r, 2))
    heal(
      r,
      2 * O(r, 15) +
        (r.room === "boss" ? r.max * 0.55 : 8 + r.power * 0.28) +
        (r.turn <= 4 ? 12 * has(r, 30) : 0) +
        (activeFeast === 4 ? 12 : 0) +
        (miniBoss(r.last) ? 12 : 0),
    );
  mana(r, Math.ceil(r.cap * 0.55) + (miniBoss(r.last) ? 3 : 0));
  if (r.quest > 0) {
    r.quest--;
    if (!r.quest) {
      r.gold += 140;
      log(r, "ภารกิจสำเร็จ +140 ทอง");
    }
  }
  r.prize = "ชนะการต่อสู้ · ได้ " + gold + " ทอง";
  if (miniBoss(r.last) && r.v.keyFloor === r.floor + 2) r.prize += " · เปิดทางบอสลับ ชั้น " + r.v.keyFloor;
  if (r.v.wager) {
    const amount = r.v.wager;
    const success = r.turn <= limitTurns(amount);
    if (success) r.gold += 2 * amount;
    r.prize += success ? " · ชนะเดิมพัน +" + amount * 2 + " ทอง" : " · เสียเดิมพัน " + amount + " ทอง";
    r.v.wager = 0;
  }
  if (r.room === "trial" && r.turn > 6) r.prize += " · เกิน 6 ตา";
  worldVictory(r);
  if (
    r.v.seals < 2 &&
    [0, 5].includes(r.mode) &&
    (secretBoss(r.last) || dungeonLevel(r, r.floor, r.lane) === 2)
  ) {
    r.v.seals = Math.min(2, r.v.seals + 1);
    r.prize += " · ตราคราส " + r.v.seals + "/2";
  }
  // Roll the actual loot once, before saving the three-card offer.
  r.options = specialLoot(r) ? loot(r, 1, r.room === "boss" ? 2 : r.room === "trial" ? 3 : 0) : [];
  r.screen = "reward";
}
export const specialLoot = (r: Run) =>
  r.room === "elite" || r.room === "boss" || (r.room === "trial" && r.turn <= 6);
function offer(r: Run) {
  r.options = loot(r, 3);
  if (!r.options.length) {
    r.gold += 60;
    return advance(r);
  }
  r.screen = "relic";
}
export function takeItem(r: Run, id: number) {
  if (r.screen !== "relic" || !r.options.includes(id)) return;
  item(r, id);
  advance(r);
}
export const rankGain = (r: Run) =>
  (r.mode === 3 || r.mode === 2 || r.mode === 6 ? 3 : r.mode === 4 || r.room === "swarm" ? 2 : 1) +
  (r.v.growthZone !== Math.floor((r.floor - 1) / 10) ? O(r, 71) : 0);
export function sustainGains(r: Run) {
  return { hp: Math.min(r.max - r.hp, healing(r, r.max * (0.28 + 0.03 * O(r, 42)))), mp: r.cap - r.mp };
}
export function victoryBonus(r: Run) {
  const power = r.mode === 3 ? 6 : r.mode === 2 || r.mode === 6 ? 3 : r.mode === 4 ? 2 : 1;
  const max = r.room !== "boss" ? 0 : r.mode === 1 ? 18 + Math.min(12, cycle(r) * 4) : 14;
  return { power, max: max + (r.room === "boss" ? 4 * O(r, 69) : 0) };
}
export function sustainPreview(r: Run) {
  const { max } = victoryBonus(r);
  const finalHp = (extra: number) => Math.min(r.max + max, r.hp + extra + healing(r, max));
  const before = finalHp(0);
  const { hp, mp } = sustainGains(r);
  const after = r.mode === 1 && r.floor % 60 === 0 ? r.max + max : finalHp(hp);
  return { after, hp: r.mode === 1 && r.floor % 60 === 0 ? 0 : after - before, mp };
}
export function reward(r: Run, choice: number) {
  if (r.screen !== "reward" || ![0, 1, 2].includes(choice)) return;
  if (choice === 0) {
    r.hp += sustainGains(r).hp;
    r.mp = r.cap;
  }
  if (choice === 1) {
    gain(r, r.primary, rankGain(r));
    r.v.growthZone = Math.floor((r.floor - 1) / 10);
    mana(r, O(r, 62));
    if (O(r, 68)) heal(r, 3);
  }
  if (choice === 2) {
    r.charge = Math.min(100, r.charge + 4 * O(r, 63));
    if (specialLoot(r)) {
      if (r.options.length) item(r, r.options[0]);
      else r.power += 2;
      collect(r, r.last);
    } else r.power += 2;
  }
  const bonus = victoryBonus(r);
  r.power += bonus.power;
  if (r.room === "boss") {
    r.max += bonus.max;
    heal(r, bonus.max);
    r.v.altar = secondary(r) < 0;
  }
  if (length(r) && r.floor >= length(r)) {
    r.screen = "clear";
    r.score += 1000;
    return;
  }
  advance(r);
}
export function bossAltar(r: Run, t: number) {
  if (r.screen !== "map" || !r.v.altar || secondary(r) !== -1 || t === r.primary || !starters.includes(t))
    return;
  r.room = "shrine";
  gain(r, t);
  r.v.altar = false;
}
export function advance(r: Run) {
  if (r.floor % 5 === 0) milestone(r, r.primary);
  r.floor++;
  if (r.floor % 10 === 1) r.v.world = newExpedition(r.floor);
  r.v.offer = lootPreview(r);
  if (r.mode === 4) r.seed = Number(r.day.replaceAll("-", "")) + 1379 * r.floor;
  r.screen = "map";
  r.enemies = [];
  r.guard = 0;
  r.pet = r.v.army.length;
  r.combo = 0;
  r.options = [];
  r.target = 0;
  r.cd = {};
  r.turn = 1;
  r.roots = 0;
  r.poison = 0;
  r.reroll = 0;
  if (r.floor % span(r) === 1) r.lane = 1;
  if (r.mode === 1 && r.floor % 60 === 1) {
    r.screen = "oath";
    r.hp = r.max;
  }
}
const rarePool = (r: Run) => all(relics.length).filter((i) => i >= 16 && !has(r, i));
export function eventOptions(r: Run): [string, string, boolean?][] {
  switch (r.room) {
    case "camp":
      return [
        ["พักฟื้น", "ฟื้น 48% ของ HP สูงสุด และ MP เต็ม"],
        ["ฝึกฝน", "โจมตี +2 และฟื้น 10 HP"],
        ["ตั้งสมาธิ", "ชาร์จท่าไม้ตายเต็ม และเพิ่ม HP สูงสุด 10"],
      ];
    case "shrine": {
      const t = secondary(r);
      const choices = t < 0 ? starters.filter((i) => i !== r.primary) : [t];
      return [
        ...choices.map((i): [string, string] => [
          titles[i],
          t < 0 ? skillNames[i][0] + " · " + skillNames[i][3] : "สายรอง +1 ระดับ",
        ]),
        ["คำสาปโลหิต", "เสีย HP สูงสุด 18 จนจบรอบ แลกสมบัติหายากขึ้นไป", r.max <= 68 || !rarePool(r).length],
        ["ขอพร", "เพิ่ม HP สูงสุด 12 และฟื้น 25 HP"],
      ];
    }
    case "traveller": {
      const ep = episode(r);
      if (ep) return missionChoices(r, ep);
      const ze = story(r);
      const locked =
        ("deal" in ze && ((ze.deal === 3 && r.mp < 6) || (ze.deal === 4 && r.charge < 30))) ||
        (ze.goldCost ? r.gold < ze.goldCost : false) ||
        (ze.hpCost ? r.hp <= ze.hpCost : false) ||
        (ze.maxCost ? r.max <= 50 + ze.maxCost : false);
      return [
        ["รับงานล่า", "ชนะอีก 3 ครั้งเพื่อรับทอง 140", !!r.quest],
        ["รับเสบียง", "ฟื้น 25 HP และรับทอง 40"],
        [ze.choice, ze.reward, locked],
        [
          "✦ " + titles[r.primary] + " · " + talents15[r.primary][0],
          talents15[r.primary][1],
          r.primary === 4 && r.hp <= 8,
        ],
      ];
    }
    case "chest":
      return [
        ["เปิดหีบ", "มีโอกาส 25% เจอศัตรูชั้นยอด"],
        ["เก็บเศษทอง", "รับทอง 55 อย่างปลอดภัย"],
      ];
    case "portal":
      return [
        [
          "ผ่านมิติ",
          (titles[r.primary].startsWith("สาย") ? titles[r.primary] : "สาย" + titles[r.primary]) +
            " +2 ระดับ และรับทอง 30",
        ],
        ["เก็บทอง", "รับทอง 50 และฟื้น 15 HP"],
      ];
    case "secret":
      return [r.primary, ...supports(r)].map((t) => [titles[t], "เพิ่ม 2 ระดับ"]);
    default:
      return [];
  }
}
export function event(r: Run, n: number) {
  if (r.screen !== "event" || !eventOptions(r)[n] || eventOptions(r)[n][2]) return;
  switch (r.room) {
    case "camp":
      if (n === 0) {
        heal(r, r.max * 0.48);
        r.mp = r.cap;
      }
      if (n === 1) {
        r.power += 2;
        heal(r, 10);
      }
      if (n === 2) {
        r.max += 10;
        r.charge = 100;
      }
      break;
    case "shrine":
      if (n === eventOptions(r).length - 2) {
        const pool = rarePool(r);
        r.max -= 18;
        r.hp = Math.min(r.hp, r.max);
        const id = pool[int(r, pool.length)];
        item(r, id);
        r.prize = relics[id][0];
        log(r, "คำสาปโลหิต · " + r.prize);
      } else if (n === eventOptions(r).length - 1) {
        r.max += 12;
        heal(r, 25);
      } else {
        const t = secondary(r);
        gain(r, t < 0 ? starters.filter((i) => i !== r.primary)[n] : t);
        r.v.altar = false;
      }
      break;
    case "traveller":
      if (episode(r)) {
        resolveMission(r, n);
        break;
      }
      if (n === 0) r.quest = 3;
      else if (n === 1) {
        heal(r, 25);
        r.gold += 40;
      } else if (n === 3) pathEncounter(r);
      else {
        applyZoneEvent(r);
      }
      break;
    case "chest":
      if (!n) {
        if (rnd(r) < 0.25) {
          r.screen = "map";
          return enter(r, { lane: r.lane, kind: "elite", enemy: zone(r) * 6 + int(r, 5) });
        }
        return offer(r);
      }
      r.gold += 55;
      break;
    case "portal":
      if (!n) {
        gain(r, r.primary, 2);
        r.gold += 30;
      } else {
        r.gold += 50;
        heal(r, 15);
      }
      break;
    case "secret":
      gain(r, [r.primary, ...supports(r)][n], 2);
      break;
  }
  advance(r);
}
export function earnings(r: Run): Wallet {
  if (r.v.practice || (r.screen !== "clear" && r.screen !== "loss")) return wallet();
  const win = r.screen === "clear",
    full = win && r.floor === 60 && [0, 5].includes(r.mode),
    secret = finaleId(r) >= 2;
  const base = r.floor < 10 ? r.floor * 5 : r.floor * 6;
  const essence = full ? (r.mode === 5 ? 700 : 450) : base + (win ? 15 : 0);
  return {
    essence: essence + (secret ? 200 : 0),
    crystals:
      r.v.bossKills +
      (full ? (r.mode === 5 ? 6 : 2) : win && r.mode === 6 ? 1 : 0) +
      (secret ? 5 : 0) +
      r.v.badges.length,
    research: r.eaten * 2 + r.v.dna.filter((n, i) => n > (r.v.inheritedDNA?.[i] ?? 0)).length * 3,
  };
}
export function track(p: Profile, r: Run, old: Run | null) {
  if (r.v.settled || r.v.practice || old?.screen === "clear" || old?.screen === "loss") return;
  // Mid-combat actions usually do not change the journal. Skip 100 predicates until a tracked value changes.
  const journalSize = () =>
    p.seen.length + p.essence.length + p.forms.length + p.items.length + (p.recipes?.length ?? 0) + p.depth;
  const previousJournal = journalSize();
  const prev = level(p);
  const finish = r.screen === "clear" || r.screen === "loss";
  const won = r.screen === "clear";
  p.xp +=
    Math.max(0, r.kills - (old?.kills || 0)) * 26 +
    Math.max(0, r.floor - (old?.floor || 1)) * 10 +
    (won ? 200 : 0);
  p.pts += level(p) - prev;
  p.best = Math.max(p.best, r.score);
  if (r.mode === 1) p.depth = Math.max(p.depth, r.floor);
  if (r.mode === 4) {
    if (p.daily !== r.day) {
      p.daily = r.day;
      p.dailyBest = 0;
    }
    p.dailyBest = Math.max(p.dailyBest, r.score);
  }
  p.records[r.mode] = Math.max(p.records[r.mode], r.score);
  if (finish) {
    const report = summary(r);
    p.archive = [report, ...(p.archive ?? [])].slice(0, historyLimit);
    if (report.finale >= 0) add((p.endings ??= []), report.finale);
    if (won && r.mode === 6) add((p.medals ??= []), r.v.trialCode);
    p.runs++;
    p.builds[r.primary]++;
    if (won) {
      p.wins[r.mode]++;
      if ((r.mode === 0 || r.mode === 5) && (r.ascension || 0) >= (p.ascUnlocked || 0)) {
        p.ascUnlocked = Math.min(5, (p.ascUnlocked || 0) + 1);
      }
    }
  }
  for (const n of r.visited) add(p.seen, n);
  for (const n of r.found) add(p.essence, n);
  if (!p.research) restoreResearch(p);
  for (const id of [...r.visited, ...r.found]) {
    if (names[id] && !p.research!.stars[id]) p.research!.stars[id] = 1;
  }
  if (r.screen === "reward" && r.v.feast?.recipe !== undefined) add((p.recipes ??= []), r.v.feast.recipe);
  for (const n of r.forms) add(p.forms, n);
  for (const n of r.relics) add(p.items, n);
  if (!finish && old && previousJournal === journalSize() && p.achievements) return;
  if (finish) r.v.masteryGains = pathProgress(p, r);
  const before = p.achievements?.length ?? 0;
  awardAchievements(p);
  for (const id of p.achievements!.slice(before)) add(r.v.badges, id);
  if (finish) {
    const gain = earnings(r);
    p.wallet = wallet(p.wallet);
    for (const key of Object.keys(gain) as (keyof Wallet)[]) p.wallet[key] += gain[key];
    p.archive[0].gains = gain;

    p.archive[0].masteryGains = r.v.masteryGains;
    r.v.settled = true;
  }
}
export function awardAchievements(p: Profile) {
  const earned = (p.achievements ??= []);
  if (earned.length === achievements.length) return;
  const known = new Set(earned);
  achievements.forEach((a, i) => {
    if (!known.has(i) && a.check(p)) {
      earned.push(i);
      if (i < 18) p.pts++;
    }
  });
}

export const oaths = [
  ["สัญญาเพลิง", "โจมตีแรงขึ้น 44% แลกกับศัตรูโจมตีแรงขึ้น 18%"],
  ["สัญญาดารา", "พลังท่าไม้ตายเพิ่มอีก 22 ทุกเทิร์น แต่ศัตรู HP เพิ่ม 20%"],
  ["สัญญานักล่า", "เกณฑ์กลืนเพิ่ม 12% กลืนแล้วฟื้น 25% ของ HP สูงสุด แต่ไม่ฟื้น HP หลังชนะ"],
];

// V8. Persistent build and per-encounter tactics are saved with the run.
type Unit = { kind: number; hp: number; max: number; level: number };
type Crop = { kind: number; age: number };
export const units = ["หมาป่า", "โกเลม", "ภูต", "ค้างคาว", "มังกร", "แมงมุม", "โครงกระดูก", "วิญญาณ"];
export const roles = [
  "กัดแรง",
  "รับแรงโจมตี",
  "รักษาทั้งทีม",
  "ดูดเลือด",
  "พ่นไฟหมู่",
  "วางพิษและดัก",
  "เรียกครั้งละสอง",
  "ทะลุเกราะ",
];
export const orders = ["บุก", "คุ้มกัน", "รุมเป้า"];
export const plants = ["ต้นชีวิต", "กระบองเพชร", "เห็ดพิษ", "ทานตะวัน", "กุหลาบกินเนื้อ"];
export const organs = [
  "ปีกมังกร",
  "เขี้ยวหมาป่า",
  "กระดอง",
  "ดวงตา",
  "หนวดไฮดรา",
  "หัวใจมังกร",
  "ต่อมแมงมุม",
  "กระดูกไททัน",
  "เขี้ยวแวมไพร์",
  "สมองไฮดรา",
  "ปีกภูต",
  "ถุงฟักไข่",
  "ตะเกียงหิ่งห้อย",
  "เกล็ดเหมันต์",
  "แก่นเพลิง",
  "รากชุ่มน้ำ",
  "ม่านเงา",
  "นาฬิกาทราย",
  "ลิ้นเมือก",
  "คมเคียว",
  "เขาเหมันต์",
  "งาแมมมอธ",
  "กระดองลาวา",
  "ค้อนเพลิง",
  "ทรายย้อนกาล",
  "ขนนกทอง",
  "ไส้เทียนผี",
  "หางวิญญาณ",
  "ระฆังวิหาร",
  "เกล็ดดารา",
];
const legacyDrops = [
  0, 1, 2, 3, 4, 0, 13, 10, 7, 17, 3, 1, 14, 5, 6, 8, 11, 2, 7, 17, 6, 12, 15, 3, 16, 8, 10, 9, 12, 4, 4, 9,
  11, 15, 16, 5,
];
// Stable IDs. Each organ has two sources.
const speciesDrops = [
  [1, 6, 2, 15, 11, 15],
  [3, 13, 8, 13, 10, 0],
  [14, 1, 14, 7, 12, 7],
  [6, 8, 17, 12, 4, 17],
  [10, 16, 16, 11, 2, 9],
  [0, 3, 5, 9, 5, 4],
].flat();
export function organFor(id: number, r?: Run) {
  if (id === 60) return 29;
  if (id >= 36 && id < 60) return 18 + Math.floor((id - 36) / 2);
  return (r && !r.dropVersion ? legacyDrops : speciesDrops)[id] ?? 0;
}
export const organSources = (r: Run, k: number) => names.filter((_, id) => organFor(id, r) === k);
export function organGain(r: Run, k: number) {
  const before = r.v.dna[k] ?? 0;
  const total = before + (mod(r, 34) ? 2 : 1);
  return { before, after: Math.min(4, total), dust: Math.max(0, total - 4) };
}
export const dnaSlots = (r: Run) => (r.primary === 11 && r.rank[11] >= 2 ? 4 : 3);
export const mutations = [
  { pair: [0, 1], name: "นักล่าราตรี", tip: "ตั้งรับตา 1, 4, 7… หลบ 1 ครั้ง · หลบแล้วฟื้น 6 HP พร้อมกัดสวน" },
  { pair: [2, 6], name: "ป้อมพิษ", tip: "เกราะแตกเติมพิษทุกตัว 3 ชั้น" },
  { pair: [4, 11], name: "รังไฮดรา", tip: "เริ่มพร้อมบริวาร 1 ตัว · ตัวแรกที่ตายตอนตั้งรับแตกเป็นสองตัว" },
  {
    pair: [3, 5],
    name: "มังกรผู้หยั่งรู้",
    tip: "โจมตีหนักของศัตรูถูกขัดจังหวะครั้งแรกที่ตีโดนระหว่างเตรียมท่า",
  },
  {
    pair: [7, 14],
    name: "เกราะเพลิงไททัน",
    tip: "เริ่มศึกได้รับเกราะ +8 · เมื่อใช้ท่าปิดฉากมีเกราะ เผาทุกตัว +1",
  },
  { pair: [8, 16], name: "แวมไพร์เงาราตรี", tip: "คริติคอลได้รับหลบหลีก 1 ตา" },
  { pair: [9, 17], name: "สมองกาลเวลา", tip: "ทุกครั้งที่สมองไฮดราสะท้อนสกิล ฟื้น +3 MP" },
  { pair: [10, 12], name: "ภูตหิ่งห้อย", tip: "เริ่มศึกชาร์จเกจไม้ตายเพิ่ม +15%" },
  { pair: [13, 15], name: "เกล็ดพฤกษาเหมันต์", tip: "เริ่มศึกได้รับรากฟื้นฟู 2 ตา" },
  { pair: [6, 8], name: "เขี้ยวพิษโลหิต", tip: "คริติคอลเติมพิษ +3 และเลือดไหล 2 ตา" },
  { pair: [18, 19], name: "ล่าไร้เสียง", tip: "กระแทกเมือกติดรอยล่า 3 ตา" },
  { pair: [20, 21], name: "ธาราสะสม", tip: "ใช้ท่าตั้งรับเติมเกจไม้ตาย 10%" },
  { pair: [22, 23], name: "จุดชนวน", tip: "ท่าปิดและไม้ตายเผาทุกตัว 3 ชั้น" },
  { pair: [24, 25], name: "ลมย้อน", tip: "โจมตีหมู่คืน 2 MP" },
  { pair: [26, 27], name: "ดวงไฟหลอน", tip: "หลบแล้วศัตรูติดพิษ 5 ชั้น" },
  { pair: [28, 29], name: "พรจากฟ้า", tip: "ใช้ไม้ตายคืน MP เต็ม" },
];
export const mutation = (r: Run) =>
  r.primary === 11 && r.rank[11] >= 5
    ? mutations.findIndex((m) => m.pair.every((k) => r.v.body.includes(k)))
    : -1;
export function switchPath(r: Run, t: number) {
  if (r.screen !== "map" || !r.rank[t]) return;
  r.primary = t;
  r.v.body = r.v.body.slice(0, dnaSlots(r));
}
export const organInfo = [
  "โอกาสหลบ +1.2% ต่อระดับ · ใส่คู่เขี้ยวหมาป่ากัดสวนเมื่อหลบ",
  "กัดซ้ำ 1 หน่วยต่อระดับ เมื่อไม่ได้ตั้งรับ",
  "ลดดาเมจ 1.5% ต่อระดับ",
  "อ่านท่าถัดไป",
  "เมื่อไม่ได้ตั้งรับ โจมตีทุกตัวเพิ่ม 1 ต่อระดับ",
  "เลือดเหลือไม่เกิน 30% ระเบิดไฟ 12 (+3 ต่อขั้นเพิ่ม) ทุกตัวครั้งเดียวต่อศึก",
  "ผู้โจมตีติดพิษ 1 ชั้นเมื่อทำดาเมจ",
  "เริ่มตาพร้อมเกราะคงเหลือ ตีแรงขึ้นสูงสุด 6 ต่อระดับ",
  "คริติคอลฟื้น 3 HP ต่อระดับหนึ่งครั้งต่อท่า",
  "ทุก 3 สกิลโจมตี สะท้อนดาเมจ 30% (+5% ต่อขั้นเพิ่ม)",
  "หลบแล้วลดคูลดาวน์ทุกท่า 1 ตา",
  "กลืนกินแล้วฟักบริวาร 1 ตัว หากยังมีช่อง",
  "เปิดศึกชาร์จไม้ตาย 6 ต่อระดับ",
  "ใช้เกราะเจลแล้วแช่เย็นเป้าหมาย 1 ชั้น",
  "ท่าจบคอมโบเพิ่มไฟ 2 ชั้น",
  "ชนะแล้วฟื้น 3 HP ต่อระดับ",
  "หลบการโจมตีในตาแรกได้ 1 ครั้ง",
  "ตาที่ 3 ฟื้น MP 2 ต่อระดับ",
];
export const runes = ["ไฟ", "น้ำแข็ง", "ลม", "แสง", "น้ำ", "มืด"];
export const reagents = ["เขียว", "ม่วง", "แดง"];
export const spells: Record<string, string> = {
  "000": "อุกกาบาต",
  "120": "พายุธาตุ",
  "222": "พายุหมุน",
  "334": "ฟื้นฟูหมู่",
  "505": "หลุมดำ",
  "111": "ธารน้ำแข็งนิรันดร์",
  "333": "พิพากษาสุริยัน",
  "444": "มหาสมุทรชำระ",
  "555": "อนธการกลืนวิญญาณ",
  "014": "หมอกไอน้ำเดือด",
  "025": "พายุเถ้าทมิฬ",
  "030": "สุริยเพลิงศักดิ์สิทธิ์",
  "114": "หอกน้ำแข็งเยือก",
  "135": "คราสเหมันต์",
  "234": "สายลมแห่งรุ่งอรุณ",
  "240": "วงเวทพายุเพลิง",
  "305": "ดาราสมดุล",
  "345": "ม่านจันทรา",
  "412": "คลื่นพายุเยือกแข็ง",
  "515": "ผลึกต้องสาป",
};
export const potions: Record<string, string> = {
  "00": "พิษซ้อน",
  "01": "แพร่พิษ",
  "02": "ระเบิดพิษ",
  "11": "อ่อนแรง",
  "22": "กัดเกราะ",
  "12": "สกัดเลือด",
};
export const mechanics = [
  "เตาหลอม",
  "ผลึกเหมันต์",
  "คอมโบอัสนี",
  "โต๊ะปรุงยา",
  "เวทโลหิต",
  "ป้อมปราการ",
  "โทสะ",
  "สวนมีชีวิต",
  "กองทัพ",
  "ร่างเงา",
  "วงเวทรูน",
  "คลัง DNA",
];
export const instructions = [
  "เมื่อจับคู่พิษ คลั่ง หรือเวท เริ่มด้วยเกราะเพิ่ม 10 ท่าไฟเพิ่มความร้อน 25–40 ยิ่งร้อนยิ่งแรง ใช้ท่าสายรองเพื่อลด 20 ฟื้น 6 HP เมื่อมีความร้อนพอ และรับเกราะ 9 เมื่อเต็มเสีย 6% HP ต่อเทิร์น ระบายเพื่อเอาตัวรอดหรือจุดระเบิด",
  "ท่าน้ำแข็งสร้างผลึก สูงสุด 5 เก็บไว้รับเกราะหรือทุบเพื่อโจมตีหรือใช้ 2 ผลึกเพื่อหยุดศัตรู บอสต้านการหยุดติดกัน",
  "เปิดโหมดเร่งเพื่อเล่นหลายท่า ใช้ 2 AP ต่อท่า เปลี่ยนท่าคืน 1 AP ซ้ำท่าจบชุด สูงสุด 3 ท่า เลือกพักเพื่อเก็บ AP หรือยิงรวบยอด",
  "ผสมสารสองชนิดก่อนโจมตี สลับลำดับได้ ใช้ 2 MP ต่อสูตร ทุกสูตรให้เกราะ 4–8 ตามพลังโจมตี",
  "ท่าโลหิตใช้ HP เก็บเลือดสำรองจากการดูดหรือท่าสายรอง ใช้ฟื้น HP พร้อมเกราะ 1 ต่อเลือด 4 หน่วย สร้างเกราะเต็มจำนวน หรือโจมตี",
  "รับตรงท่าเพื่อเสริมเกราะและเก็บแรงไว้สวนกลับหรือสร้างป้อม เกราะที่เหลือจะคงอยู่ 82% เมื่อจบเทิร์น",
  "โจมตีและเจ็บตัวสะสมโทสะ (ป้องกันเสีย 25) ใช้ 40 ทุบทะลุเกราะ, 55 คำรามรับเกราะ + ฟื้นเลือด หรือเก็บครบ 100 เข้าร่างคลั่ง 3 เทิร์น",
  "สวนมี 5 ช่อง อายุ 2 เริ่มให้ผลครึ่งหนึ่ง อายุ 3 ให้ผลเต็มทุกตา เก็บเกี่ยวต้นโตเต็มที่เพื่อรับผล 3 เท่า เสริมเกราะแล้วคืนพื้นที่",
  "ใช้สกิลอัญเชิญเรียก 1 ตัว ท่าปิดฉาก 2 ตัว บริวารอยู่ข้ามห้องและช่วยเสริมเกราะตามพลังโจมตีกับเลเวลรวมสูงสุด 4 ขั้น คุ้มกันเสริมอีกขั้นละ 1 ศัตรูชาร์จโจมตีทั้งกอง",
  "บันทึกสกิลได้ 3 ท่า สั่งเงาตีซ้ำท่าละ 40% พร้อมรับเกราะ หรือซ่อนตัวเพื่อเตรียมสังหาร",
  "เรียงรูน 3 ตัว ใช้ 3 MP เพื่อร่าย มี 20 คาถาเฉพาะและสูตรผสมอิสระตามธาตุรูนนำ สูตรที่ร่ายจะบันทึกไว้ในสมุด",
  "ใช้คำสั่งล่าจุดอ่อนในศึกเพื่อติดรอยล่าและตีทะลุไม่ถึงตาย · กลืนเป้าติดรอยล่าครบ 3 ตัวได้ DNA · Lv.2 ใส่ 4 ชิ้น · Lv.5 เปิดกลายพันธุ์ 10 คู่",
];
export const branches = [
  ["เพลิงนิรันดร์", "คงความร้อนครึ่งหนึ่งข้ามห้อง"],
  ["ระเบิดแก่น", "ระเบิดไฟแรงขึ้นครึ่งหนึ่ง"],
  ["ฟีนิกซ์", "คืนชีพครั้งเดียวเมื่อร้อนอย่างน้อย 75"],
  ["ธารน้ำแข็ง", "ผลึกให้เกราะสองเท่า"],
  ["ผลึกแตก", "ทุบผลึกตีแรงขึ้นครึ่งหนึ่ง"],
  ["พายุหิมะ", "คำสั่งแช่แข็งส่งผลทั้งสนาม"],
  ["วิ่งสายฟ้า", "เร่งได้ถึง 4 ท่า"],
  ["อัสนีลูกโซ่", "ท่าเร่งชิ่งใส่อีกเป้าหมาย"],
  ["ปืนราง", "ยิงรวบยอดแรงขึ้นครึ่งหนึ่ง"],
  ["กรดเขียว", "พิษซ้อนเพิ่มสองเท่า"],
  ["พิษระบาด", "เริ่มศึกทุกตัวติดพิษเพิ่ม 3"],
  ["หมอยา", "ผสมยาแล้วฟื้น 3 HP"],
  ["ธนาคารเลือด", "ท่าโลหิตเก็บเลือดเพิ่ม 3"],
  ["เลือดแข็ง", "แปลงเลือดเป็นเกราะสองเท่า"],
  ["เลือดอมตะ", "ใช้เลือดสำรอง 20 หนีตายครั้งเดียว"],
  ["กำแพง", "รับถูกท่าแล้วเกราะเพิ่ม 5"],
  ["แรงสะท้อน", "สวนกลับแรงขึ้นครึ่งหนึ่ง"],
  ["ป้อมเคลื่อนที่", "เก็บแรงกระแทกครึ่งหนึ่งข้ามห้อง"],
  ["บ้าศึก", "โจมตีได้โทสะเพิ่ม 10"],
  ["นักเชือด", "ฆ่าต่อเวลาคลั่งอีก 1 ตา"],
  ["ยักษ์แดง", "คลั่งแล้วดูดเลือด 4 ต่อการโจมตี"],
  ["เร่งราก", "ปลูกแล้วโตทันทีหนึ่งขั้น"],
  ["เก็บเกี่ยว", "เก็บเกี่ยวต้นโตเต็มที่ได้ 5 ทองต่อต้น"],
  ["ป่ากินคน", "กุหลาบกัดสองครั้ง"],
  ["ฝูงมหึมา", "ปลดเพดาน 16 ตัวเมื่อถึง Lv.10"],
  ["อัศวิน", "รวมร่างแล้วฟื้นเต็มและเพิ่ม HP 30%"],
  ["คืนชีพ", "ศัตรูตายกลายเป็นโครงกระดูก"],
  ["ระเบิดวิญญาณ", "บริวารตายหรือถูกสละจะระเบิดหมู่"],
  ["เงาสังหาร", "โจมตีจากที่ซ่อนแรงขึ้น"],
  ["เงาคู่", "ปล่อยเงาแล้วเก็บท่าสุดท้าย"],
  ["ก้าวพริบตา", "ซ่อนตัวแล้วคืน 3 MP"],
  ["จารึก", "คาถาเสียเพียง 1 MP"],
  ["มหาเวท", "อุกกาบาตแรงขึ้นครึ่งหนึ่ง"],
  ["สายธาร", "ร่ายคาถาแล้วได้เกราะ 5"],
  ["วิวัฒน์ไว", "ได้ DNA สองเท่า"],
  ["กลายพันธุ์", "กลืนแล้วได้รับเกราะในห้องถัดไป"],
  ["รังล่า", "กลืนแล้วเกิดลูกสมุน"],
];
export const schools = (t: number) =>
  Array.from({ length: t === 8 ? 4 : 3 }, (_, i) => t * 3 + Number(t > 8) + i);
export const feastNames = [
  "แก่นเพลิง",
  "แก่นเหมันต์",
  "แก่นอัสนี",
  "แก่นพิษ",
  "แก่นโลหิต",
  "แก่นศิลา",
  "แก่นอสูร",
  "แก่นพฤกษา",
  "แก่นฝูงล่า",
  "แก่นเงา",
  "แก่นมนตรา",
  "แก่นกลืนกิน",
] as const;
export const feastTips = [
  "เริ่มศึกศัตรูทุกตัวติดไฟ +3",
  "เริ่มศึกศัตรูทุกตัวติดเย็น +1",
  "เริ่มศึกฟื้น +4 MP ทันที",
  "เริ่มศึกศัตรูทุกตัวติดพิษ +4",
  "ชนะศึกฟื้น HP เพิ่ม +12",
  "เริ่มศึกได้รับเกราะ +16",
  "โจมตีทุกท่าแรงขึ้น +15%",
  "เริ่มศึกได้รากฟื้นฟู 3 ตา",
  "เริ่มศึกเรียกหมาป่าช่วยสู้ 1 ตัว",
  "เริ่มศึกได้หลบหลีก 1 ตา",
  "เริ่มศึกพลังไม้ตาย +25%",
  "ขยายเกณฑ์กลืนกิน +8%",
] as const;
export const feastRecipes = [
  {
    pair: [3, 5],
    name: "เกราะพิษ",
    short: "เกราะแตก กระจายพิษ +6",
    tip: "เริ่มด้วยเกราะ +16 เมื่อศัตรูตีเกราะแตกครั้งแรก ศัตรูทุกตัวติดพิษ +6",
  },
  {
    pair: [7, 8],
    name: "รากพิทักษ์",
    short: "เรียกหมาป่า · รากฟื้นทั้งฝูง",
    tip: "เรียกหมาป่าเมื่อมีที่ว่าง รากฟื้น HP 3 ตา ครั้งแรกได้เกราะ +6 และฟื้น HP บริวารทุกตัว 40%",
  },
  {
    pair: [6, 5],
    name: "เขี้ยวศิลา",
    short: "ตั้งรับครั้งแรก สวนทะลุเกราะ",
    tip: "เริ่มด้วยเกราะ +10 ตั้งรับแล้วกันดาเมจได้ครั้งแรก สวนทะลุเกราะ 6 + 1.5 เท่าของที่กันได้",
  },
  {
    pair: [6, 7],
    name: "เขี้ยวผลิใบ",
    short: "ราก 3 ตา · เกราะ +12",
    tip: "ฟื้นจากราก 3 ตาและรับเกราะ 12 เมื่อเข้าศึก",
  },
  {
    pair: [3, 8],
    name: "ฝูงแตนเขียว",
    short: "หมาป่า +1 · พิษ +5",
    tip: "เรียกหมาป่าถ้ามีที่ว่าง ศัตรูทุกตัวติดพิษ 5 ชั้น",
  },
  {
    pair: [7, 1],
    name: "บัวหิมะ",
    short: "ราก 4 ตา · เย็นจัด +1",
    tip: "ฟื้นจากราก 4 ตา ศัตรูทุกตัวเย็นจัด 1 ชั้น",
  },
  {
    pair: [1, 5],
    name: "โล่ธารน้ำแข็ง",
    short: "เกราะ +22 · เย็นจัด +1",
    tip: "รับเกราะ 22 ศัตรูทุกตัวเย็นจัด 1 ชั้น",
  },
  { pair: [1, 9], name: "เงากระจก", short: "หลบ 1 · เกราะ +10", tip: "หลบการโจมตีหนึ่งครั้งและรับเกราะ 10" },
  {
    pair: [9, 10],
    name: "จันทร์คราส",
    short: "หลบ 1 · ไม้ตาย +30",
    tip: "หลบการโจมตีหนึ่งครั้งและชาร์จไม้ตาย 30%",
  },
  {
    pair: [0, 1],
    name: "หมอกเดือด",
    short: "ไฟ +4 · ลดชาร์จ",
    tip: "ติดไฟ 4 ชั้นทุกตัว ลดแรงชาร์จครั้งแรก 60%",
  },
  {
    pair: [0, 6],
    name: "เขี้ยวปะทุ",
    short: "ไฟ +4 · ไม้ตาย +35",
    tip: "ติดไฟ 4 ชั้นทุกตัวและชาร์จไม้ตาย 35%",
  },
  {
    pair: [0, 4],
    name: "โลหิตสุริยะ",
    short: "ฟื้น 22 HP · ไฟ +3",
    tip: "ฟื้น 22 HP ศัตรูทุกตัวติดไฟ 3 ชั้น",
  },
  { pair: [0, 2], name: "พายุประกาย", short: "ไฟ +3 · คืน 6 MP", tip: "คืน 6 MP และติดไฟ 3 ชั้นทุกตัว" },
  {
    pair: [3, 4],
    name: "กุหลาบพิษ",
    short: "พิษ +6 · ฟื้น 16 HP",
    tip: "ฟื้น 16 HP ศัตรูทุกตัวติดพิษ 6 ชั้น",
  },
  {
    pair: [5, 11],
    name: "ปากเหล็ก",
    short: "เกราะ +16 · รอยล่า 3 ตา",
    tip: "รับเกราะ 16 และประทับรอยล่าทุกตัว 3 ตา",
  },
  { pair: [3, 9], name: "ม่านพิษ", short: "หลบ 1 · พิษ +4", tip: "หลบหนึ่งครั้ง ศัตรูทุกตัวติดพิษ 4 ชั้น" },
  { pair: [5, 10], name: "ป้อมดารา", short: "เกราะ +18 · ไม้ตาย +25", tip: "รับเกราะ 18 และชาร์จไม้ตาย 25%" },
  {
    pair: [4, 11],
    name: "หัวใจมังกร",
    short: "ฟื้น 25 HP · รอยล่า 3 ตา",
    tip: "ฟื้น 25 HP และประทับรอยล่าทุกตัว 3 ตา",
  },
] as const;
type Feast = { id: number; element: number; rooms: number; recipe?: number };
export function feastResult(source: number, prey: number) {
  const index = feastRecipes.findIndex(
    ({ pair: [a, b] }) => (a === source && b === prey) || (a === prey && b === source),
  );
  return index < 0
    ? { name: feastNames[prey], tip: feastTips[prey], short: feastTips[prey], recipe: undefined, rooms: 2 }
    : { ...feastRecipes[index], recipe: index, rooms: 1 };
}
// The active base stays fixed through a battle. Neither a mixed essence nor
// another foe from this battle can supply an ingredient.
export function feastPreview(r: Run, prey: number) {
  const source =
    r.screen === "battle"
      ? r.v.feastActive
      : r.v.feast?.recipe === undefined
        ? (r.v.feast?.element ?? -1)
        : -1;
  return feastResult(source, prey);
}
export function feastStatus(r: Run) {
  const v = r.v;
  const fighting = r.screen === "battle";
  const recipe = fighting ? v.mixActive : (v.feast?.recipe ?? -1);
  const element = fighting ? v.feastActive : (v.feast?.element ?? -1);
  const rooms = fighting ? 0 : (v.feast?.rooms ?? 0);
  if (recipe >= 0)
    return { ...feastRecipes[recipe], recipe, element: -1, rooms, spent: fighting && v.mixSpent };
  if (element < 0) return null;
  return { name: feastNames[element], tip: feastTips[element], recipe: -1, element, rooms, spent: false };
}
function encounter() {
  return {
    steam: false,
    crystal: 0,
    release: 0,
    parries: 0,
    loan: false,
    debt: 0,
    due: 0,
    challenge: false,
    deadline: 0,
    duelDone: false,
    sealed: "",
    copied: "",
    copyDamage: 0,
    heat: 0,
    ice: 0,
    ap: 4,
    rush: false,
    chain: [] as number[],
    rage: 0,
    fury: 0,
    frenzy: false,
    blood: 0,
    hidden: false,
    copies: [] as number[],
    mix: "",
    special: "",
    used: false,
    artifact: -1,
    played: false,
    weak: 0,
    immune: 0,
    prior: -99,
    reserve: 0,
    shackle: 0,
    echo: 0,
    bonus: 0,
    evade: false,
    feastActive: -1,
    mixActive: -1,
    mixSpent: false,
    mealPending: false,
    fusionCd: 1,
    lastCrit: false,
    freeBolt: false,
    general: false,
    lastSpell: "",
    hatch: false,
    heart: false,
    echoCount: 0,
    split: false,
    interrupted: false,
    armyRest: 0,
    history: null as { hp: number; mp: number; guard: number } | null,
  };
}
function buildState() {
  return {
    ...encounter(),
    echo42: legacy42(),
    army: [] as Unit[],
    garden: [] as Crop[],
    dna: organs.map(() => 0),
    inheritedDNA: [] as number[],
    keyFloor: -1,
    pinned: -1,
    pacts: [0, 0, 0],
    practice: 0,
    friends: [0, 0],
    world: newExpedition(1),
    origin: [] as number[],
    pathLevel: 1,
    aurora: false,
    crown: false,
    awaken: false,
    earlySkill: -1,
    freeBloom: false,
    growthZone: -1,
    masteryGains: [] as { id: number; xp: number; before: number; after: number }[],
    bossKills: 0,
    badges: [] as number[],
    settled: false,
    seals: 0,
    ateSun: false,
    trialCode: 0,
    contract: -1,
    delivered: false,
    helped: -1,
    edges: {} as Record<number, number>,
    blooms: {} as Record<number, number>,
    wager: 0,
    marketFloor: -1,
    savedSeed: -1,
    hunts: 0,
    trail: {} as Record<number, number>,
    mastery: {} as Record<number, number[]>,
    savedByRage: false,
    dust: 0,
    insured: false,
    insuranceUsed: false,
    offer: -1,
    serviceFloor: -1,
    supplyWindow: -1,
    healZone: -1,
    body: [] as number[],
    version: 9,
    blessings: [] as Milestone[],
    pending: [] as number[],
    altar: false,
    mods: [] as number[],
    book: [] as string[],
    order: 0,
    kind: 0,
    seed: 0,
    extra: 0,

    revive: false,
    hide: 0,
    feast: null as Feast | null,
    upgraded: [] as number[],
  };
}
export function migrate(r: Run) {
  if ((r.rulesVersion ?? 0) > 35) throw Error("Newer rules");
  r.rulesVersion = 35;
  r.usedTerrain = r.usedTerrain === true;
  if (r.v?.feast) {
    const f = r.v.feast;
    if (
      !Number.isInteger(f.element) ||
      !feastNames[f.element] ||
      !Number.isInteger(f.rooms) ||
      f.rooms < 1 ||
      f.rooms > 2 ||
      (f.recipe !== undefined && (!Number.isInteger(f.recipe) || !feastRecipes[f.recipe] || f.rooms !== 1))
    )
      r.v.feast = null;
  }
  if (r.v && !feastRecipes[r.v.mixActive]) r.v.mixActive = -1;
  if (r.v) {
    // Older journeys did not record optional bosses. Count only guaranteed clears.
    r.v.bossKills =
      Number.isSafeInteger(r.v.bossKills) && r.v.bossKills >= 0
        ? r.v.bossKills
        : Math.floor((r.floor - 1) / span(r)) + Number(r.screen === "reward" && boss(r.last));
    r.v.badges = achievements
      .map((_, i) => i)
      .filter((i) => Array.isArray(r.v.badges) && r.v.badges.includes(i));
    r.v.settled = false;
  }
  r.talents = normalizeTalents(r.mode === 4 ? [] : r.talents);
  if (
    !Number.isInteger(r.primary) ||
    !starters.includes(r.primary) ||
    r.rank.length !== 12 ||
    !r.rank[r.primary] ||
    (r.screen === "battle" && !r.enemies[r.target])
  )
    throw Error("Invalid run");
  if (
    !Array.isArray(r.skills) ||
    !Array.isArray(r.forms) ||
    !Array.isArray(r.visited) ||
    !Array.isArray(r.options) ||
    !Array.isArray(r.relics) ||
    !Array.isArray(r.enemies) ||
    !Array.isArray(r.found) ||
    !Number.isInteger(r.floor) ||
    r.floor < 1 ||
    !["map", "battle", "reward", "oath", "event", "shop", "relic", "feast"].includes(r.screen)
  )
    throw Error("Invalid checkpoint");
  for (const e of r.enemies) {
    if (!e || !Number.isInteger(e.id) || !names[e.id]) throw Error("Invalid enemy");
    if (e.broken !== true) delete e.broken;
    if (e.exposed !== true) delete e.exposed;
    if (e.counterAt !== r.turn) delete e.counterAt;
    if (
      e.pressure !== undefined &&
      (!Number.isInteger(e.pressure) || e.pressure < 0 || e.pressure >= breakCap(e))
    )
      e.pressure = 0;
    if (e.plan && (![1, 2, 3, 5, 6, 7].includes(e.plan.type) || e.plan.turn !== r.turn)) delete e.plan;
    if (e.safeThrough !== undefined && (!Number.isInteger(e.safeThrough) || e.safeThrough > r.turn + 2))
      delete e.safeThrough;
  }
  if (r.v?.version === 9) {
    if (
      !Array.isArray(r.v.blessings) ||
      !Array.isArray(r.v.pending) ||
      !Array.isArray(r.v.dna) ||
      !Array.isArray(r.v.body) ||
      r.rank.filter(Boolean).length > 2 ||
      r.skills.length > 4 ||
      r.skills.some((s) => s < 0 || s >= 48)
    )
      throw Error("Invalid loadout");
    r.v.upgraded ??= [];
    if (r.v.garden?.length > 5) r.v.garden = r.v.garden.slice(0, 5);
    r.rank.forEach((lv, p) => {
      if (lv >= 20) add(r.forms, p + 24);
    });
    r.v = { ...buildState(), ...r.v, echo42: restore42(r.v.echo42) };
    if (!Array.isArray(r.v.origin) || r.mode === 4) r.v.origin = [];
    const activeKeys = r.v.origin.filter(isKey).slice(0, 2);
    r.v.origin = originNodes
      .map((_, i) => i)
      .filter((i) => r.v.origin.includes(i) && (!isKey(i) || activeKeys.includes(i)));
    r.v.pathLevel = Math.max(1, Math.min(30, amount(r.v.pathLevel)));
    if (r.v.pathLevel < 20) r.v.awaken = false;
    if (r.v.pathLevel < 25) r.v.crown = false;
    if (r.v.pathLevel < 8) r.v.aurora = false;
    if (r.mode === 4) {
      r.v.pathLevel = 1;
      r.v.awaken = r.v.crown = r.v.aurora = r.v.freeBloom = false;
      r.v.earlySkill = -1;
    }
    if (
      !Array.isArray(r.v.pacts) ||
      r.v.pacts.length !== 3 ||
      r.v.pacts.some((x) => !Number.isSafeInteger(x) || x < 0)
    )
      r.v.pacts = [0, 0, 0];
    if (!r.v.pacts.some(Boolean) && oaths[r.oath]) r.v.pacts[r.oath] = 1;
    if (
      !Array.isArray(r.v.friends) ||
      r.v.friends.length !== 2 ||
      r.v.friends.some((n) => !Number.isInteger(n) || n < 0 || n > 6)
    )
      r.v.friends = [0, 0];
    if (!stakes.includes(r.v.wager)) r.v.wager = 0;
    r.v.world = readExpedition(r);
    if (!Number.isInteger(r.v.seals) || r.v.seals < 0 || r.v.seals > 2) r.v.seals = 0;
    if (!Number.isInteger(r.v.trialCode) || !challenges[r.v.trialCode]) r.v.trialCode = 0;
    r.v.ateSun = r.v.ateSun === true && r.last === 60;
    r.v.blooms = Object.fromEntries(
      Object.entries(r.v.blooms ?? {})
        .filter(
          ([id, j]) =>
            String(+id) === id && r.skills.includes(+id) && Number.isInteger(j) && !!skillMutations[+id]?.[j],
        )
        .slice(0, bloomLimit(r)),
    );
    r.v.edges = Object.fromEntries(
      Object.entries(r.v.edges ?? {}).filter(
        ([id, b]) => Number.isInteger(+id) && +id >= 0 && +id < 48 && (b === 1 || b === 2),
      ),
    );
    // Identify already-spawned boss companions in V25 saves.
    if (r.screen === "battle") {
      const leader = r.enemies.find((e) => boss(e.id));
      for (const ally of r.enemies) {
        if (ally.role || !leader || leader.phase < 2) continue;
        if (leader.id === 5 && ally.id === 3) ally.role = "root";
        if (leader.id === 35 && ally.id === 30) ally.role = leader.phase === 2 ? "regen" : "toxin";
      }
    }
    if (r.screen === "map" && r.floor > 1) r.v.trail[r.floor - 1] = r.lane;
    r.v.dna = organs.map((_, i) => {
      const l = r.v.dna[i] ?? 0;
      r.v.dust += Math.max(0, l - 4);
      return Math.min(4, l);
    });
    r.v.body = r.v.body.slice(0, dnaSlots(r));
    return r;
  }
  const legacy = r.v;
  r.v = { ...buildState(), ...legacy, version: 9 };
  r.v.world = readExpedition(r);
  if ((legacy as { pick?: number } | undefined)?.pick)
    r.v.blessings.push({ path: r.primary, level: 0, floor: r.floor - 1 });
  if (!legacy) {
    const old = r.pet;
    for (let i = 0; i < old; i++) recruit(r, 0);
    for (const id of r.found) collect(r, id);
  }
  const second = secondary(r);
  r.rank = r.rank.map((v, t) => (t === r.primary || t === second ? v : 0));
  const pool = [
    ...pathSkills(r.primary, r.rank[r.primary]),
    ...(second < 0 ? [] : pathSkills(second, r.rank[second])),
  ];
  const all = [...new Set([...r.skills.filter((s) => pool.includes(s)), ...pool])];
  r.skills = all.slice(0, 4);
  r.v.pending = all.slice(4);
  if (r.screen === "battle") r.last = r.enemies[0].id;
  if ((r.screen as string) === "feast") {
    if (r.enemies.length) r.screen = "battle";
    else won(r);
  } else if (r.screen === "reward" || (r.screen === "relic" && specialLoot(r))) {
    if (r.last < 0) r.last = r.visited.at(-1) ?? 0;
    if (r.screen === "reward") r.options = specialLoot(r) ? loot(r, 1) : [];
    else r.options = r.options.slice(0, 1);
    r.screen = "reward";
  }
  r.v.dna = organs.map((_, i) => {
    const l = r.v.dna[i] ?? 0;
    r.v.dust += Math.max(0, l - 4);
    return Math.min(4, l);
  });
  return r;
}
export function supports(r: Run) {
  const t = secondary(r);
  return t < 0 ? [] : [t];
}
const mod = (r: Run, i: number) => r.v.mods.includes(i);
const dna = (r: Run, i: number) =>
  r.v.body.includes(i) ? Math.min(4, r.v.dna[i]) : r.v.echo42.relicDNA === i ? 1 : 0;
function collect(r: Run, id: number) {
  grantOrgan(r, organFor(id, r));
}
function grantOrgan(r: Run, k: number) {
  log(r, "DNA · " + organs[k]);
  const { after, dust } = organGain(r, k);
  r.v.dust += dust;
  r.v.dna[k] = after;
  if (r.v.body.length < dnaSlots(r)) add(r.v.body, k);
}
export function capacity(r: Run) {
  const lv = r.rank[8];
  return Math.min(
    mod(r, 24) && lv >= 10 ? 16 : 12,
    (lv >= 8 ? 12 : lv >= 5 ? 8 : lv >= 2 ? 6 : 4) + r.v.extra + (mod(r, 24) && lv >= 10 ? 4 : 0),
  );
}
export function recruit(r: Run, kind: number) {
  const v = r.v;
  if (v.army.length >= capacity(r) || !units[kind]) return;
  const max = Math.ceil((kind === 1 ? 32 : 18) + r.power * 0.58);
  v.army.push({ kind, hp: max, max, level: 1 });
  r.pet = v.army.length;
}
function startEncounter(r: Run) {
  r.usedTerrain = false;
  const v = r.v;
  const carry = {
    heat: mod(r, 0) ? Math.floor(v.heat / 2) : 0,
    fury: v.fury,
    rage: Math.min(100, v.rage),
    blood: Math.min(15, v.blood),
  };
  Object.assign(v, encounter(), carry);
  Object.assign(v.echo42, fight42());
  r.charge = Math.min(100, r.charge + 6 * dna(r, 12) + Math.max(0, dna(r, 3) - 1) * 5);
  r.guard += Math.max(0, dna(r, 16) - 1) * 4 + (dna(r, 2) === 4 ? 12 : 0);
  if (dna(r, 12) === 4) mana(r, 3);
  if (v.body.length >= 3) r.guard += 2;
  if (owns(r, 1)) r.guard += 9;
  if (r.primary !== 8 && !(r.primary === 11 && mod(r, 36))) v.army = [];
  r.pet = v.army.length;
  const min = has(r, 24) + Number(r.primary === 8 || activeMutations(r).includes(2));
  while (r.pet < min) recruit(r, v.kind);
  if (setCount(r, 3) >= 2) r.roots = Math.max(3, r.roots);
  if (setCount(r, 3) >= 3) recruit(r, v.kind);
  if (has(r, 47)) recruit(r, v.kind);
  if (r.primary !== 6) v.fury = 0;
  if (synergy(r, 5, 6)) r.guard += 6;
  if (synergy(r, 1, 7)) r.roots = Math.max(r.roots, 2);
  if (activeMutations(r).includes(4)) r.guard += 8;
  if (activeMutations(r).includes(7)) r.charge = Math.min(100, r.charge + 15);
  if (activeMutations(r).includes(8)) r.roots = Math.max(r.roots, 2);

  if (r.primary === 7) {
    if (v.savedSeed >= 0 && v.garden.length < 5) {
      v.garden.push({ kind: v.savedSeed, age: 2 });
      v.savedSeed = -1;
      log(r, "เมล็ดข้ามศึกงอกแล้ว · อายุ 2");
    }
    if (v.garden.length < 5) v.garden.push({ kind: v.seed, age: 1 });
    if (synergy(r, 7, 8) && !r.pet) recruit(r, 0);
  }
  if (r.primary === 0 && supports(r).some((t) => [3, 6, 10].includes(t))) {
    r.guard += 10;
  }
  if (r.primary === 11 && v.hide) {
    r.guard += v.hide;
    v.hide = 0;
  }
}
export function meter(r: Run) {
  const v = r.v;
  return [
    v.heat + "/100",
    v.ice + "/5",
    v.ap + " AP" + (v.rush ? " · เร่ง" : ""),
    v.mix
      .split("")
      .map((i) => reagents[+i])
      .join("+") || "ผสมยา",
    v.blood + "/40",
    r.damage + " แรง",
    v.fury ? "คลั่ง " + v.fury + " ตา" : v.rage + "/100",
    v.garden.length + "/5",
    r.pet + "/" + capacity(r) + " · " + orders[v.order],
    v.copies.length + "/3",
    v.mix
      .split("")
      .map((i) => runes[+i])
      .join("") || "ผูกรูน",
    v.body.length + "/" + dnaSlots(r),
  ][r.primary];
}
export function formula(r: Run, code = r.v.mix) {
  return r.primary === 3
    ? potions[code.split("").sort().join("")]
    : spells[code] ||
        (/^[0-5]{3}$/.test(code)
          ? runes[+code[0]] +
            "·" +
            ["หอก", "กัดกร่อน", "พายุ", "กระแทก", "สูบพลัง", "แฝด"][+code[1]] +
            "·" +
            runes[+code[2]]
          : "");
}
export const recipes: Record<string, string> = {
  "00": "ใส่พิษ 8 · เกราะ 2",
  "01": "แพร่พิษให้ทุกตัว",
  "02": "ล้างพิษเพื่อระเบิด ×3",
  "11": "ลดแรงตี 30% สองตา",
  "22": "ละลายเกราะและตีทะลุ",
  "12": "ดูดพิษเพื่อฟื้นเลือด",
  "000": "ไฟรุนแรงใส่เป้า",
  "120": "พิษ ไฟ น้ำแข็งหมู่",
  "222": "โจมตีหมู่และหยุดเป้าหมาย",
  "334": "ฟื้นทั้งทีม",
  "505": "ดูดเกราะและโจมตีหมู่",
  "111": "เย็นจัด +2 ทุกตัว + เกราะ 8",
  "333": "แสงทะลุเกราะหมู่ + ชาร์จไม้ตาย 15%",
  "444": "ฟื้น 10 HP + เกราะ 6 + ล้างพิษ",
  "555": "ตีทะลุแรง + เลือดไหล 3 ตา + อ่อนแรงศัตรู",
  "014": "ไฟ + เย็นหมู่ และลดแรงศัตรู 1 ตา",
  "025": "เผาทุกตัว +2 และตีทะลุหมู่",
  "030": "ตีทะลุแรง + ฟื้น 6 HP + ไฟ +2",
  "114": "แช่แข็งเป้าทันที + เกราะ 6",
  "135": "เย็น +2 · หลบหลีก 1 ตา · ตีทะลุ",
  "234": "ฟื้น 6 HP + ฟื้น 2 MP + เกราะ 6",
  "240": "ตีหมู่ทะลุเกราะ + ไฟ +1 ทุกตัว",
  "305": "ชาร์จไม้ตาย +20% + ตีทะลุแรง",
  "345": "เกราะ +14 + ฟื้น 5 HP",
  "412": "เย็น +1 ทุกตัว + ตีหมู่ + ฟื้น 4 HP",
  "515": "พิษ +5 + เย็น +2 + ล้างเกราะเป้า",
};
export const actions = [
  ["ระบาย", "จุดระเบิด"],
  ["ทุบผลึก", "แช่แข็ง"],
  ["เร่งจังหวะ", "พักเก็บ AP", "ยิงรวบยอด"],
  ["ปรุงยา"],
  ["ถ่ายเลือด", "เกราะเลือด", "หอกเลือด"],
  ["รับเบา", "รับชาร์จ", "รับพิเศษ", "สวนกลับ", "สร้างป้อม"],
  ["ทุบโทสะ", "คำรามคลั่ง", "เข้าร่างคลั่ง"],
  ["รดน้ำ", "เก็บเกี่ยว"],
  ["เสียสละ", "รวมร่าง"],
  ["ปล่อยเงา", "ซ่อนตัว", "ลอบสังหาร"],
  ["ร่ายคาถา"],
  ["ล่าจุดอ่อน"],
];
export function canPrepare(r: Run, i: number) {
  const v = r.v;
  return (
    r.screen === "battle" &&
    !v.used &&
    !!actions[r.primary][i] &&
    !![
      [v.heat >= 25, v.heat >= 50],
      [v.ice > 0, v.ice >= 2],
      [!v.rush, true, v.ap >= 2],
      [v.mix.length === 2 && r.mp >= formulaCost(r)],
      [v.blood > 0, v.blood > 0, v.blood > 0],
      [true, true, true, r.damage > 0 || v.parries >= 2, r.damage > 0],
      [v.rage >= 40 && !v.fury, v.rage >= 55 && !v.fury, v.rage >= 100 && !v.fury],
      [v.garden.length > 0, v.garden.some((c) => c.age >= 3)],
      [r.pet > 0, !!fusion(r)],
      [v.copies.length > 0, !v.hidden, v.hidden],
      [v.mix.length === 3 && v.mix.startsWith(v.sealed) && r.mp >= formulaCost(r)],
      [r.enemies.some((x) => x.hp > 0 && x.mark < 3)],
    ][r.primary][i]
  );
}
function fusion(r: Run) {
  const army = r.v.army;
  for (let i = 0; i < army.length; i++) {
    const j = army.findIndex(
      (b, k) => k > i && b.level === army[i].level && b.kind === army[i].kind && b.level < 4,
    );
    if (j >= 0) return [i, j];
  }
}
export const formulaCost = (r: Run) => (r.primary === 3 ? 2 : mod(r, 31) || r.v.sealed ? 1 : 3);
export function prepare(r: Run, i: number) {
  if (!canPrepare(r, i)) return;
  const v = r.v;
  v.used = true;
  v.special = actions[r.primary][i];
  if (r.primary === 2 && i === 0) v.rush = true;
  if (r.primary === 6 && i === 2 && v.challenge && !v.duelDone) {
    r.enemies[r.target].duel = true;
    v.deadline = r.turn + 1;
    v.duelDone = true;
  }
  if (r.primary === 8 && i === 1) {
    const [a, b] = fusion(r)!;
    const u = v.army[a],
      other = v.army[b];
    u.level++;
    u.max = Math.ceil((u.max + other.max) * (mod(r, 25) ? 1.3 : 1));
    u.hp = mod(r, 25) ? u.max : u.hp + other.hp;
    if (build42(r) === 1) {
      u.hp += 12;
      u.max += 12;
    }
    v.army.splice(b, 1);
    r.pet--;
  }
  if (r.primary === 3 || r.primary === 10) {
    r.mp -= formulaCost(r);
    if (r.primary === 10 && !v.book.includes(v.mix)) v.book.push(v.mix);
  }
}
export function equipDNA(r: Run, k: number) {
  const v = r.v;
  if (!v.dna[k] || (r.screen === "battle" && v.used)) return;
  if (v.body.includes(k)) v.body.splice(v.body.indexOf(k), 1);
  else if (v.body.length < dnaSlots(r)) v.body.push(k);
}
export function choose(r: Run, k: number) {
  const v = r.v;
  if (r.screen !== "battle") return;
  if (r.primary === 8 && units[k]) v.kind = k;
  if (r.primary === 7 && plants[k]) v.seed = k;
  if (r.primary === 11) equipDNA(r, k);
  if ((r.primary === 3 || r.primary === 10) && !v.used) {
    const n = r.primary === 3 ? 2 : 3;
    if (k === -1) v.mix = v.sealed;
    else if (k >= 0 && k < (n === 2 ? 3 : 6) && v.mix.length < n) v.mix += k;
  }
}
export function milestones(r: Run) {
  const next = r.v.blessings[0];
  if (!next || r.screen !== "map") return [];
  return [...schools(next.path), ...(next.path === 8 ? [37] : []), 38, 39].filter((i) =>
    i === 37 ? capacity(r) < 12 : i >= 38 || !mod(r, i),
  );
}
export function evolveBuild(r: Run, i: number) {
  if (!milestones(r).includes(i)) return;
  if (i === 37) r.v.extra += 2;
  else if (i === 38) heal(r, r.max * 0.25);
  else if (i === 39) r.gold += 60;
  else add(r.v.mods, i);
  const next = r.v.blessings.shift()!;
  if (!next.level && next.floor % 10 === 0) {
    r.charge = 100;
    r.gold += 30;
  }
}
export const milestoneLabels = [
  ...branches,
  ["ขยายกองทัพ", "เพิ่มที่ว่าง 2 ช่อง"],
  ["น้ำพุ", "ฟื้น 25% HP"],
  ["กองทุน", "รับทอง 60"],
];

export const artifacts: Record<number, string> = {
  0: "พลังท่าเพิ่ม 50% แต่ศัตรูตีแรงขึ้น 25% ตานี้",
  1: "สละเกราะทั้งหมดเป็น HP สูงสุด 30",
  3: "จ่าย 15 ทองเพื่อจ้างโกเลม",
  4: "เผา MP ทั้งหมดเป็นเกราะ ×2",
  5: "จ่าย 5 MP เพื่อรับประกันคริติคอล",
  6: "ทิ้งคอมโบเพื่อฟื้น 5 HP ต่อแต้ม",
  7: "หลบแน่นอนหนึ่งครั้งแต่ท่านี้ตีเบาลงครึ่งหนึ่ง",
  11: "ถ่ายพิษบนตัวเราไปใส่ศัตรูทั้งหมด",
  13: "รับเกราะเท่ากับพลังโจมตีศัตรู แลกกับเสีย 6 HP",
  14: "ทำลายโล่และปิดท่าพิเศษศัตรูหนึ่งตา",
  16: "ล้างคูลดาวน์ทั้งหมด แลกกับ HP 5",
  20: "เปลี่ยนเกราะครึ่งหนึ่งเป็นดาเมจทะลุหมู่",
  25: "สละ 30 พลังไม้ตายเพื่อโจมตีหมู่",
  29: "บริวารที่ตายตานี้คืนชีพและโต้กลับ",
  33: "คัดลอกท่าก่อนหน้าอีกครึ่งแรง",
  36: "คอมโบเต็มแล้วเปิดเทิร์นพิเศษ 1 ครั้ง",
  43: "ย้อน HP/MP/เกราะของตัวเองกลับ 1 เทิร์นและล้างพิษ",
};
export function artifactReady(r: Run, id: number) {
  if (r.screen !== "battle" || !has(r, id) || !artifacts[id] || r.v.played) return false;
  const conditions: Record<number, boolean> = {
    1: r.guard > 0,
    3: r.gold >= 15 && r.pet < capacity(r),
    4: r.mp > 0,
    5: r.mp >= 5,
    6: r.combo > 0,
    11: r.poison > 0,
    13: r.hp > 6,
    16: r.hp > 5,
    20: r.guard > 1,
    25: r.charge >= 30,
    29: r.pet > 0,
    33: r.v.prior !== -99 && skill(r, r.v.prior).damage > 0,
    36: r.combo === 4,
    43: !!r.v.history,
  };
  return conditions[id] ?? true;
}
export function trigger(r: Run, id: number) {
  if (!artifactReady(r, id)) return;
  const v = r.v;
  v.played = true;
  v.artifact = id;
  switch (id) {
    case 1:
      heal(r, Math.min(30, r.guard));
      r.guard = 0;
      break;
    case 3:
      r.gold -= 15;
      recruit(r, 1);
      break;
    case 4:
      r.guard += 2 * r.mp;
      r.mp = 0;
      break;
    case 5:
      r.mp -= 5;
      break;
    case 6:
      heal(r, 5 * r.combo);
      r.combo = 0;
      break;
    case 11:
      for (const e of r.enemies) e.venom += 4 * r.poison;
      r.poison = 0;
      break;
    case 13:
      r.hp -= 6;
      r.guard += r.enemies[r.target].atk;
      break;
    case 14:
      r.enemies[r.target].shield = 0;
      v.shackle = 1;
      break;
    case 16:
      r.hp -= 5;
      r.cd = {};
      break;
    case 20:
      v.bonus = Math.floor(r.guard / 2);
      r.guard -= v.bonus;
      break;
    case 25:
      r.charge -= 30;
      break;
    case 33:
      v.echo = Math.round(skill(r, v.prior).damage * 0.5);
      break;
    case 36:
      r.combo = 0;
      break;
    case 43:
      if (v.history) {
        r.hp = Math.min(r.max, v.history.hp);
        r.mp = Math.min(r.cap, v.history.mp);
        r.guard = v.history.guard;
        r.poison = 0;
      }
      break;
  }
  log(r, "เปิดใช้ " + relics[id][0]);
}
for (const [id, detail] of Object.entries(artifacts)) relics[+id][1] = "กดใช้ · " + detail;

function armyDeath(r: Run, u: Unit) {
  if (r.primary === 8 && secondary(r) === 0) for (const e of r.enemies) hit(e, 6 + r.power * 0.15, true);
  if (dna(r, 11) === 4 && !r.v.hatch) {
    r.v.hatch = true;
    u.hp = u.max;
    return;
  }
  if (mod(r, 27)) for (const e of r.enemies) hit(e, (10 + r.power * 0.32) * u.level, true);
  if (r.v.artifact === 29) {
    u.hp = u.max;
    for (const e of r.enemies) hit(e, 8 + r.power * 0.3, true);
  }
}
// A single shield grant per action, even if the double-attack relic plays troops twice.
export function formationGuard(r: Run) {
  if (r.primary !== 8 || !r.pet) return 0;
  const ranks = Math.min(
    4,
    r.v.army.reduce((sum, u) => sum + u.level, 0),
  );
  return Math.floor(ranks * Math.min(3, r.power / 22)) + (r.v.order === 1 ? ranks : 0);
}
function troops(r: Run, aim: Foe) {
  const v = r.v;
  const strength = 1 / Math.pow(Math.max(1, r.pet / 2), 0.78);
  r.guard += Math.min(2, r.pet) + Number(r.primary === 8 && r.pet > 0 && r.turn === 1);
  if (r.primary === 8 && r.floor > 30 && r.pet >= 2) r.guard += classGuard(r);
  if (petDragon(r)) hit(aim, 10 + r.power * 0.4);
  for (const [j, u] of v.army.entries()) {
    if (r.primary === 8 && v.order === 1 && j > 0) continue;
    if (r.primary === 8 && v.order === 1 && v.army.length > 1)
      u.hp = Math.min(u.max, u.hp + Math.min(5, v.army.length));
    const target =
      v.order === 2 ? aim : r.enemies[j % r.enemies.length].hp > 0 ? r.enemies[j % r.enemies.length] : aim;
    const p =
      (3.5 + r.power * 0.11) *
      strength *
      1.74 ** (u.level - 1) *
      (v.order === 0 ? 1.12 : v.order === 1 ? 0.55 : 1);
    if (u.kind === 2 && j === v.army.findIndex((x) => x.kind === 2)) {
      heal(r, 1);
      for (const ally of v.army) ally.hp = Math.min(ally.max, ally.hp + 1);
    }
    if (u.kind === 3 && r.turn % 2 === 0) heal(r, 1);
    if (u.kind === 4) for (const e of r.enemies) if (e !== target) hit(e, p * 0.6);
    if (u.kind === 5) {
      target.venom++;
      if (r.turn % 3 === 0) v.weak = Math.max(1, v.weak);
    }
    hit(target, p * [1.2, 0.55, 0.3, 0.72, 0.95, 0.65, 0.56, 0.9][u.kind], u.kind === 7);
  }
  if (synergy(r, 3, 8)) aim.venom += r.primary === 8 && v.order === 1 ? 1 : Math.min(r.pet, 4);
}
function defendArmy(r: Run, lost: number, charge: boolean) {
  const v = r.v;
  if (!r.pet || !lost) return lost;
  const prevCount = r.pet;
  const front =
    r.primary === 8 && v.order === 1 ? v.army[0] : (v.army.find((u) => u.kind === 1) ?? v.army[0]);
  const shared = v.order === 1 ? 0.45 : front.kind === 1 ? 0.2 : 0;
  const blocked = Math.min(front.hp, Math.floor(lost * shared));
  front.hp -= blocked;
  for (const u of v.army) {
    if (r.primary === 8 && v.order === 1 && u !== front) continue;
    if (charge || u === front || r.turn % 3 === 0) u.hp -= Math.ceil(lost * (charge ? 0.46 : 0.28));
    if (u.hp <= 0) armyDeath(r, u);
  }
  v.army = v.army.filter((u) => u.hp > 0);
  r.pet = v.army.length;
  if (prevCount > r.pet && !v.split && activeMutations(r).includes(2)) {
    v.split = true;
    for (let i = 0; i < 2 && r.pet < capacity(r); i++) recruit(r, 0);
  }
  return lost - blocked;
}
function harvest(r: Run, aim: Foe, c: Crop, scale: number) {
  switch (c.kind) {
    case 0:
      heal(r, 2 * scale);
      break;
    case 1:
      r.guard += Math.round(3 * scale);
      hit(aim, 2 * scale, true);
      break;
    case 2:
      aim.venom += 2 * scale;
      break;
    case 3:
      mana(r, 2 * scale);
      break;
    case 4:
      hit(aim, (4 + r.power * 0.15) * scale * (mod(r, 23) ? 2 : 1));
      break;
  }
}
function brew(r: Run, e: Foe) {
  const v = r.v,
    n = 1 + r.power * 0.027;
  const aoe = (p: number) => r.enemies.forEach((a) => hit(a, p * n, true));
  if (r.primary === 3) {
    const k = v.mix.split("").sort().join("");
    if (potions[k] && !v.echo42.discovered.includes(k)) v.echo42.discovered.push(k);
    if (k === "00") {
      e.venom += mod(r, 9) ? 16 : 8;
      r.guard += 2;
    }
    if (k === "01") for (const x of r.enemies) x.venom += Math.min(30, Math.max(4, e.venom));
    if (k === "02") {
      hit(e, e.venom * 3, true);
      e.venom = build42(r) === 2 ? 4 : 0;
    }
    if (k === "11") v.weak = 2;
    if (k === "22") {
      e.shield = 0;
      hit(e, 9 * n, true);
    }
    if (k === "12") {
      heal(r, Math.min(18, e.venom));
      e.venom = 0;
    }
    r.guard += 4 + Math.min(4, Math.floor(r.power / 10)) + classGuard(r) - ((r.ascension ?? 0) >= 4 ? 4 : 0);
    if (mod(r, 11)) heal(r, 3);
  } else {
    switch (v.mix) {
      case "000":
        hit(e, (mod(r, 32) ? 12 : 7) * n, true);
        e.burn += 2;
        break;
      case "120":
        for (const a of r.enemies) {
          a.burn += 1;
          a.cold = Math.min(2, a.cold + 1);
          a.venom += 3;
        }
        break;
      case "222":
        aoe(6);
        e.stun = 1;
        break;
      case "334":
        heal(r, 4);
        for (const u of v.army) u.hp = Math.min(u.max, u.hp + 9);
        break;
      case "505":
        for (const a of r.enemies) {
          r.guard += Math.min(12, a.shield);
          a.shield = 0;
        }
        aoe(11);
        break;
      case "111":
        for (const a of r.enemies) a.cold = Math.min(3, a.cold + 2);
        r.guard += 8;
        break;
      case "333":
        aoe(9);
        r.charge = Math.min(100, r.charge + 15);
        break;
      case "444":
        heal(r, 10);
        r.guard += 6;
        r.poison = 0;
        break;
      case "555":
        hit(e, 14 * n, true);
        e.bleed = Math.max(e.bleed, 3);
        v.weak = Math.max(v.weak, 1);
        break;
      case "014":
        for (const a of r.enemies) {
          a.burn = Math.min(6, a.burn + 1);
          a.cold = Math.min(2, a.cold + 1);
        }
        v.weak = Math.max(v.weak, 1);
        break;
      case "025":
        for (const a of r.enemies) a.burn = Math.min(6, a.burn + 2);
        aoe(7);
        break;
      case "030":
        hit(e, 11 * n, true);
        heal(r, 6);
        e.burn = Math.min(6, e.burn + 2);
        break;
      case "114":
        e.stun = 1;
        r.guard += 6;
        break;
      case "135":
        e.cold = Math.min(2, e.cold + 2);
        r.dodge = Math.max(r.dodge, 1);
        hit(e, 9 * n, true);
        break;
      case "234":
        heal(r, 6);
        mana(r, 2);
        r.guard += 6;
        break;
      case "240":
        aoe(8);
        for (const a of r.enemies) a.burn = Math.min(6, a.burn + 1);
        break;
      case "305":
        r.charge = Math.min(100, r.charge + 20);
        hit(e, 12 * n, true);
        break;
      case "345":
        r.guard += 14;
        heal(r, 5);
        break;
      case "412":
        for (const a of r.enemies) a.cold = Math.min(2, a.cold + 1);
        aoe(6);
        heal(r, 4);
        break;
      case "515":
        e.venom += 5;
        e.cold = Math.min(2, e.cold + 2);
        e.shield = 0;
        break;
      default: {
        if (/^[0-5]{3}$/.test(v.mix)) compose42(r, e, n, v.mix);
      }
    }
    if (mod(r, 33)) r.guard += 5;
  }
  v.mix = "";
}
export const ignitionGuard = (r: Run, burn: number) =>
  Math.min(16, Math.floor((Math.min(burn, 4) * r.power) / 10)) +
  (r.primary === 0 && burn > 0 ? classGuard(r) : 0);
export const harvestGuard = (r: Run) => Math.min(10, 2 + Math.floor(r.power / 8));
export const furnaceGuard = (r: Run, vent: boolean) =>
  (vent ? 12 : 10) + Math.min(vent ? 26 : 18, Math.floor(r.power * (vent ? 0.4 : 0.27)));
function tactics(r: Run, s: number, e: Foe, t: number, burst: boolean, guard: boolean) {
  const v = r.v,
    p = r.primary,
    j = actions[p].indexOf(v.special),
    n = 1 + r.power * 0.025;
  const area = (d: number) => r.enemies.forEach((a) => hit(a, d, true));
  if (v.bonus) area(v.bonus);
  if (v.echo) hit(e, v.echo, true);
  v.bonus = v.echo = 0;
  if (dna(r, 1) && !guard) {
    hit(e, dna(r, 1), false, true);
    if (dna(r, 1) === 4) e.bleed = Math.max(2, e.bleed);
  }
  if (dna(r, 4) && !guard) for (const a of r.enemies) hit(a, dna(r, 4), dna(r, 4) === 4, true);

  if (v.crystal && r.turn >= v.release) {
    if (guard) r.guard += v.crystal;
    else hit(e, v.crystal, true);
    log(r, (guard ? "เกราะผลึก +" : "ผลึกสวนกลับ ") + v.crystal);
    v.crystal = 0;
  }
  if (v.special === "เก็บก่อนสุก") {
    for (const c of v.garden)
      if (c.age === 2) {
        harvest(r, e, c, 1.5);
        r.guard += 4;
      }
    v.garden = v.garden.filter((c) => c.age !== 2);
  }
  if (v.special === "ย้อนเงา") {
    const reverse = v.copies.splice(0).reverse();
    for (const [i, id] of reverse.entries()) {
      hit(e, skill(r, id, e).damage * (id % 4 === 3 ? 0.55 : 0.33));
      if (i === 0) effect(r, e, path(id), false);
      log(r, "เงาย้อน · " + skill(r, id, e).label);
    }
  }
  switch (p) {
    case 0:
      if (j === 0) {
        if (v.heat >= 75) {
          v.steam = true;
          log(r, "ม่านไอน้ำ · ลดชาร์จครั้งถัดไป 60%");
        }
        v.heat = 0;
        mana(r, 5);
        r.guard += furnaceGuard(r, true);
      }
      if (j === 1) {
        r.guard += furnaceGuard(r, false);
        area(v.heat * 0.28 * n * (mod(r, 1) ? 1.5 : 1));
        v.heat = 0;
      }
      if (t === 0) v.heat = Math.min(100, v.heat + (burst ? 40 : 25));
      else if (t >= 0 && supports(r).includes(t)) {
        r.guard += 9;
        if (v.heat >= 20) heal(r, 6);
        v.heat = Math.max(0, v.heat - 20);
      }
      if (v.echo42.inferno && j === 0) {
        v.echo42.inferno = 0;
        if (build42(r) === 2) heal(r, 6);
      }
      break;
    case 1:
      if (j === 0) {
        area(v.ice * 8 * n * (mod(r, 4) ? 1.5 : 1));
        v.ice = 0;
      }
      if (j === 1) {
        for (const x of r.enemies) if (x === e || mod(r, 5)) x.stun = 1;
        v.ice -= 2;
      }
      r.guard += v.ice * (mod(r, 3) ? 4 : 2);
      if (t === 1) v.ice = Math.min(5, v.ice + (burst ? 2 : 1));
      break;
    case 2:
      if (j === 2) {
        hit(e, v.ap * 3 * n * (mod(r, 8) ? 1.5 : 1), true);
        v.ap = 0;
        v.rush = false;
      }
      if (j === 1) {
        v.reserve = Math.min(2, v.ap);
        v.rush = false;
      }
      if (v.rush && s >= 0 && v.chain.length) {
        const last = v.chain.at(-1)!;
        if (last >= 0 && (last + s) % 2) {
          const other = r.enemies.find((a) => a !== e && a.hp > 0);
          hit(other ?? e, (other ? 11 : 5) * n, true);
          mana(r, 1);
          log(r, "สลับขั้ว · ชิ่งและคืน 1 MP");
        } else if (last >= 0) {
          hit(e, 13 * n, true);
          log(r, "ขั้วซ้ำ · รวมประจุทะลุเกราะ");
        }
      }
      if (v.rush && mod(r, 7)) for (const x of r.enemies) if (x !== e) hit(x, 7 * n);
      break;
    case 3:
    case 10:
      if (j === 0) {
        const code = v.mix;
        brew(r, e);
        if (p === 10) {
          if (owns(r, 4) && v.lastSpell) {
            v.mix = v.lastSpell;
            brew(r, e);
          }
          if (build42(r) === 2 && v.lastSpell && code !== v.lastSpell) mana(r, 2);
          v.lastSpell = code;
          v.sealed = "";
        }
      }
      break;
    case 4:
      if (j === 0) {
        heal(r, v.blood);
        r.guard += Math.floor(v.blood / 2);
      }
      if (j === 1) r.guard += v.blood * (mod(r, 13) ? 2 : 1);
      if (j === 2) {
        hit(e, v.blood * n, true);
        if (e.bleed) r.guard += Math.floor(v.blood / 3);
      }
      if (j >= 0) v.blood = 0;
      if (t === 4) v.blood = Math.min(40, v.blood + (burst ? 10 : 6) + (mod(r, 12) ? 3 : 0));
      else if (t >= 0 && supports(r).includes(t)) v.blood = Math.min(40, v.blood + 9);
      break;
    case 5:
      if (j >= 0 && j <= 2) {
        const move = intent(r, e);
        if (j === (move.type === 0 ? 0 : move.type === 1 ? 1 : 2)) {
          r.guard += (move.amount > 0 ? 1 + Math.ceil(move.amount * 0.23) : 6) + (mod(r, 15) ? 5 : 0);
          if (owns(r, 4)) hit(e, move.amount * 0.4, true);
          v.parries++;
          if (v.parries === 3) {
            v.parries = 0;
            v.evade = true;
            for (const u of v.army) u.hp = Math.min(u.max, u.hp + 8);
            log(r, "รับสามจังหวะ · หลบให้ทั้งทีม 1 ครั้ง");
          }
          log(r, "รับถูกจังหวะ!");
        } else v.parries = 0;
      } else {
        if (v.parries >= 2 && j === 3) {
          e.shield = 0;
          log(r, "สวนทำลายโล่");
        }
        v.parries = 0;
      }
      if (j === 3) {
        hit(e, r.damage * (mod(r, 16) ? 1.05 : 0.7), true);
        r.damage = 0;
      }
      if (j === 4) {
        r.guard += r.damage;
        r.damage = 0;
      }
      break;
    case 6:
      if (j === 0) {
        v.rage = Math.max(0, v.rage - 40);
        hit(e, (11 + Math.min(9, (r.max - r.hp) * 0.06)) * n, true);
      }
      if (j === 1) {
        v.rage = Math.max(0, v.rage - 55);
        r.guard += 10 + Math.ceil(r.power * 0.12);
        heal(r, 5);
      }
      if (j === 2) {
        if (v.challenge && !r.enemies.some((x) => x.duel)) v.challenge = false;
        v.rage = 0;
        v.fury = 3;
        r.guard += 10;
      }
      v.frenzy = v.fury > 0;
      if (v.fury) {
        if (!guard) {
          hit(e, 14 * n);
          if (mod(r, 20)) heal(r, 4);
        }
        v.fury--;
      } else
        v.rage = Math.max(
          0,
          Math.min(
            100,
            v.rage + (guard ? -25 : 23 + (mod(r, 18) ? 10 : 0) + (synergy(r, 6, 8) && r.pet > 0 ? 8 : 0)),
          ),
        );
      break;
    case 7:
      if (t === 7) r.guard += 4 + Math.min(6, Math.floor(r.power * 0.09));
      if (j === 1) {
        if (v.garden.some((c) => c.age >= 3)) r.guard += harvestGuard(r);
        const ripe = v.garden.find((c) => c.age >= 3);
        if (ripe && v.savedSeed < 0) v.savedSeed = ripe.kind;
        for (const c of v.garden)
          if (c.age >= 3) {
            harvest(r, e, c, 3);
            if (mod(r, 22)) r.gold += 5;
          }
        v.garden = v.garden.filter((c) => c.age < 3);
      }
      for (const c of v.garden) {
        c.age = Math.min(3, c.age + (j === 0 ? 2 : 1));
        if (c.age >= 2) harvest(r, e, c, c.age >= 3 ? 1 : 0.5);
      }
      if (owns(r, 4) && v.garden.filter((c) => c.age >= 3).length >= 2 && v.garden.length < 5)
        v.garden.push({ kind: (v.seed + 1) % 5, age: 1 });
      if (t === 7 && v.garden.length < 5) v.garden.push({ kind: v.seed, age: mod(r, 21) ? 1 : 0 });
      break;
    case 8:
      if (j === 0 && r.pet) {
        const u = v.army[r.pet - 1];
        area(12 * n * u.level);
        u.hp = 0;
        if (secondary(r) === 11) v.echo42.relicDNA = [1, 2, 5, 10, 0, 7, 6, 9][u.kind];
        armyDeath(r, u);
        if (!u.hp) v.army.pop();
        r.pet = v.army.length;
      }
      break;
    case 9:
      if (j === 0) {
        for (const id of v.copies) {
          hit(e, skill(r, id, e).damage * 0.4);
          if (id >= 0 && path(id) !== 9 && id === v.copies.at(-1) && v.copies.length === 3)
            effect(r, e, path(id), false);
        }
        r.guard += 12 + Math.min(7, Math.floor(r.power / 6));
        v.copies = mod(r, 29) ? v.copies.slice(-1) : [];
      }
      if (j === 1) {
        v.hidden = true;
        r.dodge = 2;
        v.evade = true;
        if (mod(r, 30)) mana(r, 3);
      }
      if (j === 2) {
        hit(e, (mod(r, 28) ? 32 : 21) * n, true);
        r.guard += 6;
        v.hidden = false;
      }
      if (s >= 0) {
        v.copies.push(s);
        v.copies = v.copies.slice(-3);
      }
      break;
    case 11:
      if (j === 0) {
        e.mark = Math.max(e.mark, 3);
        hit(e, (4 + v.body.length * 1.5) * n, true, true);
        r.guard += classGuard(r);
        if (activeMutations(r).length > 0) r.guard += 3;
      }
      if (burst && r.guard > 0 && activeMutations(r).includes(4)) {
        for (const a of r.enemies) a.burn = Math.min(6, a.burn + 1);
      }
      break;
  }
  if (p === 5 && v.fury > 0) {
    if (!guard) hit(e, 14 * n);
    v.fury--;
  }
  if (t === 8)
    for (let k = 0; k < (burst ? 2 : 1) * (p === 8 && v.kind === 6 ? 2 : 1); k++)
      recruit(r, p === 8 ? v.kind : 0);
  if (p === 8 && owns(r, 4) && !v.general) {
    const trio = v.army.filter((u) => u.level === 1).slice(0, 3);
    if (trio.length === 3) {
      v.general = true;
      const leader = trio[0];
      leader.level = 3;
      leader.hp = trio.reduce((sum, u) => sum + u.hp, 0);
      leader.max = trio.reduce((sum, u) => sum + u.max, 0);
      v.army = v.army.filter((u) => u !== trio[1] && u !== trio[2]);
      r.pet = v.army.length;
      log(r, "รวมพล · แม่ทัพ Lv.3");
    }
  }
}

// V14: 18 signature pairs and 48 modular combinations
export type FusionInfo = {
  star: boolean;
  index: number;
  title: string;
  action: string;
  desc: string;
  cooldown: number;
  pair: [number, number];
};

export const duoFusions: [string, string][] = [
  ["ระเบิดโทสะ", "+20 ร้อน/โทสะ · ติดไฟ 2 ทุกตัว · ตีหมู่"],
  ["มนต์อัคคี", "ติดไฟ 2 ทุกตัว · ฟื้น 4 MP · ระเบิดไฟทะลุเกราะ"],
  ["กำแพงเหมันต์", "รับเกราะหนา · ศัตรูทุกตัวติดเย็น +1 · +1 ผลึก"],
  ["คมมีดน้ำแข็ง", "ติดเย็น +2 · หลบหลีก 1 ตา · เกราะ +6 · ตีทะลุแรง"],
  ["อัดประจุดารา", "ฟื้น 4 MP · ไม้ตาย +20% · สายฟ้าชิ่งหมู่"],
  ["เขี้ยวกัดกร่อน", "ติดพิษ +4 · รอยล่า 3 ตา · ฟื้น 6 HP"],
  ["กรงเล็บเงาเลือด", "ติดเลือดไหล 3 ตา · หลบหลีก 1 ตา · ดูดเลือด 10 HP"],
  ["กระชากโลหิต", "เลือดไหล + รอยล่า · รีดดาเมจเปิดช่องกลืนกิน + ฟื้น 8 HP"],
  ["ทุ่มปราการ", "สละเกราะทั้งหมด (≥10) ทุ่มทะลุแรงมาก + ฟื้น 12 HP + คอมโบ +2 และคลั่ง 3 ตา!"],
  ["พรพนาสหาย", "เรียกบริวาร + ทัพโจมตีหมู่ · ฟื้นทีม +10 HP · ราก 3 ตา"],
  ["จุดพิษระเบิด", "ล้างไฟและพิษครึ่งหนึ่งบนศัตรูเพื่อจุดระเบิดเคมีหมู่ทะลุเกราะ!"],
  ["ช็อตผลึก", "ติดเย็น +1 ทุกตัว · ชิ่งสายฟ้าแรงตามความเย็น · เกราะ +8"],
  ["เดือดพล่าน", "+30 โทสะ · +10 เลือดสำรอง · เกราะ +8 · ฟื้นแรงตาม HP ที่เสีย · ตีทะลุ"],
  ["ปราการหนาม", "รับเกราะ · รากฟื้น 3 ตา · สะท้อนหนามหมู่"],
  ["ฝูงมรณะ", "เรียกบริวาร + เกราะ +7 · ติดพิษและตีทะลุหมู่ตามบริวาร · ฟื้นทัพ"],
  ["ตีตราเงา", "ติดรอยล่า + หลบหลีก · ลอบสังหารและกลืนกินอัตโนมัติเมื่อถึงขีด!"],
  ["บานสะพรั่ง", "เร่งพืชโต +2 · ราก 3 ตา · ฟื้น 5 MP · เวทหนามหมู่!"],
  ["สายฟ้าขบวนทัพ", "เรียก 1 ตัวถ้าทัพว่าง · ช็อตหมู่แรงตามทัพเดิม แล้วพักทัพ 1 ตา"],
  ["เพลิงโลหิต", "ติดไฟ +2 · เลือดไหล 3 ตา · ฟื้น 10 HP + ตีทะลุ"],
  ["สวนน้ำค้างแข็ง", "ติดเย็น +1 ทุกตัว · รากฟื้น 3 ตา · เกราะ +10 · เร่งพืชโต +1"],
  ["พริบตาอัสนี", "หลบหลีก 1 ตา · ชิ่งสายฟ้าหมู่ · +1 AP หรือ +1 คอมโบ"],
  ["โล่กรดกัดกร่อน", "เกราะ +14 · พิษหมู่ +4 · ล้างเกราะเป้าครึ่งหนึ่ง"],
  ["ปลุกทัพเดือด", "โทสะ +25 · เรียกบริวาร 1 ตัว · ฟื้นทัพ +10 HP · ตีหมู่ตามทัพ"],
  ["สูบแก่นมนตรา", "รอยล่า 3 ตา · ฟื้น 4 MP · ชาร์จไม้ตาย +15% · ตีทะลุไม่ถึงตาย"],
];

type HybridContext = {
  r: Run;
  e: Foe;
  n: number;
  area: (d: number, leave?: boolean) => void;
  chill: (a: Foe, amt: number) => void;
};
export const hybridModules: { tag: string; desc: string; apply: (ctx: HybridContext) => void }[] = [
  {
    tag: "ไฟ",
    desc: "เผาทุกตัว 1 ตาและตีเดี่ยว",
    apply: ({ r, e, n }) => {
      for (const a of r.enemies) a.burn = Math.min(6, a.burn + 1);
      hit(e, 6 * n, true);
    },
  },
  {
    tag: "ผลึก",
    desc: "เย็นจัด +1 และเกราะ +4",
    apply: ({ r, e, chill }) => {
      chill(e, 1);
      r.guard += 4;
    },
  },
  {
    tag: "สายฟ้า",
    desc: "ชิ่งหมู่และฟื้น 2 MP",
    apply: ({ r, area, n }) => {
      area(6 * n);
      mana(r, 2);
    },
  },
  {
    tag: "พิษ",
    desc: "พิษหมู่ตามพลัง",
    apply: ({ r, n }) => {
      for (const a of r.enemies) a.venom += Math.round(2 * n);
    },
  },
  {
    tag: "โลหิต",
    desc: "เลือดออก 2 ตา ฟื้น 5 HP",
    apply: ({ r, e }) => {
      e.bleed = Math.max(2, e.bleed);
      heal(r, 5);
    },
  },
  {
    tag: "โล่",
    desc: "เกราะเพิ่มตามพลัง",
    apply: ({ r }) => {
      r.guard += Math.ceil(7 + r.power * 0.15);
    },
  },
  {
    tag: "โทสะ",
    desc: "ตีแรงตาม HP ที่เสีย",
    apply: ({ r, e, n }) => {
      hit(e, (7 + Math.min(10, (r.max - r.hp) * 0.06)) * n, true);
    },
  },
  {
    tag: "ราก",
    desc: "ฟื้น 5 HP และราก 2 ตา",
    apply: ({ r }) => {
      heal(r, 5);
      r.roots = Math.max(r.roots, 2);
    },
  },
  {
    tag: "ฝูง",
    desc: "เรียก 1 ตัว ถ้าเต็มได้เกราะ 6",
    apply: ({ r }) => {
      if (r.pet >= capacity(r)) r.guard += 6;
      else recruit(r, r.primary === 8 ? r.v.kind : 0);
    },
  },
  {
    tag: "เงา",
    desc: "เพิ่มโอกาสหลบ 1 ตาและตีเดี่ยว",
    apply: ({ r, e, n }) => {
      r.dodge = Math.max(1, r.dodge);
      hit(e, 5 * n, true);
    },
  },
  {
    tag: "รูน",
    desc: "ฟื้น 3 MP และชาร์จ 10%",
    apply: ({ r }) => {
      mana(r, 3);
      r.charge = Math.min(100, r.charge + 10);
    },
  },
  {
    tag: "ล่า",
    desc: "รอยล่า 2 ตาและตีไม่ถึงตาย",
    apply: ({ e, n }) => {
      e.mark = Math.max(e.mark, 2);
      hit(e, 6 * n, true, true);
    },
  },
];
export function hybridPair(a: number, b: number): [string, string] {
  const x = hybridModules[a],
    y = hybridModules[b];
  return [x.tag + " × " + y.tag, x.desc + " · " + y.desc];
}
export function assaultBonus(r: Run) {
  return Math.round(Math.min(75, r.floor) * (0.15 + 0.12 * (r.ascension || 0)));
}
export function fusionInfo(r: Run): FusionInfo | null {
  const sec = secondary(r);
  if (sec < 0) return null;
  const idx = synergies.findIndex(
    ([a, b]) => (a === r.primary && b === sec) || (a === sec && b === r.primary),
  );
  if (idx >= 0) {
    let desc = duoFusions[idx][1];
    if ([0, 1, 10].includes(idx))
      desc += " · ตีหมู่ +" + assaultBonus(r) + " เกราะ +" + Math.ceil(assaultBonus(r) * 0.45);
    if (idx === 8)
      desc += " · ดาเมจเสริม " + assaultBonus(r) * 2 + " ฟื้นอีก " + Math.ceil(assaultBonus(r) * 0.45);
    if ([4, 11, 17].includes(idx)) desc += r.primary === 2 ? " · +1 AP" : " · +1 คอมโบ";
    return {
      star: true,
      index: idx,
      title: synergies[idx][2],
      action: duoFusions[idx][0],
      desc,
      cooldown: 4,
      pair: [r.primary, sec],
    };
  }
  return {
    star: false,
    index: sec,
    title: titles[r.primary] + " + " + titles[sec],
    action: hybridPair(r.primary, sec)[0],
    desc: hybridPair(r.primary, sec)[1],
    cooldown: 4,
    pair: [r.primary, sec],
  };
}

export function fusionReason(r: Run): string {
  const info = fusionInfo(r);
  if (!info || r.screen !== "battle" || !r.enemies[r.target]) return "ไม่พร้อม";
  if (r.v.fusionCd > 0) return "รอ " + r.v.fusionCd + " ตา";
  if (info.star) {
    if (info.index === 8 && r.guard < 10) return "ต้องมีเกราะ ≥ 10";
    if (info.index === 10 && !r.enemies.some((a) => a.burn > 0 || a.venom > 0)) return "ต้องติดไฟ/พิษก่อน";
  }
  return "";
}

export function canCastFusion(r: Run) {
  return fusionReason(r) === "";
}

// Adventure bosses grow an outer layer after zone one. The preview and hit use
// the same integer amount. Never pass shield overflow through to HP.
export function fusionCrack42(r: Run, e = r.enemies[r.target]) {
  if (!e || !boss(e.id) || !e.shield) return 0;
  return Math.min(e.shield, Math.round(e.max * adventurePressure(r) * 0.21));
}

export function castFusion(r: Run) {
  const info = fusionInfo(r);
  const e = r.enemies[r.target];
  if (!info || !e || !canCastFusion(r)) return;
  const v = r.v;
  const n = 1 + r.power * 0.025;
  const area = (d: number, leave = false) => r.enemies.forEach((a) => hit(a, d, true, leave));
  const chill = (a: Foe, amt: number) => {
    a.cold += amt;
    if (a.cold >= 3) {
      a.cold = 0;
      a.stun = 1;
      if (r.primary === 1) {
        mana(r, 2);
        r.guard += 2;
      }
      if (synergy(r, 1, 5)) r.guard += 5;
      if (r.primary === 1 && owns(r, 4) && !(boss(e.id) && r.v.immune)) r.guard += 12;
    }
  };
  const recipients = r.enemies.map((foe) => ({ foe, life: foe.hp + foe.shield }));
  for (const { foe } of recipients) if (foe.exposed) boostedHits.add(foe);
  const resolveFusion = () => {
    for (const { foe, life } of recipients) {
      boostedHits.delete(foe);
      if (foe.hp + foe.shield < life || foe === e) {
        if (foe.hp + foe.shield < life) delete foe.exposed;
        stagger(r, foe, 20);
      }
    }
  };
  const crack = fusionCrack42(r, e);
  if (crack) {
    e.shield -= crack;
    log(r, "Fusion · ทลายเกราะบอส " + crack);
  }
  v.fusionCd = info.cooldown;
  const boost = assaultBonus(r);
  if (info.star && [0, 1, 10].includes(info.index)) {
    r.guard += Math.ceil(boost * 0.45);
    area(boost);
  }
  if (info.star) {
    switch (info.index) {
      case 0: // โทสะเพลิง
        v.heat = Math.min(100, v.heat + 20);
        v.rage = Math.min(100, v.rage + 20);
        for (const a of r.enemies) a.burn = Math.min(6, a.burn + 2);
        area((9 + (v.heat + v.rage) * 0.06) * n);
        break;
      case 1: // เปลวมนตรา
        for (const a of r.enemies) {
          a.burn = Math.min(6, a.burn + 2);
          hit(a, a.burn * 2.5 * n, true);
        }
        mana(r, 4);
        break;
      case 2: // ปราการน้ำแข็ง
        r.guard += Math.ceil(14 + r.power * 0.35);
        v.ice = Math.min(5, v.ice + 1);
        for (const a of r.enemies) chill(a, 1);
        break;
      case 3: // เงาเหมันต์
        chill(e, 2);
        r.dodge = Math.max(r.dodge, 1);
        r.guard += 6;
        hit(e, 15 * n, true);
        break;
      case 4: // ประจุเวท
        mana(r, 4);
        r.charge = Math.min(100, r.charge + 20);
        if (r.primary === 2) v.ap = Math.min(6, v.ap + 1);
        else r.combo = Math.min(4, r.combo + 1);
        area(9 * n);
        break;
      case 5: // เขี้ยวพิษ
        e.venom += Math.round(4 * n);
        e.mark = 3;
        heal(r, 6);
        break;
      case 6: // เงาโลหิต
        e.bleed = Math.max(e.bleed, 3);
        r.dodge = Math.max(r.dodge, 1);
        heal(r, 10);
        hit(e, 12 * n, true);
        break;
      case 7: // งานเลี้ยงโลหิต
        e.bleed = Math.max(e.bleed, 3);
        e.mark = 3;
        hit(e, (13 + e.bleed * 2) * n, true, true);
        heal(r, 8);
        break;
      case 8: {
        // หมัดเหล็ก — สละเกราะทั้งหมด (≥10) เพื่อเข้าสู่ร่างคลั่ง 3 ตา + ดาเมจทะลุแรงมาก + ฟื้นฟู
        const spend = r.guard;
        r.guard = 0;
        v.fury = Math.max(v.fury, 3);
        v.frenzy = true;
        r.combo = Math.min(4, r.combo + 2);
        heal(r, 12 + Math.ceil(boost * 0.45));
        hit(e, Math.max(24 * n, spend * 2.15) + boost * 2, true);
        break;
      }
      case 9: // สวนภูต
        recruit(r, r.primary === 8 ? v.kind : 0);
        area((11 + Math.min(8, r.pet) * 2) * n);
        heal(r, 10);
        for (const u of v.army) u.hp = Math.min(u.max, u.hp + 10);
        r.roots = Math.max(r.roots, 3);
        r.guard += 6;
        break;
      case 10: // พิษเพลิง — เผาไฟทั้งหมด + พิษครึ่งหนึ่งบนศัตรูเพื่อจุดระเบิดเคมีหมู่
        for (const a of r.enemies) {
          const blast = (a.burn * 6.5 + a.venom * 2.4) * n;
          a.burn = 0;
          a.venom = Math.floor(a.venom / 2);
          hit(a, blast, true);
        }
        break;
      case 11: // สายฟ้าเยือกแข็ง
        if (r.primary === 2) v.ap = Math.min(6, v.ap + 1);
        else r.combo = Math.min(4, r.combo + 1);
        r.guard += 8;
        for (const a of r.enemies) {
          chill(a, 1);
          hit(a, (12 + (a.cold + a.stun * 3) * 4) * n, true);
        }
        break;
      case 12: // เลือดเดือด
        v.rage = Math.min(100, v.rage + 30);
        v.blood = Math.min(40, v.blood + 10);
        r.guard += 8;
        heal(r, 12 + Math.round((r.max - r.hp) * 0.2));
        hit(e, 15 * n, true);
        break;
      case 13: // เกราะหนาม
        r.guard += Math.ceil(9 + r.power * 0.2);
        r.roots = Math.max(r.roots, 3);
        area(12 * n);
        break;
      case 14: // บริวารพิษ
        recruit(r, r.primary === 8 ? v.kind : 0);
        r.guard += 7;
        for (const a of r.enemies) a.venom += Math.round((3 + Math.min(6, r.pet) * 0.75) * n);
        area((9 + Math.min(6, r.pet) * 2.5) * n);
        for (const u of v.army) u.hp = Math.min(u.max, u.hp + 12);
        break;
      case 15: // นักล่าในเงา — ลอบสังหารและกลืนกินอัตโนมัติเมื่อเข้าขีด!
        e.mark = 3;
        r.dodge = Math.max(r.dodge, 1);
        r.charge = Math.min(100, r.charge + 15);
        heal(r, 6);
        hit(e, 15 * n, true, true);
        if (canEat(r, e)) {
          resolveFusion();
          eat(r);
          return;
        }
        break;
      case 16: // มานาผลิบาน
        for (const c of v.garden) c.age = Math.min(3, c.age + 2);
        r.roots = Math.max(r.roots, 3);
        mana(r, 5);
        heal(r, 8);
        area((16 + v.garden.length * 3) * n);
        break;
      case 17: // ฝูงอัสนี — บริวารทุกตัวยิงสายฟ้าพร้อมกัน แต่พักการโจมตีท้ายตานี้
        if (r.primary === 2) v.ap = Math.min(6, v.ap + 1);
        else r.combo = Math.min(4, r.combo + 1);
        if (!r.pet) {
          recruit(r, r.primary === 8 ? v.kind : 0);
          area(10 * n);
        } else area((10 + Math.min(8, r.pet) * 4.5) * n);
        v.armyRest = 1;
        break;
      case 18: // โลหิตอัคคี
        e.burn = Math.min(6, e.burn + 2);
        e.bleed = Math.max(e.bleed, 3);
        heal(r, 10);
        hit(e, 13 * n, true);
        break;
      case 19: // เหมันต์พฤกษา
        for (const a of r.enemies) chill(a, 1);
        for (const c of v.garden) c.age = Math.min(3, c.age + 1);
        r.roots = Math.max(r.roots, 3);
        r.guard += 10;
        break;
      case 20: // เงาอสนีบาต
        r.dodge = Math.max(r.dodge, 1);
        if (r.primary === 2) v.ap = Math.min(6, v.ap + 1);
        else r.combo = Math.min(4, r.combo + 1);
        area(11 * n);
        break;
      case 21: // ปราการกรด
        r.guard += Math.ceil(14 + r.power * 0.25);
        for (const a of r.enemies) a.venom += Math.round(4 * n);
        e.shield = Math.floor(e.shield / 2);
        break;
      case 22: // จอมทัพคลั่ง
        v.rage = Math.min(100, v.rage + 25);
        recruit(r, r.primary === 8 ? v.kind : 0);
        for (const u of v.army) u.hp = Math.min(u.max, u.hp + 10);
        area((10 + Math.min(8, r.pet) * 2.5) * n);
        break;
      case 23: // กลืนกินดารา
        e.mark = Math.max(e.mark, 3);
        mana(r, 4);
        r.charge = Math.min(100, r.charge + 15);
        hit(e, 12 * n, true, true);
        break;
    }
  } else {
    const ctx = { r, e, n: n * 0.9, area, chill };
    for (const t of info.pair) hybridModules[t].apply(ctx);
  }
  resolveFusion();
  log(r, (info.star ? "★ ผสาน " : "ผสาน ") + info.action + " · " + info.desc);
  sweep(r);
  if (!r.enemies.length) won(r, true);
  else updateBossPhase(r, r.turn);
}

// V13 Skill Upgrade (+), 6 Zone-Specific Narrative Events, Ascension Lv.0–5 & Run Grading
export const isUpgraded = (r: Run, s: number) => !!(r.v.upgraded && r.v.upgraded.includes(s));

export const canUpgradeSkill = (r: Run, s: number) => r.skills.includes(s) && !isUpgraded(r, s);

export function upgradeSkill(r: Run, s: number) {
  if (!canUpgradeSkill(r, s)) return false;
  r.v.upgraded ??= [];
  r.v.upgraded.push(s);
  return true;
}

export function campUpgrade(r: Run, s: number) {
  if (r.screen !== "event" || r.room !== "camp" || !canUpgradeSkill(r, s)) return;
  upgradeSkill(r, s);
  advance(r);
}

function upgradeFirst(r: Run) {
  const target = r.skills.find((s) => !isUpgraded(r, s));
  if (target !== undefined) upgradeSkill(r, target);
  else r.power += 3;
}

export type ZoneEvent = {
  title: string;
  story: string;
  choice: string;
  reward: string;
  goldCost?: number;
  hpCost?: number;
  maxCost?: number;
};

export const zoneEvents: ZoneEvent[] = [
  {
    title: "น้ำพุพฤกษาโบราณ",
    story: "ละอองน้ำค้างสีมรกตไหลรินจากรากไม้ยักษ์ พลังชีวิตไหลเวียนทั่วผืนป่า",
    choice: "ดื่มน้ำค้างบรรพกาล (40 ทอง)",
    reward: "ฟื้น 35% HP + ตีบวกสกิล 1 ท่า (+)",
    goldCost: 40,
  },
  {
    title: "ช่างแกะสลักผลึกเหมันต์",
    story: "ภูตน้ำแข็งเสนอที่จะหล่อผลึกหุ้มสกิลของคุณให้คมและเบามือขึ้น แลกกับไออุ่นในตัว",
    choice: "สลักผลึกนิรันดร์ (เสีย 18 HP)",
    reward: "ตีบวกสกิล 1 ท่า (+) + โจมตี +2",
    hpCost: 18,
  },
  {
    title: "เตาหลอมไททัน",
    story: "เปลวไฟสีทองกลางปากปล่องภูเขาไฟสามารถหลอมสมบัติโบราณชั้นสูงให้ปรากฏได้",
    choice: "หลอมสมบัติมหากาพย์ (เสีย 22 HP)",
    reward: "รับสมบัติระดับหายาก/มหากาพย์ทันที",
    hpCost: 22,
  },
  {
    title: "คาราวานพ่อค้าสุริยัน",
    story: "พ่อค้าพเนจรกลางทะเลทรายเปิดหีบผงสุริยะที่เพิ่มพลังทำลายให้เมือกของคุณ",
    choice: "ซื้อผงสุริยะ (50 ทอง)",
    reward: "โจมตีถาวร +4 + พลังไม้ตายเต็ม 100%",
    goldCost: 50,
  },
  {
    title: "วิญญาณนักปราชญ์ต้องสาป",
    story: "เงาของมหาจอมเวทยื่นข้อเสนอต้องห้าม แลกเสี้ยวพลังชีวิตกับขุมพลังหายาก",
    choice: "รับพันธสัญญาเงา (HP สูงสุด -10)",
    reward: "รับสมบัติมหากาพย์ + ตีบวกสกิล 1 ท่า (+)",
    maxCost: 10,
  },
  {
    title: "แท่นศิลามังกรบรรพกาล",
    story: "อักขระมังกรทองส่องแสงรับการมาถึงของคุณในวิหารชั้นในสุด",
    choice: "รับพรมังกรโบราณ (60 ทอง)",
    reward: "ตีบวกสกิล 1 ท่า (+) + ฟื้น HP/MP เต็ม!",
    goldCost: 60,
  },
];

function applyZoneEvent(r: Run) {
  const z = zone(r);
  const ze = story(r);
  if (ze.goldCost) r.gold -= ze.goldCost;
  if (ze.hpCost) r.hp = Math.max(1, r.hp - ze.hpCost);
  if (ze.maxCost) {
    r.max = Math.max(50, r.max - ze.maxCost);
    r.hp = Math.min(r.hp, r.max);
  }
  if ("deal" in ze) {
    grantOrgan(r, ze.organ);
    if (ze.deal === 0) heal(r, 20);
    if (ze.deal === 1) r.power += 3;
    if (ze.deal === 2) r.gold += 55;
    if (ze.deal === 3) {
      r.mp -= 6;
      r.charge = Math.min(100, r.charge + 40);
    }
    if (ze.deal === 4) {
      r.charge -= 30;
      r.cap += 3;
    }
    return;
  }
  switch (z) {
    case 0:
      heal(r, r.max * 0.35);
      upgradeFirst(r);
      break;
    case 1:
      upgradeFirst(r);
      r.power += 2;
      break;
    case 2: {
      const picks = loot(r, 1, 2);
      if (picks.length) item(r, picks[0]);
      else r.power += 4;
      break;
    }
    case 3:
      r.power += 4;
      r.charge = 100;
      break;
    case 4: {
      const picks = loot(r, 1, 3);
      if (picks.length) item(r, picks[0]);
      upgradeFirst(r);
      break;
    }
    case 5:
      upgradeFirst(r);
      r.hp = r.max;
      r.mp = r.cap;
      break;
  }
}

export const ascensions = [
  ["ปกติ (Lv.0)", "กติกามาตรฐาน · คะแนน ×1.0", 1],
  ["ท้าทาย Lv.1", "ศัตรู HP +12% · คะแนน ×1.2", 1.2],
  ["ท้าทาย Lv.2", "ศัตรูตีแรงขึ้น +10% · คะแนน ×1.4", 1.4],
  ["ท้าทาย Lv.3", "ร้านค้าแพงขึ้น 20% · คะแนน ×1.6", 1.6],
  ["ท้าทาย Lv.4", "บอสเริ่มศึกพร้อมเกราะหนา · คะแนน ×1.85", 1.85],
  ["ท้าทาย Lv.5", "ชั้นยอดบ่อยขึ้น + เริ่มศึกติดพิษ · คะแนน ×2.2", 2.2],
] as const;

export const ascScoreMult = (lv: number) => ascensions[Math.max(0, Math.min(5, lv))]?.[2] ?? 1;

export function runGrade(r: Run): { grade: string; color: string; label: string } {
  const clear = r.screen === "clear";
  const asc = r.ascension || 0;
  if (clear && (asc >= 2 || r.mode === 5 || r.eaten >= 12))
    return { grade: "S+", color: "#ffe26a", label: "ตำนานผู้กลืนกิน" };
  if (clear) return { grade: "S", color: "#ffcf59", label: "ผู้พิชิตสมบูรณ์แบบ" };
  if (r.floor >= 40 || r.score >= 3000) return { grade: "A", color: "#d7a3ff", label: "นักล่าชั้นยอด" };
  if (r.floor >= 15 || r.score >= 1200) return { grade: "B", color: "#7ce0ff", label: "นักผจญภัยผู้กล้า" };
  return { grade: "C", color: "#9ee6b8", label: "ก้าวแรกของเมือก" };
}

// A world seed fixes each traveller before the player commits to a lane.
const encounters: [string, string, string, number, number][] = [
  [
    "สวนของคนเลี้ยงผึ้ง",
    "ฝูงผึ้งแก้วเฝ้ารังเหนือธารน้ำหวาน เจ้าของสวนยื่นขวดเปล่าให้คุณ",
    "ปีนเก็บน้ำผึ้ง",
    0,
    12,
  ],
  ["นักวิจัยสไลม์", "หลอดทดลองเต้นเหมือนหัวใจ นักวิจัยต้องการเยื่อหุ้มส่วนหนึ่งของคุณ", "ยอมให้ทดลอง", 1, 11],
  ["รังใต้สะพาน", "แม่แมงมุมยกขาหน้าเผยให้เห็นถุงไข่ใบสุดท้ายเหนือเหว", "ช่วยย้ายรัง", 2, 6],
  ["หมอยาไร้เงา", "ยาสีเขียวกัดทะลุจุกไม้ หมอยายืนยันว่ารากนี้จะงอกใหม่ในตัวคุณ", "ดื่มยารากไม้", 3, 15],
  ["กระจกพันปี", "เงาของคุณขยับก่อนตัวจริงหนึ่งจังหวะ มีบางสิ่งติดอยู่หลังบานกระจก", "ทุบกระจก", 2, 16],
  ["ไข่ในธารน้ำแข็ง", "เสียงเคาะเบา ๆ ดังมาจากผลึกที่กำลังละลาย", "ฟักไข่", 0, 13],
  ["นักเดินทางหลงฤดู", "ชายแก่พกฤดูร้อนในขวดแก้ว เขาต้องการเวลาอีกเล็กน้อย", "แบ่งอายุขัย", 1, 17],
  ["ระฆังหิมะ", "ภูตปีกบางถูกขังในระฆัง ทุกเสียงสั่นเรียกหิมะถล่ม", "ช่วยภูต", 4, 10],
  ["เตาหลอมยักษ์", "ช่างตีเหล็กต้องการผู้ถือทั่งขณะเขาตีซี่โครงชิ้นสุดท้าย", "รับทั่ง", 2, 7],
  ["หัวใจใต้ปล่อง", "นักบวชเสนอแลกชีพจรของคุณกับเสียงเต้นจากใต้ลาวา", "สลับหัวใจ", 1, 5],
  ["วิญญาณถ่านไฟ", "ถ่านก้อนเล็กขอให้พาไปยังเตาที่ร้อนที่สุดบนภูเขา", "อุ้มถ่าน", 3, 14],
  ["ปีกกลางควัน", "ลูกมังกรเกาะอยู่บนยอดหอที่กำลังถล่ม", "ซื้อเชือกช่วยมังกร", 0, 0],
  ["ตลาดนาทีสุดท้าย", "พ่อค้าเททรายย้อนขึ้นฟ้า หยุดเวลาให้คุณเลือกของเพียงชิ้นเดียว", "ซื้อเวลา", 0, 17],
  ["บ่อน้ำต้องห้าม", "เงาสะท้อนก้นบ่อกะพริบตาแม้คุณหลับตาอยู่", "ดำลงไป", 4, 3],
  ["ราชินีแมงป่อง", "ผู้คุมประตูชูเหล็กใน ขอให้พิสูจน์ว่าทนพิษทะเลทรายได้", "รับพิษ", 2, 6],
  ["โครงกระดูกกลางพายุ", "ทรายเปิดทางให้เห็นแผ่นหลังของยักษ์ที่ยังหายใจ", "ขุดเกราะ", 3, 2],
  ["งานเลี้ยงเที่ยงคืน", "เจ้าภาพยื่นถ้วยสีทับทิม ผู้ดื่มทุกคนล้วนมีเขี้ยว", "จิบเลือด", 1, 8],
  ["คณะละครเงา", "หน้ากากของนักแสดงคนสุดท้ายว่างเปล่า รอให้คุณสวมมัน", "ขึ้นแสดง", 4, 16],
  ["ป่าหิ่งห้อยดับแสง", "แสงดวงสุดท้ายติดอยู่ในโคมของพรานขายวิญญาณ", "ไถ่แสง", 0, 12],
  ["ฝูงหมาป่าไร้จันทร์", "จ่าฝูงท้าประลองด้วยเสียงหอนที่ทำให้ดินสั่น", "ตอบคำท้า", 2, 1],
  ["นักบวชเก้าศีรษะ", "เก้าปากถามปริศนาเดียวกัน แต่ละปากต้องการคำตอบต่างกัน", "แบ่งความคิด", 3, 9],
  ["แท่นบ่มสายพันธุ์", "ตัวอ่อนในโหลใสเริ่มเลียนแบบรูปร่างของคุณ", "แบ่งเซลล์", 1, 11],
  ["คลังใต้บาดาล", "ยามเฝ้าวิหารขอค่าผ่านทางเพื่อเปิดผนึกสัตว์ทะเล", "เปิดผนึก", 0, 4],
  ["ปีกสุดท้าย", "ผู้พิทักษ์บาดเจ็บขวางทางไปยังบัลลังก์มังกร", "รักษาผู้พิทักษ์", 4, 0],
];
const bargains = ["จ่าย 45 ทอง", "เสีย HP สูงสุด 8", "เสีย 18 HP", "เสีย 6 MP", "ใช้เกจไม้ตาย 30%"];
export const storyIndex = (r: Run) => Math.floor(roll(r.worldSeed + 137 * r.floor) * 5);
export function story(r: Run) {
  const z = zone(r);
  const i = storyIndex(r);
  if (!i) return { ...zoneEvents[z], organ: -1 };
  const [title, story, choice, deal, organ] = encounters[z * 4 + i - 1];
  return {
    title,
    story,
    choice,
    reward:
      bargains[deal] +
      " · รับ DNA " +
      organs[organ] +
      " และ " +
      ["ฟื้น 20 HP", "เพิ่ม ATK 3", "รับ 55 ทอง", "เติมเกจไม้ตาย 40%", "เพิ่ม MP สูงสุด 3"][deal],
    goldCost: deal === 0 ? 45 : 0,
    maxCost: deal === 1 ? 8 : 0,
    hpCost: deal === 2 ? 18 : 0,
    deal,
    organ,
  };
}
const talents15 = [
  ["ก่อไฟให้ขบวน", "เติมเกจไม้ตาย 50%"],
  ["ถนอมเสบียง", "เพิ่ม HP สูงสุด 10 และฟื้น 20 HP"],
  ["ชาร์จเครื่องจักร", "เติม MP และรับ 30 ทอง"],
  ["กลั่นยา", "ฟื้น 35% HP"],
  ["ขายเลือด", "เสีย 8 HP แลก 100 ทอง"],
  ["คุ้มกันขบวน", "รับ 70 ทอง"],
  ["ทุบหินเปิดทาง", "เพิ่ม ATK 2"],
  ["ปลูกราก", "รับ DNA รากชุ่มน้ำ"],
  ["ส่งบริวารสำรวจ", "รับ DNA ถุงฟักไข่"],
  ["ล้วงกระเป๋า", "รับ 45 ทองและเกจไม้ตาย 20%"],
  ["ถอดรหัสเวท", "เพิ่ม MP สูงสุด 3 และเติม MP"],
  ["ตรวจตัวอย่าง", "รับ DNA สุ่มที่ยังไม่มี หากครบแล้วสุ่มเพิ่มระดับ"],
];
function pathEncounter(r: Run) {
  switch (r.primary) {
    case 0:
      r.charge = Math.min(100, r.charge + 50);
      break;
    case 1:
      r.max += 10;
      heal(r, 20);
      break;
    case 2:
      r.mp = r.cap;
      r.gold += 30;
      break;
    case 3:
      heal(r, 0.35 * r.max);
      break;
    case 4:
      r.hp -= 8;
      r.gold += 100;
      break;
    case 5:
      r.gold += 70;
      break;
    case 6:
      r.power += 2;
      break;
    case 7:
      grantOrgan(r, 15);
      break;
    case 8:
      grantOrgan(r, 11);
      break;
    case 9:
      r.gold += 45;
      r.charge = Math.min(100, r.charge + 20);
      break;
    case 10:
      r.cap += 3;
      r.mp = r.cap;
      break;
    case 11: {
      const pool = all(organs.length).filter((k) => !r.v.dna[k]);
      grantOrgan(r, pool.length ? pool[int(r, pool.length)] : int(r, organs.length));
      break;
    }
  }
}

// V16 • Mastery allocations last for the entire run.
export const legends = [
  "สุริยันอมตะ",
  "ราชินีธารน้ำแข็ง",
  "เทพอัสนี",
  "จักรพรรดิพิษ",
  "จันทราโลหิต",
  "ปราการสวรรค์",
  "ราชันพิโรธ",
  "มารดาพงไพร",
  "เจ้าฝูงดารา",
  "เงาสิ้นแสง",
  "จอมเวทจักรวาล",
  "ผู้กลืนดวงดาว",
];
export const signatures = [
  ["เพลิงลูกโซ่", "ไฟครบ 6 ชั้น ระเบิดหมู่ 14 แล้วเหลือ 2 ชั้น"],
  ["ป้อมน้ำแข็ง", "สกิลแช่แข็งสำเร็จได้เกราะ 12"],
  ["สายฟ้าไร้พัก", "คอมโบเต็มแล้วใช้สกิลสายฟ้า ได้อีกแอ็กชันหนึ่งครั้งต่อศึก"],
  ["โรคระบาด", "ศัตรูตายส่งพิษสูงสุด 12 ชั้นให้ตัวที่เหลือ"],
  ["เลือดเหล็ก", "เลือดที่ฟื้นเกินเป็นเกราะ สูงสุด 10 ต่อครั้ง"],
  ["สะท้อนกลับ", "รับถูกจังหวะสะท้อน 40% ของดาเมจที่ศัตรูตั้งใจตี"],
  ["ไม่ยอมตาย", "รอดตายด้วย HP 15% และคลั่ง 2 ตา หนึ่งครั้งต่อรอบ"],
  ["ผสมเกสร", "มีต้นโตเต็มที่ 2 ต้น จะงอกต้นพันธุ์ถัดไปเมื่อมีช่อง"],
  ["แม่ทัพ", "บริวาร Lv.1 สามตัวรวมเป็นแม่ทัพ Lv.3 หนึ่งครั้งต่อศึก"],
  ["เงาคู่", "สกิลขณะซ่อนตัวหรือมีหลบ โจมตีซ้ำ 35%"],
  ["ร่ายคู่", "ร่ายสูตรใหม่พร้อมสูตรก่อนหน้าในศึกเดียวกัน"],
  ["ยีนคู่", "เปิดกลายพันธุ์พร้อมกันได้ 2 คู่"],
];
export const masteryLevels = [5, 7, 10, 15, 20];
export const earned = (rank: number) => masteryLevels.filter((v) => rank >= v).length;
const masteryAtkFlavor: [string, string][] = [
  ["เร่งเตาหลอม", "ใช้สกิลเพลิงเพิ่มเกจไม้ตาย 5% และความร้อน +5"],
  ["เร่งจังหวะเหมันต์", "ใช้สกิลน้ำแข็งเพิ่มเกจไม้ตาย 5%"],
  ["ประจุต่อเนื่อง", "ใช้สกิลสายฟ้าเพิ่มเกจไม้ตาย 5% และเกราะ +2"],
  ["เร่งพิษร้าย", "ใช้สกิลพิษเพิ่มเกจไม้ตาย 5%"],
  ["สูบชีพจร", "ใช้สกิลดูดเลือดเพิ่มเกจไม้ตาย 5% และเลือดสำรอง +2"],
  ["จังหวะเหล็ก", "ใช้สกิลเกราะเพิ่มเกจไม้ตาย 5%"],
  ["โหมโทสะ", "ใช้สกิลคลั่งเพิ่มเกจไม้ตาย 5% และโทสะ +6"],
  ["เร่งชีพจรป่า", "ใช้สกิลพฤกษาเพิ่มเกจไม้ตาย 5%"],
  ["ปลุกขวัญทัพ", "ใช้สกิลอัญเชิญเพิ่มเกจไม้ตาย 5%"],
  ["เร่งเงา", "ใช้สกิลเงาเพิ่มเกจไม้ตาย 5%"],
  ["กระแสมนตรา", "ใช้สกิลเวทมนตร์เพิ่มเกจไม้ตาย 5% และฟื้น 1 MP"],
  ["เร่งล่าเหยื่อ", "ใช้สกิลกลืนกินเพิ่มเกจไม้ตาย 5%"],
];
const masteryDefFlavor: [string, string][] = [
  ["ตั้งหลักเปลวไฟ", "ใช้เกราะเจลฟื้น 5 HP"],
  ["เกราะผลึก", "ใช้เกราะเจลฟื้น 5 HP และได้ผลึกเหมันต์ +1"],
  ["ตั้งหลักสายฟ้า", "ใช้เกราะเจลฟื้น 5 HP"],
  ["ตั้งหลักกรด", "ใช้เกราะเจลฟื้น 5 HP"],
  ["ตั้งหลักโลหิต", "ใช้เกราะเจลฟื้น 5 HP"],
  ["กำแพงเสริม", "ใช้เกราะเจลฟื้น 5 HP และเกราะเพิ่ม +5"],
  ["ตั้งหลักคลั่ง", "ใช้เกราะเจลฟื้น 5 HP"],
  ["รากคุ้มภัย", "ใช้เกราะเจลฟื้น 5 HP และได้รากฟื้นฟู 2 ตา"],
  ["ตั้งหลักกองทัพ", "ใช้เกราะเจลฟื้น 5 HP"],
  ["ม่านลวงตา", "ใช้เกราะเจลฟื้น 5 HP และได้หลบหลีก 1 ตา"],
  ["ตั้งหลักมานา", "ใช้เกราะเจลฟื้น 5 HP"],
  ["ตั้งหลักนักล่า", "ใช้เกราะเจลฟื้น 5 HP และติดรอยล่าเป้า 2 ตา"],
];
export const masteryNodes = (p: number) => [
  ["เปิดศึก", "สกิลโจมตีตาแรกแรงขึ้น 18%"],
  ["ปราการ", "เริ่มศึกมีเกราะ 9"],
  masteryAtkFlavor[p] ?? ["เร่งจังหวะ", "ใช้สกิลสายหลักเพิ่มเกจไม้ตาย 5%"],
  masteryDefFlavor[p] ?? ["ตั้งหลัก", "ใช้เกราะเจลฟื้น 5 HP"],
  signatures[p],
  ["ดาวตก", "ไม้ตายแรงขึ้น 25%"],
  ["รุ่งอรุณ", "ไม้ตายเติม MP และเกราะ 18"],
];
const owns = (r: Run, i: number) => r.v.mastery[r.primary]?.includes(i) ?? false;
export const masteryLeft = (r: Run) => earned(r.rank[r.primary]) - (r.v.mastery[r.primary]?.length ?? 0);
export function masteryReason(r: Run, i: number) {
  if (!Number.isInteger(i) || i < 0 || i > 6) return "ไม่มีสกิล";
  if (owns(r, i)) return "เรียนแล้ว";
  if (r.screen !== "map") return "ปรับบนแผนที่";
  const lv = [5, 5, 7, 7, 10, 15, 15][i];
  if (r.rank[r.primary] < lv) return "ต้องการ Lv." + lv;
  if (i === 2 || i === 3) {
    if (!owns(r, i - 2)) return "เรียน " + masteryNodes(r.primary)[i - 2][0] + " ก่อน";
  }
  if (i === 4 && !owns(r, 2) && !owns(r, 3)) return "ผ่านแขนงบุกหรือรับขั้น 2";
  if (i >= 5 && !owns(r, 4)) return "ต้องมี " + signatures[r.primary][0];
  if (i >= 5 && owns(r, 11 - i)) return "เลือกไม้ตายได้ 1 แบบ";
  return masteryLeft(r) > 0 ? "" : "แต้มไม่พอ";
}
export function master(r: Run, i: number) {
  if (masteryReason(r, i)) return false;
  (r.v.mastery[r.primary] ??= []).push(i);
  return true;
}
export function activeMutations(r: Run) {
  if (r.primary !== 11 || r.rank[11] < 5) return [];
  return mutations
    .map((m, i) => (m.pair.every((k) => r.v.body.includes(k)) ? i : -1))
    .filter((i) => i >= 0)
    .slice(0, owns(r, 4) ? 2 : 1);
}
export const rankBonus = (v: number) => 0.055 * Math.min(8, v) + 0.027 * Math.sqrt(Math.max(0, v - 8));
export function organText(i: number, l: number) {
  const x = Math.max(1, Math.min(4, l));
  const tips = [
    "หลบ " + [0, 4, 7, 10, 12][x] + "%",
    "กัดซ้ำ " + x + " เมื่อโจมตี",
    "ลดดาเมจ " + x * 1.5 + "%",
    "อ่านตาถัดไป · เริ่มศึกเกจ +" + (x - 1) * 5 + "%",
    "ตีทุกตัวเพิ่ม " + x,
    "HP ≤30% ระเบิดหมู่ " + (9 + 3 * x) + " ครั้งเดียว",
    "ผู้โจมตีติดพิษ " + x,
    "เกราะคงเหลือทุก 4 เพิ่มโจมตี 1 สูงสุด " + 6 * x,
    "คริติคอลฟื้น " + 3 * x + " HP",
    "ทุก 3 สกิลโจมตี ซ้ำ " + (25 + 5 * x) + "%",
    "หลบแล้วลดคูลดาวน์ " + x,
    "กลืนแล้วฟัก 1 ตัว" + (x >= 2 ? " HP +30%" : "") + (x >= 3 ? " · 35% ฟักคู่" : ""),
    "เปิดศึกเกจ +" + 6 * x + "%",
    "เกราะเจลเพิ่มเย็น " + x,
    "ท่าปิดเพิ่มไฟ " + (x + 1),
    "ชนะฟื้น " + 3 * x + " HP",
    "หลบ 1 ครั้งในตาแรก · เกราะ +" + (x - 1) * 4,
    "ตา 3 ฟื้น " + 2 * x + " MP",
    "กระแทกเมือกฟื้น " + 2 * x + " HP",
    "ท่าปิดและไม้ตายเจาะเพิ่ม " + 3 * x,
    "ตั้งรับได้เกราะเพิ่ม " + 2 * x,
    "ลดแรงชาร์จ " + 4 * x + "%",
    "กันดาเมจได้แล้วสวน " + 2 * x,
    "ตีเป้าติดไฟเพิ่ม " + 2 * x,
    "จบตา 2 ลดคูลดาวน์ " + x,
    "ตีหมู่เพิ่มตัวละ " + 2 * x,
    "ตีเป้าติดพิษเจาะเพิ่ม " + 2 * x,
    "หลบแล้วได้เกราะ " + 4 * x,
    "ทุก 3 ตาฟื้น " + 3 * x + " HP",
    "ใช้ไม้ตายได้เกราะ " + 5 * x,
  ];
  const cap = [
    "หลบแล้วสวน 10",
    "กัดแล้วเลือดไหล",
    "เปิดศึกเกราะ 12",
    "ติดรอยล่าทุกตัว",
    "เจาะเกราะ",
    "ทำให้ติดไฟ",
    "พิษกระจาย",
    "ตั้งรับสะท้อน 15%",
    "ได้เกราะ 5",
    "คืน 3 MP",
    "หลบแล้วฟื้น 6",
    "บริวารฟื้นครั้งแรกต่อศึก",
    "เติม 3 MP",
    "แช่แข็ง",
    "ระเบิด 8",
    "เพิ่ม 6 ทอง",
    "หลบได้อีกในตา 2",
    "ตา 3 รีเซ็ตคูลดาวน์",
    "คืนอีก 2 MP",
    "เลือดไหล 2 ตา",
    "คืน 1 MP",
    "รับชาร์จคืน 2 MP",
    "เปิดศึกไฟ +2",
    "โบนัสเจาะเกราะ",
    "เปิดศึกเย็น +1",
    "โบนัสเจาะเกราะ",
    "เพิ่มไฟ 1 ชั้น",
    "คืน 3 MP",
    "ล้างพิษด้วย",
    "ฟื้น 12 HP",
  ];
  return tips[i] + (x === 4 ? " · ★ " + cap[i] : "");
}
export type Service =
  | "heal"
  | "supply"
  | "reroll"
  | "dna"
  | "dust"
  | "rare"
  | "skill"
  | "blessing"
  | "forge"
  | "life";
export const costs = {
  heal: 30,
  supply: 35,
  reroll: 40,
  dna: 60,
  dust: 0,
  rare: 120,
  skill: 80,
  blessing: 100,
  forge: 180,
  life: 250,
};
export const stockDNA = (r: Run) => 5 + Math.floor(roll(r.worldSeed + r.floor * 313) * (organs.length - 5));
export const premium = (k: Service) => ["skill", "life", "dna"].includes(k);
export function outOfStock(r: Run, k: Service) {
  const window = Math.floor((r.floor - 1) / span(r));
  if (k === "heal") return r.v.healZone === window;
  return premium(k) && (window === 0 || r.v.supplyWindow === window);
}
export function service(r: Run, k: Service, i = -1, j = -1) {
  if (outOfStock(r, k)) return false;
  if (!["map", "shop"].includes(r.screen) || !Object.hasOwn(costs, k) || r.gold < costs[k]) return false;
  const v = r.v;
  switch (k) {
    case "heal":
      if (r.hp >= r.max) return false;
      r.hp = Math.min(r.max, r.hp + 40);
      break;
    case "supply":
      if (r.mp >= r.cap) return false;
      r.mp = r.cap;
      break;
    case "rare":
      if (v.serviceFloor === r.floor || v.dna[stockDNA(r)] >= 4) return false;
      v.serviceFloor = r.floor;
      grantOrgan(r, stockDNA(r));
      break;
    case "dna":
    case "dust":
      if (!v.dna[i] || v.dna[i] >= 4 || (k === "dust" && v.dust < 2)) return false;
      if (k === "dust") v.dust -= 2;
      v.dna[i]++;
      break;
    case "skill":
      if (!upgradeSkill(r, i)) return false;
      break;
    case "blessing":
      if (
        !v.mods.includes(i) ||
        v.mods.includes(j) ||
        !schools(r.primary).includes(i) ||
        !schools(r.primary).includes(j)
      )
        return false;
      v.mods[v.mods.indexOf(i)] = j;
      break;
    case "life":
      if (v.insured || v.insuranceUsed) return false;
      v.insured = true;
      break;
    case "reroll":
    case "forge": {
      if (k === "forge" && (!has(r, i) || i >= 24)) return false;
      const pool = all(relics.length).filter(
        (id) => !has(r, id) && (k === "forge" ? id >= 24 : id !== v.offer),
      );
      if (!pool.length) return false;
      const id = pool[int(r, pool.length)];
      if (k === "reroll") v.offer = id;
      else {
        r.relics.splice(r.relics.indexOf(i), 1);
        item(r, id);
        log(r, "หลอมได้ " + relics[id][0]);
      }
      break;
    }
  }
  if (k === "heal") r.v.healZone = Math.floor((r.floor - 1) / span(r));
  if (premium(k)) r.v.supplyWindow = Math.floor((r.floor - 1) / span(r));
  r.gold -= costs[k];
  return true;
}
function lootPreview(r: Run) {
  const pool = all(relics.length).filter((i) => !has(r, i));
  return pool[Math.floor(roll(r.worldSeed + r.floor * 197) * pool.length)] ?? -1;
}
export function buyOffer(r: Run) {
  const id = r.v.offer;
  if (r.screen !== "map" || id < 0 || has(r, id) || r.gold < price(r, id) + 20) return false;
  r.gold -= price(r, id) + 20;
  item(r, id);
  r.v.offer = -1;
  return true;
}

// V26 · contextual actions share the pre-action budget with the original console.
export const fieldGuide = [
  "ระบายที่ 75° ขึ้นไปเพื่อกางม่านไอน้ำ ลดดาเมจชาร์จครั้งถัดไป 60% หรือจุดระเบิดเพื่อโจมตี",
  "ใช้ 2 ผลึกกักชาร์จ บอสกักได้เฟสละครั้ง ตาถัดไปใช้ท่าป้องกันเพื่อรับเกราะเท่าพลังที่กัก หรือโจมตีเพื่อสะท้อนทะลุเกราะ",
  "ระหว่างเร่งจังหวะ สลับขั้ว + และ − เพื่อชิ่งพร้อมคืน 1 MP ใช้ขั้วเดิมเพื่อรวมประจุทะลุเกราะเป้าเดียว",
  "สละพิษครึ่งหนึ่งจากเป้าที่มีพิษอย่างน้อย 4 ชั้น เพื่อลดชาร์จถัดไปของเป้านั้น 50%",
  "ใช้เลือดสำรองจ่ายแทน HP ในสกิลถัดไป หักหนี้จากการฟื้นก่อน ถ้ายังขาดจะเสีย HP เมื่อครบ 2 ตาหรือจบศึก",
  "รับถูก 2 ครั้งติดแล้วสวนเพื่อทำลายโล่ หรือรับถูกครั้งที่ 3 เพื่อหลบหนึ่งครั้งและฟื้นเลือดบริวาร 8",
  "เมื่อโทสะเต็ม เลือกเป้าแล้วท้าดวลแทนการเข้าร่างปกติ ชนะใน 2 ตาได้คลั่งเพิ่ม 2 ตาครั้งเดียว พลาดจะเสียร่างและโทสะ",
  "เก็บเกี่ยวปกติเมื่ออายุ 3 เพื่อฝากเมล็ดแรกให้งอกอายุ 2 ในศึกหน้า หรือรีบเก็บต้นอายุ 2 ทั้งหมดครึ่งผล พร้อมเกราะ 4 ต่อต้น",
  "เลือกตัวหน้าแล้วสั่งคุ้มกัน ตัวหน้ารับแทน 45% แนวหลังงดโจมตีเพื่อหลบความเสียหาย และช่วยฟื้นตัวหน้าสูงสุด 5 HP เลือกบุกหรือรุมเป้าเพื่อให้ทุกตัวโจมตี",
  "ใช้เงาอย่างน้อย 2 ท่า ย้อนจากล่าสุดไปเก่าสุด ท่าแรกที่ย้อนจะติดผลธาตุ ท่าปิดทำดาเมจเพิ่ม ล้างบันทึกหลังใช้",
  "หลังร่ายคาถา ผนึกรูนสุดท้ายไว้เป็นตัวแรกของสูตรถัดไปในศึกนี้ จ่ายเพียง 1 MP เปลี่ยนรูนนำไม่ได้จนกว่าจะร่าย",
  "ปักหมุดอวัยวะในคลัง DNA เพื่อตามหาศัตรูที่ให้ยีนนี้ ดูคู่กลายพันธุ์ที่ยังขาดบนแผนที่",
];
export function fieldAction(r: Run) {
  const v = r.v,
    e = r.enemies[r.target];
  if (r.screen !== "battle" || !e || v.used) return "";
  switch (r.primary) {
    case 1:
      return v.ice >= 2 &&
        !v.crystal &&
        intent(r, e).type === 1 &&
        !(boss(e.id) && (v.immune || e.capturedPhase === e.phase))
        ? "กักชาร์จ"
        : "";
    case 3:
      return e.venom >= 4 && !e.smog ? "ควันพิษ" : "";
    case 4:
      return !v.debt && !v.loan && v.blood > 0 ? "ยืมเลือด" : "";
    case 6:
      return !v.duelDone && canPrepare(r, 2) ? "ท้าดวล" : "";
    case 7:
      return v.garden.some((x) => x.age === 2) ? "เก็บก่อนสุก" : "";
    case 9:
      return v.copies.length >= 2 ? "ย้อนเงา" : "";
    case 10:
      return v.lastSpell && !v.sealed && !v.mix ? "ผนึกรูน" : "";
    default:
      return "";
  }
}
export function useField(r: Run) {
  const name = fieldAction(r);
  if (!name) return;
  const v = r.v,
    e = r.enemies[r.target];
  if (r.primary === 6) {
    v.challenge = true;
    prepare(r, 2);
  } else if (r.primary === 10) {
    v.sealed = v.lastSpell.slice(-1);
    v.mix = v.sealed;
    v.lastSpell = "";
  } else {
    v.used = true;
    v.special = name;
    if (r.primary === 1) {
      v.ice -= 2;
      v.crystal = intent(r, e).amount;
      v.release = r.turn + 1;
      e.stun = 1;
      e.capturedPhase = e.phase;
    }
    if (r.primary === 3) {
      e.venom = Math.ceil(e.venom / 2);
      e.smog = 1;
    }
    if (r.primary === 4) v.loan = true;
  }
  log(r, name);
}
export function fieldStatus(r: Run) {
  const v = r.v;
  if (v.steam) return "ม่านไอน้ำ −60%";
  if (v.crystal) return "ผลึก " + v.crystal + (r.turn >= v.release ? " · ตีสวน / กัน" : " · รอ 1 ตา");
  if (v.debt) return "หนี้ " + v.debt + " · คืนตา " + v.due;
  if (v.loan) return "สำรองจ่ายแทน HP";
  if (v.parries) return "รับตรง " + v.parries + "/3";
  if (v.challenge) return "ดวลถึงตา " + v.deadline;
  if (v.sealed) return "ผนึก " + runes[+v.sealed] + " · 1 MP";
  if (r.primary === 8 && v.order === 1 && r.pet) return "หน้า · " + units[v.army[0].kind];
  return fieldAction(r);
}
export function foeLabel(e: Foe) {
  const name = e.role
    ? { root: "รากพฤกษา", vent: "ปล่องลาวา", regen: "หัวฟื้นฟู", toxin: "หัวพิษ" }[e.role]
    : names[e.id];
  return (e.duel ? "⚔ " : "") + name;
}
export function bossBreakTip(id: number) {
  const tips: Record<number, string> = {
    5: "ตัดรากพฤกษา +15",
    11: "โจมตีตอนลงจอดในเฟส 2–3 +8",
    17: "ทำลายปล่องลาวา +15",
    23: "ตั้งรับหรือใช้ท่าที่ถูกใยเล็ง +8",
    29: "ล่อให้ขโมยท่าตั้งรับ +8",
    35: "กำจัดหัวไฮดรา +15",
    60: "สลับสกิลโจมตีในเฟส 2–3 +8",
  };
  return tips[id] || "บอสลับต้องสะสมเบรก 120";
}
export function bossSignal(r: Run, e: Foe) {
  if (e.broken) return "เสียสมดุล · ข้ามตานี้";
  const move = intent(r, e);
  if (e.id === 60)
    return move.type === 1
      ? "ตั้งรับเพื่อลบเกราะคราสและเสริมเกราะ"
      : e.phase >= 2
        ? "สกิลซ้ำเสีย 3 MP และบอสได้เกราะ"
        : "ต่ำกว่า 50% · สลับสกิล";
  if (feint(r, e) && move.type === 1) return "ตีสวน −70% · ท่าหลอกเจาะเกราะ 44%";
  if (secretBoss(e.id))
    return e.phase < 2 ? "ต่ำกว่า 50% · " + shadowNames[speciesZone(e.id)] : patternFor(e.id)[1];
  if (e.id === 5 && r.enemies.some((x) => x.id === 3))
    return "ตัดราก · บอสจะฟื้น " + Math.min(e.max - e.hp, Math.ceil(e.max * 0.08)) + " HP";
  if (e.id === 11) {
    if (move.type === 1) return "บิน · กันหรือตีหมู่ ตาหน้าตีแรงขึ้น 40%";
    if (e.landing === r.turn) return "ลงจอด · ตีแรงขึ้น 40%";
  }
  if (e.id === 17 && e.phase >= 2)
    return r.enemies.some((x) => x.role === "vent") ? "ตีปล่องเพื่อลดชาร์จ 45%" : "ปิดปล่องแล้ว · ชาร์จ −45%";
  if (e.id === 29 && e.phase >= 2) {
    if ((r.turn - (e.phaseTurn ?? 1)) % 3 === 2 && r.v.copied) return move.label + " → คุณ " + move.amount;
    if ((r.turn - (e.phaseTurn ?? 1)) % 3 === 1) return "ตาหน้าขโมยท่านี้ · ล่อด้วยเกราะเจล";
  }
  if (e.id === 35) {
    if (r.enemies.some((x) => x.role === "regen")) return "กลืนหัวฟื้นฟู · ได้ราก 3 ตา";
    if (r.enemies.some((x) => x.role === "toxin")) return "กลืนหัวพิษ · พิษ +12 ใส่บอส";
  }
  return "";
}
export function huntPin(r: Run, ids: number[]) {
  if (r.primary !== 11 || r.v.pinned < 0) return "";
  const pin = r.v.pinned,
    pair = mutations.find((x) => x.pair.includes(pin))?.pair.find((k) => k !== pin);
  if (ids.some((id) => organFor(id, r) === pin)) return "เป้าล่า · " + organs[pin];
  if (pair !== undefined && !r.v.dna[pair] && ids.some((id) => organFor(id, r) === pair))
    return "คู่ที่ขาด · " + organs[pair];
  return "";
}

// V27 · Mode rules. Only the practice arena bypasses normal run progression.
export const quickBases = [5, 7, 0];
export function dailyKit(day: string) {
  return [
    { gold: 45, mp: 0, charge: 0, label: "ทุนเดินทาง +45 ทอง" },
    { gold: 0, mp: 4, charge: 0, label: "ขวดมนตรา +4 MP สูงสุด" },
    { gold: 0, mp: 0, charge: 50, label: "ดาวรุ่ง · ไม้ตายเริ่ม 50%" },
  ][Math.abs(Math.floor(Date.parse(day) / 86400000) || 0) % 3];
}
export type PracticeBuild = { level?: number; second?: number; organ?: number };
export function practice(
  starter: number,
  z: number,
  phase: number,
  hidden = false,
  build: PracticeBuild = {},
) {
  if (!zones[z] || !phases[phase - 1] || !titles[starter]) throw Error("Invalid training setup");
  const r = start(3, profile(), starter, 127000 + z);
  r.v.practice = phase;
  r.screen = "map";
  r.floor = z + 1;
  r.power = 3 * z;
  gain(r, starter, 3);
  const { level = 3, second = -1, organ = -1 } = build;
  if (!Number.isInteger(level) || level < 1 || level > 5) throw Error("Invalid training level");
  if (second !== starter && starters.includes(second)) {
    r.rank[second] = 2;
    r.skills = [...pathSkills(starter, 1), ...pathSkills(second, 1)];
  }
  if (Number.isInteger(organ) && organs[organ]) {
    r.v.body = [organ];
    r.v.dna[organ] = 2;
  }
  r.v.blessings = [];
  r.charge = 50;
  enter(r, hidden ? { kind: "boss", lane: 1, enemy: 39 + 4 * z } : routes(r)[0]);
  const boss = r.enemies[0];
  if (level !== 3) {
    for (const e of r.enemies) {
      e.hp = e.max = Math.max(1, Math.round(e.max * (1 + (level - 3) * 0.2)));
      e.atk = Math.max(1, Math.round(e.atk * (1 + (level - 3) * 0.15)));
    }
  }
  if (phase > 1) {
    boss.hp = Math.floor(boss.max * (phase === 2 ? 0.49 : 0.27));
    updateBossPhase(r, 1);
  }
  r.score = 0;
  return r;
}
export function feint(r: Run, e: Foe) {
  return r.mode === 5 && boss(e.id) && e.phase >= 2 && (r.turn - (e.phaseTurn ?? 1)) % 5 === 3;
}
export function pactCount(r: Run, i: number) {
  return r.v.pacts[i] || (!r.v.pacts.some(Boolean) && r.oath === i ? 1 : 0);
}
function pact(r: Run, i: number) {
  const n = pactCount(r, i);
  return n ? 2 - 1 / n : 0;
}
export function pledge(r: Run, i: number) {
  if (r.mode !== 1 || r.screen !== "oath" || !oaths[i]) return;
  if (!r.v.pacts.some(Boolean) && oaths[r.oath]) r.v.pacts[r.oath] = 1;
  r.v.pacts[i]++;
  r.oath = i;
  r.screen = "map";
}
export function pactLabel(r: Run, i: number) {
  const n = pactCount(r, i) + 1,
    m = 2 - 1 / n;
  const pct = (x: number) => +(x * m).toFixed(1) + "%";
  return [
    "พลังโจมตี +" + pct(44) + " · ศัตรูโจมตี +" + pct(18),
    "ไม้ตาย +" + Math.round(22 * m) + " ต่อตา · ศัตรู HP +" + pct(20),
    "เกณฑ์กลืน +" + pct(12) + " · กลืนฟื้น " + pct(25) + " · ชนะไม่ฟื้น HP",
  ][i];
}

function openMixture(r: Run, id: number) {
  const all = (fn: (e: Foe) => void) => r.enemies.forEach(fn);
  const chill = () => all((e) => (e.cold = Math.min(2, e.cold + 1)));
  const fire = (n: number) => all((e) => (e.burn = Math.min(6, e.burn + n)));
  const poison = (n: number) => all((e) => (e.venom += n));
  const mark = () => all((e) => (e.mark = 3));
  const roots = (n: number) => (r.roots = Math.max(n, r.roots));
  const charge = (n: number) => (r.charge = Math.min(100, r.charge + n));
  switch (id) {
    case 3:
      roots(3);
      r.guard += 12;
      break;
    case 4:
      recruit(r, 0);
      poison(5);
      break;
    case 5:
      roots(4);
      chill();
      break;
    case 6:
      r.guard += 22;
      chill();
      break;
    case 7:
      r.dodge = 1;
      r.guard += 10;
      break;
    case 8:
      r.dodge = 1;
      charge(30);
      break;
    case 9:
      fire(4);
      r.v.steam = true;
      break;
    case 10:
      fire(4);
      charge(35);
      break;
    case 11:
      fire(3);
      heal(r, 22);
      break;
    case 12:
      fire(3);
      mana(r, 6);
      break;
    case 13:
      poison(6);
      heal(r, 16);
      break;
    case 14:
      mark();
      r.guard += 16;
      break;
    case 15:
      r.dodge = 1;
      poison(4);
      break;
    case 16:
      r.guard += 18;
      charge(25);
      break;
    case 17:
      mark();
      heal(r, 25);
      break;
  }
}

// Each route has an opening and a return visit. Reading a forecast never rolls the run RNG.
export const journeys = [
  [
    "จดหมายในโพรงไม้",
    "กระรอกฝากจดหมายที่ยังอุ่นให้ส่งข้ามดงหนาม",
    "ไปรษณีย์บนยอดไทร",
    "รอยตราที่ปลายกิ่งชี้ไปยังทางลอดใต้รากกวาง",
  ],
  [
    "สะเก็ดอำพัน",
    "แก้วอำพันหายจากโคมยามป่า เหลือเพียงรอยเท้าเปื้อนยาง",
    "โคมหิ่งห้อย",
    "แสงอำพันเผยตลาดที่ซ่อนใต้รังผึ้ง",
  ],
  [
    "เสียงใต้ผืนน้ำแข็ง",
    "เสียงเคาะสามครั้งดังมาจากเรือส่งของที่ติดธารน้ำแข็ง",
    "ระฆังข้ามธาร",
    "เสียงระฆังทำให้เกล็ดมังกรแตกร้าวและเปิดทางเลียบผา",
  ],
  [
    "ผลึกเก็บเสียง",
    "ต้องหาเสียงคำรามมาใส่ขวดก่อนน้ำแข็งละลาย",
    "เงาสะท้อนสีคราม",
    "รอยร้าวบนกระจกน้ำแข็งเผยทางลับของคนขุดแร่",
  ],
  [
    "เตาหลอมดับไฟ",
    "ช่างตีเหล็กต้องการถ่านจากสนามรบเพื่อกู้เตาหลอม",
    "ค้อนทุบปล่อง",
    "ช่างตีเหล็กทำลายท่อส่งลาวาใต้ฐานไททัน",
  ],
  [
    "เรือล่องลาวา",
    "คนแจวเรือเสียสมอให้ฝูงอสูรที่เฝ้าท่าน้ำ",
    "ท่าเรือเถ้าถ่าน",
    "เรือพร้อมข้ามลำน้ำเพลิงไปยังตลาดใต้ภูเขา",
  ],
  [
    "เข็มทิศกินทราย",
    "เข็มทิศหมุนไม่หยุด ต้องใช้เศษโลหะจากศัตรูถ่วงเข็ม",
    "ทางแยกกลางพายุ",
    "เข็มชี้ลงใต้ผืนทรายที่แมงป่องใช้เก็บเสบียง",
  ],
  [
    "บ่อน้ำมายา",
    "กองคาราวานต้องการน้ำค้างจากเปลือกอสูร",
    "โอเอซิสคืนชีพ",
    "สายน้ำกวาดทรายออกจากบันไดไปยังเมืองเก่า",
  ],
  [
    "พัสดุไร้เงา",
    "ดวงวิญญาณจ่าหน้าถึงตัวเอง แต่เงาของผู้รับถูกขโมยไป",
    "บ้านหลังเที่ยงคืน",
    "เงาที่กลับมาเผยจุดอ่อนของราชันภูตผี",
  ],
  [
    "ตะเกียงวิญญาณ",
    "เปลวไฟสีม่วงต้องการไอหมอกจากสนามรบ",
    "แถวโคมไร้คนถือ",
    "โคมผีลอยข้ามหนองไปยังตลาดกลางคืน",
  ],
  [
    "ตราผนึกมังกร",
    "มีคนทิ้งตราที่ขาดครึ่งไว้หน้าประตูวิหาร",
    "ห้องบัลลังก์ว่าง",
    "ตราครบคู่เปิดช่องส่งเสบียงลับของวิหาร",
  ],
  [
    "กระจกพยากรณ์",
    "กระจกเห็นเพียงหมอก ต้องตามหาเกล็ดจากผู้พิทักษ์",
    "คำทำนายสุดท้าย",
    "ในภาพสะท้อนมีประตูบานที่เจ็ดอยู่ใต้ปีกไฮดรา",
  ],
] as const;
export const travellers = ["มะลิ · คนส่งจดหมาย", "คราม · นักสะสม"];
const episodeFloor = (r: Run, f: number) => r.mode === 0 && [5, 8].includes(f % 10);
export function episode(r: Run, floor = r.floor) {
  if (!episodeFloor(r, floor)) return null;
  const z = Math.floor((floor - 1) / 10) % 6;
  const npc = Number(roll(r.worldSeed + z * 317 + 53) >= 0.5),
    arc = z * 2 + npc,
    late = floor % 10 === 8;
  const row = journeys[arc],
    visits = r.v.friends[npc];
  const ready = r.v.contract === z && r.v.delivered;
  return {
    id: arc * 2 + Number(late),
    title: row[late ? 2 : 0],
    story: late && !ready ? "คาราวานยังขาดของจากสนามรบ แต่สามารถจ้างคนนำทางได้" : row[late ? 3 : 1],
    npc,
    late,
    ready,
    visits,
    price: Math.max(40, 100 - visits * 15),
  };
}
type Episode = NonNullable<ReturnType<typeof episode>>;
function missionChoices(r: Run, ep: Episode): [string, string, boolean?][] {
  return [
    !ep.late
      ? ["รับงาน · ตามหาของ", "ชนะ 1 ศึกในสองชั้นถัดไป แล้วกลับมาชั้น " + (r.floor + 3)]
      : [
          ep.ready ? "ส่งของ" : "จ้างคนนำทาง · " + ep.price + " ทอง",
          "เปิดตลาดลับชั้น " + (r.floor + 1) + " · ลดพลังโจมตีบอส 15%",
          !ep.ready && r.gold < ep.price,
        ],
    ["พักกับคาราวาน", "ฟื้น 25 HP · รับ 40 ทอง"],
    [
      ep.npc ? "แลกแผนผัง" : "รับจดหมายด่วน",
      ep.npc ? "จ่าย 25 ทอง · รับผง DNA 2 หน่วย" : "รับทอง " + (55 + 10 * ep.visits),
      !!ep.npc && r.gold < 25,
    ],
  ];
}
function resolveMission(r: Run, n: number) {
  const ep = episode(r)!;
  if (!n) {
    if (!ep.late) {
      r.v.contract = zone(r);
      r.v.delivered = false;
    } else {
      if (!ep.ready) r.gold -= ep.price;
      r.v.friends[ep.npc]++;
      r.v.helped = zone(r);
    }
  } else if (n === 1) {
    heal(r, 25);
    r.gold += 40;
  } else if (ep.npc) {
    r.gold -= 25;
    r.v.dust += 2;
  } else r.gold += 55 + ep.visits * 10;
}
export function routeNote(r: Run) {
  if (r.v.keyFloor >= r.floor)
    return "บอสลับชั้น " + r.v.keyFloor + " · " + names[39 + 4 * zone(r)] + " · โบนัส 75 ทอง";
  if (r.v.wager) return "เดิมพัน " + r.v.wager + " ทอง · ชนะศึกถัดไปใน " + limitTurns(r.v.wager) + " ตา";
  if (r.mode !== 0) return "";
  if (r.v.helped === zone(r)) return (r.floor % 10 === 9 ? "ตลาดลับเปิด · " : "") + "บอสโจมตีเบาลง 15%";
  if (r.v.contract !== zone(r) || r.floor % 10 === 0 || r.floor % 10 === 9) return "";
  const goal = zone(r) * 10 + 8;
  return r.v.delivered
    ? "ได้ของแล้ว · ส่งที่คาราวานชั้น " + goal
    : r.floor === goal
      ? "ส่งของไม่ทัน · จ้างคนนำทางได้"
      : "ชนะ 1 ศึกก่อนถึงคาราวานชั้น " + goal;
}

export const edgePrice = 80,
  labPrice = 45,
  marketPrice = 125;
const canTrade = (r: Run) => r.screen === "map" || r.screen === "shop";
export function forgeEdge(r: Run, s: number, branch: number) {
  if (!canTrade(r) || !r.skills.includes(s) || r.gold < edgePrice || r.v.edges[s] || ![1, 2].includes(branch))
    return false;
  r.gold -= edgePrice;
  r.v.edges[s] = branch;
  return true;
}
export function edgeText(s: number, branch: number) {
  return branch === 1
    ? "เดี่ยว +" + (s % 4 === 1 ? 38 : 12) + "% · เจาะเกราะ เลือดไหล 2 ตา"
    : s % 4 === 1
      ? "หมู่ +18%"
      : "ตีทุกตัวที่ 82%";
}
export function labPairs(r: Run) {
  return mutations.flatMap(({ pair: [a, b], name }) =>
    [
      [a, b],
      [b, a],
    ]
      .filter(([src, to]) => r.v.dna[src] >= 2 && !r.v.dna[to])
      .map(([src, to]) => ({ src, to, name })),
  );
}
export function splice(r: Run, src: number, to: number) {
  if (!canTrade(r) || r.gold < labPrice || !labPairs(r).some((x) => x.src === src && x.to === to))
    return false;
  r.gold -= labPrice;
  r.v.dna[src]--;
  grantOrgan(r, to);
  return true;
}
export const stakes = [30, 60];
export const limitTurns = (amount: number) => (amount === 30 ? 5 : 3);
export function wager(r: Run, amount: number) {
  if (!canTrade(r) || !stakes.includes(amount) || r.gold < amount || r.v.wager) return false;
  r.gold -= amount;
  r.v.wager = amount;
  return true;
}
export function hiddenStock(r: Run) {
  if (r.screen !== "event" || r.room !== "secret" || r.v.marketFloor === r.floor) return [];
  return rarePool(r)
    .filter((i) => i < 40)
    .map((id) => ({ id, order: roll(r.worldSeed + r.floor * 107 + id * 113) }))
    .sort((a, b) => a.order - b.order)
    .slice(0, 3)
    .map((x) => x.id);
}
export function market(r: Run, id: number) {
  if (!hiddenStock(r).includes(id) || r.gold < marketPrice) return false;
  r.gold -= marketPrice;
  r.v.marketFloor = r.floor;
  item(r, id);
  return true;
}

// V29.1. Definitions contain both the displayed rule and its combat operation.
// Resolve once against the chosen target, even when an edge widens the underlying skill.
type Bloom = { r: Run; e: Foe; damage: number; leave: boolean };
type Trait = { text: string; apply: (ctx: Bloom) => void };
function mutationTree() {
  const fx = (text: string, apply: Trait["apply"]): Trait => ({ text, apply });
  const leaf = (name: string, ...effects: Trait[]) => ({
    name,
    detail: effects.map((x) => x.text).join(" · "),
    apply: (ctx: Bloom) => effects.forEach((x) => x.apply(ctx)),
  });
  const guard = (n: number) =>
    fx("เกราะ +" + n, ({ r }) => {
      r.guard += n;
    });
  const hp = (n: number) => fx("ฟื้น " + n + " HP", ({ r }) => heal(r, n));
  const mp = (n: number) => fx("คืน " + n + " MP", ({ r }) => mana(r, n));
  const star = (n: number) =>
    fx("ไม้ตาย +" + n + "%", ({ r }) => {
      r.charge = Math.min(100, r.charge + n);
    });
  const venom = (n: number) =>
    fx("พิษ +" + n, ({ e }) => {
      e.venom += n;
    });
  const fire = (n: number) =>
    fx("ไฟ +" + n, ({ e }) => {
      e.burn = Math.min(6, e.burn + n);
    });
  const chill = fx("เย็น +1 ครบ 3 แช่แข็ง", ({ e }) => {
    if (++e.cold >= 3) {
      e.cold = 0;
      e.stun = 1;
    }
  });
  const mist = fx("ลดแรงชาร์จครั้งถัดไปครึ่งหนึ่ง", ({ e }) => {
    e.smog = 1;
  });
  const hunt = fx("รอยล่าอย่างน้อย 3 ตา", ({ e }) => {
    e.mark = Math.max(3, e.mark);
  });
  const bleed = fx("เลือดไหลเพิ่ม 2 ตา", ({ e }) => {
    e.bleed = Math.min(8, e.bleed + 2);
  });
  const clean = fx("ล้างพิษตัวเอง", ({ r }) => {
    r.poison = 0;
  });
  const cool = fx("ลดเวลาพักท่าอื่น 1 ตา", ({ r }) => {
    for (const s of r.skills) if (r.cd[s]) r.cd[s]--;
  });
  const roots = fx("รากเพิ่ม 2 ตา", ({ r }) => {
    r.roots = Math.min(9, r.roots + 2);
  });
  const sprout = fx("เร่งทุกแปลง 1 ขั้น ถ้าไม่มีฟื้น 6 HP", ({ r }) => {
    if (r.v.garden.length) for (const c of r.v.garden) c.age = Math.min(3, c.age + 1);
    else heal(r, 6);
  });
  const rally = fx("เรียก 1 ตัว ถ้าเต็มได้เกราะ 7", ({ r }) => {
    if (r.pet >= capacity(r)) r.guard += 7;
    else recruit(r, r.v.kind);
  });
  const nurse = fx("ฟื้นบริวารตัวละ 6 HP", ({ r }) => {
    for (const u of r.v.army) u.hp = Math.min(u.max, u.hp + 6);
  });
  const pack = fx("เกราะ 3 ต่อบริวาร สูงสุด 15", ({ r }) => {
    r.guard += Math.min(15, 3 * r.pet);
  });
  const sweep = (n: number) =>
    fx("ซัดทุกตัว " + n + "%", ({ r, damage, leave }) => {
      for (const x of r.enemies) hit(x, (damage * n) / 100, false, leave);
    });
  const lance = (n: number) =>
    fx("ตีซ้ำเจาะเกราะ " + n + "%", ({ e, damage, leave }) => {
      hit(e, (damage * n) / 100, true, leave);
    });
  const crush = fx("ทำลายเกราะที่เหลือครึ่งหนึ่ง", ({ e }) => {
    e.shield = Math.floor(e.shield / 2);
  });
  const riposte = fx("สวนทะลุ 25% ของเกราะ สูงสุด 26", ({ r, e, leave }) => {
    hit(e, Math.min(26, r.guard * 0.25), true, leave);
  });
  const wound = fx("แทงทะลุ 10% ของ HP ที่เสีย สูงสุด 24", ({ r, e, leave }) => {
    hit(e, Math.min(24, (r.max - r.hp) * 0.1), true, leave);
  });
  const drain = fx("ฟื้น 6 HP ถ้าเป้าเลือดไหลฟื้น 11", ({ r, e }) => heal(r, e.bleed ? 11 : 6));
  const focus = fx("ไม้ตาย +4% ต่อคอมโบ", ({ r }) => {
    r.charge = Math.min(100, r.charge + r.combo * 4);
  });
  const rot = fx("ระเบิดพิษ ×2 สูงสุด 28 แล้วลดพิษครึ่งหนึ่ง", ({ e, leave }) => {
    hit(e, Math.min(28, e.venom * 2), true, leave);
    e.venom = Math.ceil(e.venom / 2);
  });
  const chain = fx("ตีซ้ำ 12% ต่อไฟ สูงสุด 4 ครั้ง", ({ e, damage, leave }) => {
    for (let i = 0; i < Math.min(4, e.burn); i++) hit(e, damage * 0.12, false, leave);
  });
  const storm = fx("ทุกเป้าติดไฟ +1", ({ r }) => {
    for (const e of r.enemies) e.burn = Math.min(6, e.burn + 1);
  });
  const spread = fx("ทุกเป้าติดพิษ +2", ({ r }) => {
    for (const e of r.enemies) e.venom += 2;
  });
  const scout = fx("ประทับรอยล่าทุกตัว 2 ตา", ({ r }) => {
    for (const e of r.enemies) e.mark = Math.max(2, e.mark);
  });
  const energy = (path: number, text: string, apply: (r: Run) => void) =>
    fx(text + " ถ้าเป็นสายรองคืน 2 MP", ({ r }) => {
      if (r.primary === path) apply(r);
      else mana(r, 2);
    });
  const heat = energy(0, "ร้อน +15", (r) => {
    r.v.heat = Math.min(100, r.v.heat + 15);
  });
  const ice = energy(1, "ผลึก +1", (r) => {
    r.v.ice = Math.min(5, r.v.ice + 1);
  });
  const zap = energy(2, "AP +1", (r) => {
    r.v.ap = Math.min(6, r.v.ap + 1);
  });
  const blood = energy(4, "เลือดสำรอง +6", (r) => {
    r.v.blood = Math.min(40, r.v.blood + 6);
  });
  const rage = energy(6, "โทสะ +12", (r) => {
    r.v.rage = Math.min(100, r.v.rage + 12);
  });
  const shade = energy(9, "เก็บเงาท่าก่อนอีกครั้ง (ถ้าไม่มีได้เกราะ 5)", (r) => {
    if (r.v.prior >= 0) r.v.copies = [...r.v.copies, r.v.prior].slice(-3);
    else r.guard += 5;
  });
  const arc = fx("ใช้ไม่เกิน 3 MP ยิงทะลุ 6 ต่อ MP", ({ r, e, leave }) => {
    const n = Math.min(3, r.mp);
    r.mp -= n;
    hit(e, n * 6, true, leave);
  });
  const bite = fx("เจาะ 20% ถ้าเป้าเหลือ HP ไม่เกินครึ่งเป็น 45%", ({ e, damage, leave }) => {
    hit(e, damage * (e.hp * 2 <= e.max ? 0.45 : 0.2), true, leave);
  });
  return [
    [leaf("ศรระเบิด", sweep(32)), leaf("ศรหลอมละลาย", lance(22), heat), leaf("ศรมังกร", chain)],
    [leaf("ฝนเพลิง", storm, star(5)), leaf("เถ้ากำบัง", mist, guard(4)), leaf("สะเก็ดดาว", heat, mp(1))],
    [leaf("กำแพงลาวา", fire(2), riposte), leaf("ม่านไอน้ำ", clean, guard(9)), leaf("เตาอุ่น", heat, hp(5))],
    [leaf("ตะวันคู่", lance(34)), leaf("สุริยันคืนชีพ", hp(8), focus), leaf("โลกเพลิง", storm, sweep(18))],
    [leaf("หอกคู่", chill), leaf("หิมะปักธง", ice, guard(3)), leaf("คมธารน้ำ", crush, mp(2))],
    [leaf("ลมหิมะ", sweep(25), guard(3)), leaf("เกล็ดละออง", ice, star(7)), leaf("หมอกขาว", mist, chill)],
    [leaf("โล่สะท้อนแสง", ice, riposte), leaf("ชั้นน้ำแข็ง", chill, guard(6)), leaf("ธารชำระ", clean, mp(3))],
    [leaf("หิมะถล่ม", sweep(28)), leaf("น้ำค้างคืนรูป", ice, hp(8)), leaf("ฤดูหนาว", chill, cool)],
    [
      leaf("สายดิน", zap, guard(2)),
      leaf("ผ่ากลางใจ", lance(27), star(4)),
      leaf("ไฟฟ้าสถิต", sweep(20), mp(1)),
    ],
    [leaf("โซ่แม่เหล็ก", crush, sweep(21)), leaf("ประกายคืนขั้ว", zap, mp(1)), leaf("เมฆฝน", mist, star(8))],
    [leaf("สนามกลับขั้ว", zap, riposte), leaf("ฉนวนฟ้า", guard(7), mp(2)), leaf("แบตสำรอง", star(15), clean)],
    [
      leaf("ฟ้าผ่าซ้ำ", lance(30), mp(1)),
      leaf("ชาร์จฉับพลัน", zap, focus),
      leaf("พายุข้ามเวลา", cool, sweep(17)),
    ],
    [leaf("กรดเจาะ", crush, venom(2)), leaf("งูสองหัว", bleed, venom(1)), leaf("รีดพิษ", rot, mp(1))],
    [leaf("ฝนกรด", spread), leaf("หมอกสลบ", mist, venom(2)), leaf("ไอสมุนไพร", clean, hp(7))],
    [
      leaf("หนามสวน", venom(3), riposte),
      leaf("เสื้อคลุมพิษ", spread, guard(3)),
      leaf("ยาแก้พิษ", clean, star(10), hp(4)),
    ],
    [
      leaf("แตกเชื้อ", spread, sweep(16)),
      leaf("พิษกัดกระดูก", rot, bleed),
      leaf("วัคซีน", venom(4), guard(7)),
    ],
    [
      leaf("เขี้ยวจันทร์", blood, star(4)),
      leaf("เขี้ยวคู่", bleed, lance(19)),
      leaf("ชีพจรลึก", wound, hp(3)),
    ],
    [leaf("ฝนหล่อเลี้ยง", drain, mp(1)), leaf("ละอองเลือด", blood, sweep(18)), leaf("แผลเปิด", bleed, hunt)],
    [leaf("ผนึกโลหิต", blood, guard(6)), leaf("โลหิตย้อน", riposte, drain), leaf("ผ้าพันแผล", clean, hp(10))],
    [
      leaf("จันทราสีเลือด", wound, focus),
      leaf("กัดกินวิญญาณ", bite, bleed),
      leaf("หัวใจที่สอง", blood, drain),
    ],
    [
      leaf("ทุบศิลา", crush, lance(23)),
      leaf("โล่กระแทก", riposte, mp(1)),
      leaf("ตั้งแนว", guard(8), star(4)),
    ],
    [
      leaf("โล่บิน", sweep(22), hunt),
      leaf("คลื่นกำแพง", guard(6), cool),
      leaf("แรงกระเพื่อม", mist, riposte),
    ],
    [leaf("หอคอย", guard(13)), leaf("กำแพงกระจก", riposte, star(9)), leaf("ป้อมพยาบาล", clean, roots)],
    [
      leaf("ค้อนปราบ", crush, lance(31)),
      leaf("หินผนึก", focus, guard(10)),
      leaf("โล่สะท้าน", riposte, sweep(14)),
    ],
    [leaf("หมัดอาฆาต", wound), leaf("จุดชนวน", rage, fire(1)), leaf("หมัดแยกร่าง", sweep(29), star(3))],
    [leaf("ลมบ้าหมู", rage, bleed), leaf("พายุถล่ม", crush, sweep(30)), leaf("ปลุกขวัญ", guard(5), star(8))],
    [leaf("เขาอสูร", rage, riposte), leaf("หนังเหล็ก", guard(10), clean), leaf("อสูรบาดเจ็บ", wound, mp(2))],
    [leaf("ประหาร", bite, star(6)), leaf("โทสะไม่ดับ", rage, focus), leaf("ฟันกวาดล้าง", sweep(26), bleed)],
    [leaf("รากแตกหน่อ", sprout), leaf("รากดูดน้ำ", roots, mp(1)), leaf("รากหนาม", venom(2), guard(4))],
    [leaf("ใบไม้ผลิ", sprout, star(4)), leaf("เกสรพิษ", spread, hunt), leaf("ใบมีดซ้อน", sweep(27), bleed)],
    [
      leaf("รั้วกุหลาบ", roots, riposte),
      leaf("ร่มไม้", sprout, guard(6)),
      leaf("ชำระป่า", clean, mp(2), hp(6)),
    ],
    [
      leaf("ป่าเร่งฤดู", sprout, cool),
      leaf("พฤกษาครองดิน", roots, sweep(19)),
      leaf("ผู้พิทักษ์ป่า", rally, hp(4)),
    ],
    [leaf("แตรเสริมทัพ", rally), leaf("เสียงปลุกใจ", nurse, star(6)), leaf("ตั้งกระบวน", pack, mp(1))],
    [leaf("ภูตนำทาง", scout, nurse), leaf("ฝูงบิน", rally, sweep(12)), leaf("ล้อมกรอบ", pack, venom(2))],
    [leaf("ธงพยาบาล", nurse, guard(5)), leaf("ธงเหล็ก", pack, riposte), leaf("ธงเรียกพล", rally, clean)],
    [leaf("กองหนุน", rally, focus), leaf("ทัพไร้พ่าย", nurse, pack), leaf("บุกทะลวง", crush, sweep(29))],
    [leaf("รอยแยก", shade), leaf("คมล่องหน", lance(24), hunt), leaf("คมเงาคู่", bleed, mp(2))],
    [leaf("ม่านจันทร์", shade, star(5)), leaf("เงาพราง", mist, mp(2)), leaf("เงาตามล่า", scout, sweep(23))],
    [
      leaf("ผ้าคลุมสะท้อน", shade, riposte),
      leaf("ลบตัวตน", mist, clean, guard(4)),
      leaf("คลุมราตรี", cool, mp(2)),
    ],
    [leaf("ปิดชีพ", bite, crush), leaf("เงากระซิบ", shade, focus), leaf("สังหารเงียบ", lance(25), drain)],
    [leaf("ดาวตกผลึก", arc), leaf("แสงดาว", mp(2), star(6)), leaf("สะเก็ดดาวตก", sweep(30))],
    [leaf("กลุ่มดาว", sweep(21), star(7)), leaf("เส้นทางดารา", arc, hunt), leaf("จักรราศี", cool, mp(1))],
    [
      leaf("เกราะดารา", arc, guard(6)),
      leaf("คุ้มครองเวท", clean, star(12)),
      leaf("ม่านกระจก", riposte, mp(3)),
    ],
    [leaf("หลุมดำ", arc, sweep(15)), leaf("คืนจักรวาล", focus, cool), leaf("ยุบตัว", lance(28), mist)],
    [
      leaf("รากตามกลิ่น", scout, star(5)),
      leaf("รากปรสิต", bleed, drain),
      leaf("รากพันธนาการ", mist, guard(3)),
    ],
    [
      leaf("วงแหวนกัดกร่อน", spread, crush),
      leaf("วงแหวนซุ่มล่า", mist, bleed),
      leaf("แยกสารอาหาร", mp(2), hp(6)),
    ],
    [
      leaf("เปลือกนักล่า", scout, guard(8)),
      leaf("เยื่อกรอง", clean, drain),
      leaf("เยื่อดูดซึม", roots, star(8)),
    ],
    [leaf("กลืนดาว", bite, mp(2)), leaf("ล่ายกฝูง", scout, sweep(26)), leaf("กลืนพลัง", drain, focus)],
  ];
}
export const skillMutations = mutationTree();
export const branchOf = (r: Run, s: number) => skillMutations[s]?.[r.v.blooms[s]];
export const bloomLimit = (r: Run) =>
  Math.min(4, 1 + Number(!!r.v.freeBloom) + Math.floor((r.floor - 1) / 5));
export const bloomsLeft = (r: Run) =>
  Math.max(0, bloomLimit(r) - r.skills.filter((s) => branchOf(r, s)).length);
export function chooseBloom(r: Run, s: number, j: number) {
  if (
    !canTrade(r) ||
    !r.skills.includes(s) ||
    !Number.isInteger(j) ||
    !skillMutations[s]?.[j] ||
    branchOf(r, s) ||
    !bloomsLeft(r)
  )
    return false;
  r.v.blooms[s] = j;
  log(r, skill(r, s).label + " · " + skillMutations[s][j].name);
  return true;
}

// V29.2. Recompute from inventory so salvaging a piece also removes its bonus.
export const relicSets = [
  { name: "ดาวเพลิง", ids: [8, 17, 22, 44], two: "ท่าปิดฉากเพิ่มไฟ 2 ทุกตัว", three: "ไม้ตายคืนพลัง 25%" },
  {
    name: "ปราการจันทรา",
    ids: [2, 15, 20, 45],
    two: "ตั้งรับเพิ่มเกราะ 5",
    three: "ตั้งรับแล้วสวนทะลุ 25% ของเกราะ สูงสุด 30",
  },
  {
    name: "นาฬิกาดารา",
    ids: [4, 12, 26, 46],
    two: "กระแทกคืนอีก 2 MP",
    three: "กระแทกลดเวลาพักทุกสกิลอีก 1 ตา",
  },
  {
    name: "ป่าพันธะ",
    ids: [6, 24, 29, 47],
    two: "เริ่มศึกพร้อมราก 3 ตา",
    three: "เริ่มศึกด้วยบริวารเพิ่ม 1 ตัว",
  },
  {
    name: "จันทร์สีชาด",
    ids: [5, 18, 23, 48],
    two: "คริติคอลทำให้เลือดไหลอย่างน้อย 3 ตา",
    three: "ท่าปิดฉากคืน 5 HP ต่อคอมโบ",
  },
  {
    name: "นักล่าอสูร",
    ids: [0, 21, 37, 49],
    two: "เริ่มศึกพร้อมรอยล่า 2 ตาทุกตัว",
    three: "กลืนสำเร็จเพิ่มพลังไม้ตาย 35%",
  },
];
export const relicSetOf = (id: number) => relicSets.find((set) => set.ids.includes(id));
export function setCount(r: Run, index: number) {
  return relicSets[index].ids.filter((id) => has(r, id)).length;
}
export function forgePrice(id: number) {
  return id >= 44 ? 155 : priceForTier(id) + 25;
}
const priceForTier = (id: number) => 50 + Math.min(4, Math.floor(id / 8)) * 18;
export function forgePiece(r: Run, id: number) {
  const set = relicSetOf(id);
  if (
    !set ||
    !canTrade(r) ||
    has(r, id) ||
    r.gold < forgePrice(id) ||
    setCount(r, relicSets.indexOf(set)) < (id >= 44 ? 2 : 1)
  )
    return false;
  r.gold -= forgePrice(id);
  item(r, id);
  r.options = r.options.filter((x) => x !== id);
  if (r.v.offer === id) r.v.offer = -1;
  log(r, "สร้าง " + relics[id][0] + " · " + set.name);
  return true;
}
function relicAction(r: Run, s: number, guard: boolean, crit: boolean, target: Foe) {
  const finish = s >= 0 && s % 4 === 3;
  if (s === -3) {
    if (has(r, 44)) for (const e of r.enemies) e.burn = 0;
    if (setCount(r, 0) >= 3) r.charge = Math.min(100, r.charge + 25);
  }
  if (finish && setCount(r, 0) >= 2) for (const e of r.enemies) e.burn = Math.min(6, e.burn + 2);
  if (guard) {
    if (has(r, 45)) {
      const n = Math.min(15, target.shield);
      target.shield -= n;
      r.guard += n;
    }
    if (setCount(r, 1) >= 2) r.guard += 5;
    if (setCount(r, 1) >= 3) hit(target, Math.min(30, r.guard * 0.25), true, s >= 0 && path(s) === 11);
    if (has(r, 47)) for (const u of r.v.army) u.hp = Math.min(u.max, u.hp + 8);
  }
  if (s === -1) {
    if (has(r, 49)) target.mark = Math.max(target.mark, 3);
    if (setCount(r, 2) >= 2) mana(r, 2);
    if (setCount(r, 2) >= 3) for (const id of r.skills) if (r.cd[id]) r.cd[id]--;
  }
  if (s >= 0 && has(r, 46) && r.v.prior >= 0 && path(s) !== path(r.v.prior)) {
    r.cd[r.v.prior] = 0;
    log(r, "จักรย้อนดารา · รีเซ็ตท่าก่อน");
  }
  if (crit && s !== -2) {
    if (has(r, 48) && target.bleed) heal(r, 9);
    if (setCount(r, 4) >= 2) target.bleed = Math.max(target.bleed, 3);
  }
  if (finish && setCount(r, 4) >= 3) heal(r, 5 * r.combo);
}

// V30. An absolute region index keeps even repeating Endless zones independent.
export const underways = [
  ["โพรงราชินีผึ้ง", "แสงสีทองไหลลงใต้รากไม้", "พิษเริ่มต้น +3", "รากค้ำชีพ 4 ตา"],
  ["หอระฆังใต้ธาร", "เสียงระฆังดังจากใต้แผ่นน้ำแข็ง", "ศัตรูมีเกราะเพิ่ม 18", "เกราะ +24"],
  ["โรงตีเหล็กใต้ปล่อง", "ทั่งที่ถูกทิ้งไว้ยังตีเหล็กเอง", "ศัตรูโจมตีแรงขึ้น 15%", "พลังไม้ตาย +35%"],
  ["สุสานนาฬิกาทราย", "เงาของเนินทรายชี้ไปทางทิศที่ห้า", "เริ่มศึกเสีย 4 MP", "ฟื้น MP เต็ม"],
  ["โรงละครไร้เงา", "ม่านสีม่วงเปิดให้เงาของเจ้าเดินนำ", "ศัตรูมี HP เพิ่ม 15%", "ศัตรูเริ่มติดไฟ 4"],
  ["คลังเกล็ดสวรรค์", "มีบันไดซ่อนอยู่ในปากมังกรหิน", "เสียพลังไม้ตาย 25%", "ได้บริวารเพิ่ม 2 ตัว"],
] as const;
type Expedition = {
  region: number;
  merchant: "none" | "seal" | "supplies";
  hunter: "none" | "hunt" | "pass" | "cash";
  spirit: "none" | "door" | "blessing";
  tracked: boolean;
  depth: number;
};
function newExpedition(floor: number): Expedition {
  return {
    region: Math.floor((floor - 1) / 10),
    merchant: "none",
    hunter: "none",
    spirit: "none",
    tracked: false,
    depth: 0,
  };
}
function readExpedition(r: Run) {
  const v = r.v.world;
  const blank = newExpedition(r.floor);
  if (
    !v ||
    v.region !== blank.region ||
    !["none", "seal", "supplies"].includes(v.merchant) ||
    !["none", "hunt", "pass", "cash"].includes(v.hunter) ||
    !["none", "door", "blessing"].includes(v.spirit) ||
    typeof v.tracked !== "boolean" ||
    ![0, 1, 2].includes(v.depth)
  )
    return blank;
  return v;
}
export const worldCast = ["จิ๊บ · พ่อค้าเร่", "สน · นักล่า", "นิล · ผู้เฝ้าประตู"];
export function worldActor(r: Run, f = r.floor) {
  if (span(r) !== 10 || Math.floor((f - 1) / 10) !== r.v.world.region) return -1;
  const w = r.v.world;
  switch (f % 10) {
    case 2:
      return 0;
    case 4:
      return 1;
    case 6:
      return w.tracked || w.hunter === "pass" ? 2 : -1;
    default:
      return -1;
  }
}
export function encounter30(r: Run) {
  if (r.screen !== "map") return null;
  const actor = worldActor(r),
    w = r.v.world,
    [name, story, , blessing] = underways[zone(r)];
  const seal = w.merchant === "seal";
  if (actor === 0 && w.merchant === "none")
    return {
      actor,
      story: story + " จิ๊บคลี่แผนที่เก่าบนหลังเกวียน “เอาตรานี้ไปให้สน เขาจะรู้ทาง”",
      options: [
        {
          title: "ซื้อตรานำทาง",
          detail: "25 ทอง · ผ่านด่านนักล่าชั้น " + (r.floor + 2) + " ได้ทันที",
          locked: r.gold < 25,
        },
        { title: "รับเสบียงฟรี", detail: "ฟื้น 15 HP และ 4 MP · ต้องล่าหากอยากเข้าทางลับ", locked: false },
      ],
    };
  if (actor === 1 && w.hunter === "none")
    return {
      actor,
      story: seal
        ? "สนพลิกตราไปมา “จิ๊บส่งเจ้ามารึ? ข้าจะสอนวิธีเรียกนิลให้”"
        : "สนชี้รอยกรงเล็บบนทางเดิน “ชนะสักศึกแล้วนิลจะได้กลิ่นเจ้า”",
      options: [
        {
          title: seal ? "แสดงตรา" : "รับคำท้า",
          detail:
            (seal ? "ผ่านได้เลย" : "ชนะศึกชั้น " + r.floor + " หรือ " + (r.floor + 1)) +
            " · พบนิลชั้น " +
            (r.floor + 2),
          locked: false,
        },
        {
          title: seal ? "ขายตราให้นักล่า" : "ขายเบาะแส",
          detail: "รับ " + (seal ? 70 : 30) + " ทอง · ยุติการตามหาทางลับเขตนี้",
          locked: false,
        },
      ],
    };
  if (actor === 2 && w.spirit === "none")
    return {
      actor,
      story: "“ข้าเปิดทางให้ได้แค่ครั้งเดียว” นิลชูโคมไฟเหนือบันไดลงสู่" + name,
      options: [
        {
          title: "เปิดดันเจียนลับ",
          detail: "เปลี่ยนทางกลาง 2 ชั้น · " + underways[zone(r)][2] + " · ลุ้นสมบัติตำนาน",
          locked: false,
        },
        { title: "ขอพรจากนิล", detail: "สู้บอสท้ายเขตด้วยพร " + blessing + " · ปิดทางลับ", locked: false },
      ],
    };
  return null;
}
export function resolveWorld(r: Run, choice: number) {
  const ep = encounter30(r);
  if (!ep || !Number.isInteger(choice) || !ep.options[choice] || ep.options[choice].locked) return false;
  const w = r.v.world;
  if (ep.actor === 0) {
    w.merchant = choice ? "supplies" : "seal";
    if (choice) {
      heal(r, 15);
      mana(r, 4);
    } else r.gold -= 25;
  } else if (ep.actor === 1) {
    const seal = w.merchant === "seal";
    w.hunter = choice ? "cash" : seal ? "pass" : "hunt";
    if (choice) r.gold += seal ? 70 : 30;
  } else w.spirit = choice ? "blessing" : "door";
  return true;
}
export function worldNote(r: Run) {
  if (span(r) !== 10) return "";
  const w = r.v.world,
    k = r.floor % 10,
    next = w.region * 10;
  if (w.hunter === "cash" && k === 4) return "จบงานกับสน · รับ " + (w.merchant === "seal" ? 70 : 30) + " ทอง";
  if (w.hunter === "hunt" && !w.tracked && k === 6) return "ร่องรอยเลือนหาย · ลองตามหานิลอีกครั้งในเขตหน้า";
  if (w.spirit === "blessing") return "พรของนิล · ศึกบอส " + underways[zone(r)][3];
  if (w.depth === 2 && k >= 7 && k <= 9)
    return "พิชิต" + underways[zone(r)][0] + " · เปิดทางบอสลับชั้น " + (next + 9);
  if (w.spirit === "door")
    return k === 6 || (k === 7 && w.depth === 1)
      ? "ทางกลาง · " + underways[zone(r)][0] + " " + (w.depth + 1) + "/2 · ออกทางอื่นเพื่อถอนตัว"
      : "";
  if ((w.tracked || w.hunter === "pass") && k >= 4 && k < 6)
    return "นิลรออยู่ชั้น " + (next + 6) + " · " + underways[zone(r)][0];
  if (w.hunter === "hunt" && k >= 4 && k <= 5) return "ชนะ 1 ศึกก่อนชั้น " + (next + 6) + " เพื่อพบนิล";
  if (w.merchant !== "none" && k > 1 && k < 4)
    return (
      (w.merchant === "seal" ? "เก็บตราไว้ · " : k === 2 ? "รับเสบียงแล้ว · " : "") +
      "พบนักล่าชั้น " +
      (next + 4)
    );
  return "";
}
export function dungeonLevel(r: Run, floor: number, lane: number) {
  const w = r.v.world;
  if (span(r) !== 10 || lane !== 1 || w.spirit !== "door" || Math.floor((floor - 1) / 10) !== w.region)
    return 0;
  return floor % 10 === 6 ? 1 : floor % 10 === 7 && w.depth >= 1 ? 2 : 0;
}
function applyWorld(r: Run) {
  if (span(r) !== 10) return;
  const z = zone(r);
  if (r.room === "boss" && r.v.world.spirit === "blessing") {
    switch (z) {
      case 0:
        r.roots = Math.max(4, r.roots);
        break;
      case 1:
        r.guard += 24;
        break;
      case 2:
        r.charge = Math.min(100, r.charge + 35);
        break;
      case 3:
        mana(r, r.cap);
        break;
      case 4:
        for (const e of r.enemies) e.burn = Math.max(4, e.burn);
        break;
      case 5:
        recruit(r, 0);
        recruit(r, 1);
        break;
    }
    log(r, "พรนิล · " + underways[z][3]);
  }
  if (!dungeonLevel(r, r.floor, r.lane)) return;
  switch (z) {
    case 0:
      r.poison += 3;
      break;
    case 1:
      for (const e of r.enemies) e.shield += 18;
      break;
    case 2:
      for (const e of r.enemies) e.atk = Math.ceil(e.atk * 1.15);
      break;
    case 3:
      r.mp = Math.max(0, r.mp - 4);
      break;
    case 4:
      for (const e of r.enemies) e.max = e.hp = Math.ceil(e.max * 1.15);
      break;
    case 5:
      r.charge = Math.max(0, r.charge - 25);
      break;
  }
  log(r, underways[z][0] + " · " + underways[z][2]);
}
function worldVictory(r: Run) {
  if (span(r) !== 10) return;
  const w = r.v.world,
    k = r.floor % 10;
  if (w.hunter === "hunt" && !w.tracked && (k === 4 || k === 5)) {
    w.tracked = true;
    r.prize += " · พบนิลชั้น " + (w.region * 10 + 6);
  }
  const d = dungeonLevel(r, r.floor, r.lane);
  if (!d || d !== w.depth + 1) return;
  w.depth = d;
  if (d === 1) {
    r.gold += 35;
    r.prize += " · ทางลับ +35 ทอง";
  } else {
    const id = loot(r, 1, 4)[0];
    if (id === undefined) {
      r.gold += 150;
      r.prize += " · คลังเต็ม +150 ทอง";
    } else {
      item(r, id);
      r.prize += " · สมบัติดันเจียน " + relics[id][0];
    }
  }
}

// V31: rules and saved summaries share the same IDs as the field and codex.
export const challenges = [
  ["ร้อยกระบวน", "ห้ามใช้สกิลเดิมติดกัน สลับท่าหรือใช้ท่าพื้นฐานคั่นได้"],
  ["อดอาหาร", "ผนึกการกลืนกินทุกศึก ต้องโค่นศัตรูด้วยการต่อสู้"],
  ["ก่อนเที่ยงคืน", "จบแต่ละศึกภายใน 8 เทิร์น ถ้ายังมีศัตรูเมื่อจบเทิร์นที่ 8 จะแพ้ทันที"],
] as const;
export const tides = [
  ["น้ำขึ้น", "กระแทกคืนอีก 2 MP · ศัตรูได้เกราะ 15% ของพลังโจมตี สูงสุด 6"],
  ["หนาวจัด", "เริ่มด้วยเกราะ 14 แต่เสีย 3 MP · ตั้งรับคืน 2 MP"],
  ["ฝนสะเก็ดไฟ", "ทุกตัวเริ่มติดไฟ 2 · เมื่อจบตาคี่โดยไม่ตั้งรับ เสีย HP ตามชั้น"],
  ["ลมทะเลทราย", "เริ่มด้วยคอมโบ 2 · ตีปิดฉากคืน 3 MP แต่เกราะเหลือครึ่งเดียวเมื่อจบตา"],
  ["สวนพิษ", "เริ่มติดพิษ 3 ตาทั้งสองฝ่าย · ตั้งรับล้างพิษตัวเอง"],
  ["ดวงดาวดับ", "เริ่มศึกเสียพลังไม้ตาย 30% · สลับสกิลต่างสายเพิ่มพลัง 16%"],
] as const;
export const tideAt = (r: Run, floor = r.floor) =>
  r.mode === 1 ? Math.floor((floor - 1) / 10) % tides.length : -1;
function beginTide(r: Run) {
  const i = tideAt(r);
  if (i < 0) return;
  log(r, "กฎเขต · " + tides[i][0]);
  switch (i) {
    case 0:
      for (const e of r.enemies) e.shield += Math.min(6, Math.ceil(e.atk * 0.15));
      break;
    case 1:
      r.guard += 14;
      r.mp = Math.max(0, r.mp - 3);
      break;
    case 2:
      for (const e of r.enemies) e.burn = Math.min(6, e.burn + 2);
      break;
    case 3:
      r.combo = 2;
      break;
    case 4:
      r.poison += 3;
      for (const e of r.enemies) e.venom += 3;
      break;
    case 5:
      r.charge = Math.max(0, r.charge - 30);
      break;
  }
}
function tideAction(r: Run, s: number, guard: boolean, burst: boolean) {
  switch (tideAt(r)) {
    case 0:
      if (s === -1) mana(r, 2);
      break;
    case 1:
      if (guard) mana(r, 2);
      break;
    case 3:
      if (burst) mana(r, 3);
      break;
    case 4:
      if (guard) r.poison = 0;
      break;
    case 5:
      if (s >= 0 && r.v.prior >= 0 && path(r.v.prior) !== path(s)) r.charge = Math.min(100, r.charge + 16);
      break;
  }
}
export const finales = [
  [
    "รุ่งเช้าที่วิหาร",
    "โค่นไฮดราในฝันร้าย หรือในผจญภัยที่ช่วยคาราวานไม่ถึง 3 เขต",
    "ไฮดราสลายเป็นแสงเหนือยอดวิหาร เจ้าปล่อยแก่นมังกรลงในบ่อน้ำ ต้นอ่อนสีเขียวงอกขึ้นกลางรอยเท้า",
  ],
  [
    "คาราวานกลับบ้าน",
    "ช่วยคาราวานอย่างน้อย 3 เขตในผจญภัย แล้วโค่นไฮดรา",
    "มะลิส่งจดหมายฉบับสุดท้ายถึงเจ้า ข้างในเป็นแผนที่หกเขตที่ชาวบ้านต่อกันด้วยด้ายทอง ถนนทุกสายกลับมามีแสงไฟ",
  ],
  [
    "ฟ้าที่ไร้บัลลังก์",
    "โค่นราชันคราสด้วยการโจมตีหรือผลต่อเนื่อง",
    "มงกุฎร่วงแตกเป็นดาวนับพัน นิลวางโคมลงแล้วก้าวพ้นประตูเป็นครั้งแรก คราวนี้เจ้าได้เพื่อนร่วมทางกลับบ้าน",
  ],
  [
    "ผู้กลืนสุริยัน",
    "กลืนราชันคราสด้วยตัวเอง",
    "ตะวันดวงสุดท้ายหายลงในกายเจ้า เมื่อประตูปิดลง สไลม์ตัวเล็กก็ลอยขึ้นเหนือวิหาร ส่องแสงให้โลกแทนดวงอาทิตย์",
  ],
] as const;
export const hasFinalRoute = (r: Run) => [0, 5].includes(r.mode) && r.v.seals >= 2;
export const noDevour = (r: Run) => r.mode === 6 && r.v.trialCode === 1;
export function finaleId(r: Run) {
  if (r.screen !== "clear" || ![0, 5].includes(r.mode) || r.floor !== 60) return -1;
  if (r.last === 60) return r.v.ateSun ? 3 : 2;
  return r.v.friends[0] + r.v.friends[1] >= 3 ? 1 : 0;
}
export function ruleText(r: Run) {
  if (r.mode === 6) return challenges[r.v.trialCode];
  if (r.mode === 1) return tides[tideAt(r)];
  return null;
}
export function summary(r: Run) {
  const second = secondary(r);
  return {
    gains: undefined as Wallet | undefined,
    masteryGains: r.v.masteryGains,
    mode: r.mode,
    challenge: r.v.trialCode,
    day: r.day,
    seed: r.worldSeed,
    asc: r.ascension || 0,
    floor: r.floor,
    score: r.score,
    won: r.screen === "clear",
    grade: runGrade(r).grade,
    primary: r.primary,
    secondary: second,
    levels: [r.rank[r.primary], r.rank[second] || 0],
    skills: r.skills.map((id) => ({
      id,
      plus: isUpgraded(r, id),
      branch: r.v.blooms[id] ?? -1,
      edge: r.v.edges[id] || 0,
    })),
    organs: r.v.body.map((id) => ({ id, level: r.v.dna[id] })),
    relics: [...r.relics],
    fusion: fusionInfo(r)?.action ?? "",
    seals: r.v.seals,
    finale: finaleId(r),
    kills: r.kills,
    eaten: r.eaten,
    last: r.last,
    power: r.power,
  };
}
export type RunSummary = ReturnType<typeof summary>;
export const historyLimit = 20;
export function restoreArchive(p: Profile) {
  p.wallet = wallet(p.wallet);
  if (p.huntTarget !== undefined && (!Number.isInteger(p.huntTarget) || !organs[p.huntTarget]))
    delete p.huntTarget;
  if (p.setTarget !== undefined && (!Number.isInteger(p.setTarget) || !relicSets[p.setTarget]))
    delete p.setTarget;
  p.records = modes.map((_, i) => p.records[i] || 0);
  p.wins = modes.map((_, i) => p.wins[i] || 0);
  p.endings = finales.map((_, i) => i).filter((i) => p.endings?.includes(i));
  p.medals = challenges.map((_, i) => i).filter((i) => p.medals?.includes(i));
  p.archive = (p.archive ?? [])
    .filter(
      (b) =>
        b &&
        Number.isInteger(b.mode) &&
        modes[b.mode] &&
        titles[b.primary] &&
        typeof b.day === "string" &&
        [b.floor, b.seed, b.primary, b.secondary, b.finale, b.kills, b.power, b.seals, b.eaten].every(
          Number.isFinite,
        ) &&
        (b.finale === -1 || finales[b.finale]) &&
        Array.isArray(b.levels) &&
        b.levels.every(Number.isFinite) &&
        Array.isArray(b.skills) &&
        b.skills.every(
          (s) =>
            s &&
            Number.isInteger(s.id) &&
            skillMutations[s.id] &&
            (s.branch === -1 || skillMutations[s.id][s.branch]),
        ) &&
        Array.isArray(b.organs) &&
        b.organs.every((o) => o && Number.isInteger(o.id) && organs[o.id] && Number.isFinite(o.level)) &&
        Array.isArray(b.relics) &&
        b.relics.every((id) => relics[id]) &&
        (b.mode !== 6 || challenges[b.challenge]) &&
        typeof b.fusion === "string" &&
        typeof b.grade === "string" &&
        Number.isFinite(b.score),
    )
    .slice(0, historyLimit);
  for (const b of p.archive) {
    if (b.gains) b.gains = wallet(b.gains);
    b.masteryGains = Array.isArray(b.masteryGains)
      ? b.masteryGains
          .filter(
            (g) =>
              g &&
              Number.isInteger(g.id) &&
              titles[g.id] &&
              [g.before, g.after, g.xp].every(Number.isSafeInteger),
          )
          .slice(0, 2)
      : [];
  }
}

// V34.2 · Persistent choices are copied at launch. No combat function reads a live profile.
export const originBranches = ["บุก", "ป้องกัน", "เวทมนตร์", "กลืนกิน", "ค้าขาย", "วิวัฒนาการ"];
export const originNodes = [
  ["ลับคม", "พลังโจมตีเริ่มต้น +1"],
  ["หมัดหนัก", "กระแทกเมือกแรงขึ้น 2"],
  ["ทะลวง", "ท่าเดี่ยวช่องแรกของแต่ละสายแรงขึ้น 2"],
  ["เปิดฉาก", "โจมตีแรกของศึก +3"],
  ["เร่งจังหวะ", "กระแทกเมือกชาร์จไม้ตาย 3%"],
  ["กระจายแรง", "ท่าที่สองของแต่ละสายแรงขึ้น 2"],
  ["ล่ายักษ์", "ดาเมจท่าต่อบอส +3"],
  ["ร้อนระอุ", "เริ่มศึกด้วยคอมโบ 1"],
  ["ปิดบัญชี", "ท่าปิดฉากแรงขึ้น 3"],
  ["คมเลือด", "HP ไม่เกินครึ่ง ดาเมจท่า +3"],
  ["สายฟ้าแลบ", "ท่าแรกแรงขึ้น 22% แต่เริ่มศึกด้วยเกราะน้อยลง 4"],
  ["จังหวะสังหาร", "ปิดฉากเมื่อคอมโบ ≥ 3 คืน 3 MP"],
  ["ผิวเกราะ", "HP สูงสุด +6"],
  ["เยื่อหุ้ม", "เริ่มศึกเกราะ +2"],
  ["เตรียมรับ", "เกราะเจลป้องกันเพิ่ม 2"],
  ["ฟื้นตัว", "ชนะศึกฟื้นเพิ่ม 2 HP เมื่อฟื้นได้"],
  ["กำแพง", "เจอบอสเริ่มด้วยเกราะเพิ่ม 6"],
  ["ตั้งหลัก", "ใช้ท่าป้องกันชาร์จ 4%"],
  ["เลือดหนา", "HP สูงสุด +8"],
  ["แนวหลัง", "HP ไม่เกินครึ่ง เริ่มศึกเกราะ +6"],
  ["ปัดป้อง", "ตั้งรับท่าชาร์จได้เกราะเพิ่ม 5"],
  ["ต้านพิษ", "เริ่มศึกลดพิษตัวเอง 1"],
  ["ป้อมเคลื่อนที่", "เริ่มศึกเกราะ +9 แต่พลังโจมตีเริ่มต้น −1 (ต่ำสุด 0)"],
  ["ลมหายใจสุดท้าย", "เริ่มศึกเมื่อ HP ไม่เกิน 30% ฟื้น 9 HP"],
  ["บ่อน้ำ", "MP สูงสุด +1"],
  ["วงแหวน", "เริ่มศึกชาร์จ 3%"],
  ["คืนมนตรา", "กระแทกเมือกคืนเพิ่ม 1 MP"],
  ["ม่านเวท", "เริ่มศึกฟื้น 1 MP"],
  ["ฝนดาว", "ไม้ตายแรงขึ้น 4"],
  ["สลับธาตุ", "ใช้สกิลต่างสายต่อกันได้เกราะ 3"],
  ["ขยายบ่อ", "MP สูงสุด +2"],
  ["เศษดารา", "ใช้ไม้ตายแล้วคืนเกจ 6%"],
  ["สมาธิ", "ใช้เกราะเจลคืน 1 MP"],
  ["มนตราต่อเนื่อง", "ใช้สกิลสายรองชาร์จ 4%"],
  ["อุกกาบาต", "ไม้ตายแรงขึ้น 20% แต่ใช้ MP ที่เหลือสูงสุด 5"],
  ["หมุนเวียน", "ใช้ไม้ตายแล้วฟื้น 6 MP และรับเกราะ 4"],
  ["ขากรรไกร", "เกณฑ์กลืน +1 จุดเปอร์เซ็นต์"],
  ["เคี้ยวช้า", "กลืนแล้วฟื้น 2 HP"],
  ["ย่อยไว", "กลืนแล้วฟื้น 1 MP"],
  ["กลืนแสง", "กลืนแล้วชาร์จ 4%"],
  ["โภชนาการ", "กลืนแล้วรับ 3 ทอง"],
  ["ตีตรา", "เกณฑ์กลืนเป้าติดรอยล่า +2 จุดเปอร์เซ็นต์"],
  ["รสเข้ม", "การ์ดฟื้นฟูเพิ่มอีก 3% ของ HP สูงสุด"],
  ["ล่าจ่าฝูง", "เกณฑ์กลืนบอส +1 จุดเปอร์เซ็นต์"],
  ["สกัดแก่น", "กลืนศัตรูชั้นยอดได้อีก 5 ทอง"],
  ["ย่อยยีน", "กลืนทุก 4 ตัวได้ฝุ่น DNA 1"],
  ["นักกินจุ", "กลืนเมื่อ HP ไม่เกินครึ่งฟื้นอีก 8 HP"],
  ["ล่าต่อเนื่อง", "กลืนแล้วติดรอยล่าศัตรูที่เหลือ 2 ตา และรับเกราะ 5"],
  ["ทุนตั้งตัว", "เริ่มรอบ +12 ทอง"],
  ["เก็บเศษ", "ชนะศึก +2 ทอง"],
  ["ต่อราคา", "ราคาสมบัติในร้านลด 3 ทอง"],
  ["กระเป๋าลับ", "เริ่มรอบ +15 ทอง"],
  ["นักล่าค่าหัว", "ชนะชั้นยอด +7 ทอง"],
  ["คนคุ้นเคย", "สุ่มร้านใหม่ถูกลง 3 ทอง"],
  ["เสบียง", "ซื้อสมบัติที่ร้านในห้อง ฟื้น 4 HP"],
  ["เก็บตก", "ชนะฝูงศัตรู +8 ทอง"],
  ["เงินปันผล", "ชนะบอส +15 ทอง"],
  ["ของแถม", "ซื้อสมบัติที่ร้านในห้อง ชาร์จ 8%"],
  ["ค้าส่ง", "สุ่มร้านครั้งแรกฟรีในแต่ละร้าน"],
  ["ดอกเบี้ย", "ชนะศึกได้ดอกเบี้ย 3% ของทองที่ถือ สูงสุด 9"],
  ["ก่อร่าง", "เริ่มรอบด้วยเกจ 8%"],
  ["ผลิใบ", "ถึงระดับสาย 2 เพิ่ม HP สูงสุด 4 และฟื้น 4"],
  ["เรียนรู้", "เลือกเติบโตฟื้น 1 MP"],
  ["แปรธาตุ", "เลือกการ์ดทองชาร์จ 4%"],
  ["เติบใหญ่", "ถึงระดับสาย 5 เพิ่ม MP สูงสุด 1 และฟื้น 1"],
  ["แตกกิ่ง", "เปิดสายรอง รับ 20 ทอง"],
  ["สานพลัง", "มีสายรอง เริ่มศึกเกราะ +3"],
  ["ร่างสมบูรณ์", "ถึงระดับสาย 20 เพิ่มพลังโจมตี 2"],
  ["ผลิบาน", "เลือกเติบโตฟื้น 3 HP"],
  ["เก็บประสบการณ์", "ชนะบอส เพิ่ม HP สูงสุดอีก 4"],
  ["สายเลือดคู่", "เปิดสายรองแล้วเลื่อนสายนั้นอีก 1 ระดับ"],
  ["เร่งวิวัฒน์", "เลือกเติบโตครั้งแรกในแต่ละเขต 10 ชั้น ได้อีก 1 ระดับ"],
] as const;
export type OriginKit = { nodes: number[]; keys: number[] };
export type PathEntry = {
  xp: number;
  starter: number;
  bloom: number;
  palette: boolean;
  charm: boolean;
  ultimate: boolean;
};
export type Legacy = { kit: OriginKit; presets: (OriginKit | null)[]; paths: PathEntry[]; returned: number };
export const isKey = (id: number) => id % 12 >= 10;
export function nodeRequirement(kit: OriginKit, id: number) {
  const i = id % 12,
    root = id - i;
  if (!Number.isInteger(id) || !originNodes[id]) return "ไม่พบจุด";
  if (!i) return "";
  if (isKey(id))
    return [7, 8, 9].filter((j) => kit.nodes.includes(root + j)).length >= 2
      ? ""
      : "เรียนแถวก่อนหน้าให้ครบ 2 จุด";
  const parent = i <= 3 ? root : id - 3;
  return kit.nodes.includes(parent) ? "" : "ต้องเรียน " + originNodes[parent][0];
}
function validKit(k: OriginKit) {
  return (
    !!k &&
    Array.isArray(k.nodes) &&
    Array.isArray(k.keys) &&
    k.nodes.length <= 72 &&
    k.keys.length <= 2 &&
    new Set(k.nodes).size === k.nodes.length &&
    new Set(k.keys).size === k.keys.length &&
    k.nodes.every((i) => !nodeRequirement(k, i)) &&
    k.keys.every((i) => isKey(i) && k.nodes.includes(i))
  );
}
const cloneKit = (k: OriginKit): OriginKit => ({ nodes: [...k.nodes], keys: [...k.keys] });
export const pathXpAt = (lv: number) => {
  const i = Math.min(30, Math.max(1, lv)) - 1;
  return 40 * i + 5 * i * (i - 1);
};
export function pathLevel(xp: number) {
  let n = 1;
  while (n < 30 && xp >= pathXpAt(n + 1)) n++;
  return n;
}
export const pathLevels = [3, 5, 8, 10, 15, 20, 25, 30];
export const pathGifts = [
  "ตราประจำสาย",
  "สกิลเริ่มต้น",
  "สีออโรรา",
  "พาสซีฟ",
  "กลายสกิลแรก",
  "ไม้ตายปลุกพลัง",
  "มงกุฎดารา",
  "ฉายาเกียรติยศ",
];
export const pathTitles = [
  "สุริยันอมตะ",
  "เหมันต์นิรันดร์",
  "เจ้าแห่งอสนี",
  "ปรมาจารย์พิษ",
  "ราชันโลหิต",
  "ปราการสุดท้าย",
  "พิโรธไร้ขอบเขต",
  "หัวใจพงไพร",
  "ผู้บัญชาฝูง",
  "รัตติกาลไร้เงา",
  "มหาจอมเวท",
  "ผู้กลืนจักรวาล",
];
export const pathPassives = [
  "เริ่มศึกด้วยความร้อน 10",
  "เริ่มศึกด้วยผลึก 1",
  "เริ่มศึกด้วย AP เพิ่ม 1",
  "ศัตรูเริ่มด้วยพิษเพิ่ม 1",
  "เริ่มศึกได้เลือดสำรองเพิ่ม 4",
  "เริ่มศึกเกราะเพิ่ม 4",
  "เริ่มศึกโทสะเพิ่ม 8",
  "ต้นแรกเริ่มด้วยอายุเพิ่ม 1",
  "บริวารตัวแรกได้ HP เพิ่ม 6",
  "เริ่มศึกบันทึกเงาท่าแรก 1 ครั้ง",
  "เริ่มศึกฟื้น 2 MP",
  "เริ่มศึกด้วยรอยล่า 1 ตาที่ตัวแรก",
];
export const awakened = [
  "เพลิงรุ่งอรุณ",
  "เยือกแข็งนิรันดร์",
  "พายุวายุไฟฟ้า",
  "ม่านมรณะ",
  "จันทราสีเลือด",
  "ปราการสวรรค์",
  "มหาพิโรธ",
  "ฤดูผลิบาน",
  "กองทัพดารา",
  "มายาจันทรา",
  "ดาราไหลย้อน",
  "มหาสุญญะ",
];
export const ultGifts = [
  "ติดไฟอีก 2 ทุกตัว",
  "เย็นจัดเพิ่ม 1 ทุกตัวและเกราะ 5",
  "คืน 3 MP และเกราะ 5",
  "พิษเพิ่ม 4 ทุกตัว",
  "ฟื้น 8 HP และเลือดสำรอง +5",
  "รับเกราะ 14",
  "โทสะ +25",
  "ต้นทุกต้นโต 1 ขั้นและฟื้น 6 HP",
  "เรียกบริวารอีก 1 ตัวและเกราะ 4",
  "หลบครั้งถัดไป",
  "คืน 5 MP และเกจ 10%",
  "รอยล่าทุกตัว 3 ตาและฟื้น 6 HP",
];
function entry(e?: PathEntry, full = false): PathEntry {
  const xp = full ? pathXpAt(30) : Math.min(amount(e?.xp), pathXpAt(30)),
    lv = pathLevel(xp);
  return {
    xp,
    starter: lv >= 5 && (e?.starter === 1 || e?.starter === 2) ? e.starter : 0,
    bloom: lv >= 15 && e && [0, 1, 2].includes(e.bloom) ? e.bloom : -1,
    palette: lv >= 8 && e?.palette === true,
    charm: lv >= 25 && e?.charm === true,
    ultimate: lv >= 20 && e?.ultimate !== false,
  };
}
export function restoreLegacy(p: Profile, full = false) {
  const old = p.legacy;
  const converted = refundTalents(p);
  const kit = old && validKit(old.kit) ? cloneKit(old.kit) : { nodes: [], keys: [] };
  if (!old && full) {
    p.pts = Math.max(p.pts, 80) - 72;
    kit.nodes = all(72);
    kit.keys = [10, 23];
  }
  p.legacy = {
    kit,
    returned: amount(old?.returned) + converted,
    paths: titles.map((_, i) => entry(old?.paths?.[i], full)),
    presets: all(5).map((i) => {
      const k = old?.presets?.[i];
      return k && validKit(k) ? cloneKit(k) : null;
    }),
  };
  return p.legacy;
}
export function originReason(p: Profile, id: number) {
  const k = p.legacy?.kit;
  if (!k || !originNodes[id] || !Number.isInteger(id)) return "ไม่พบจุด";
  if (k.nodes.includes(id)) {
    const next = { nodes: k.nodes.filter((n) => n !== id), keys: k.keys.filter((n) => n !== id) };
    return validKit(next) ? "" : "คืนจุดที่ต่ออยู่ก่อน";
  }
  return nodeRequirement(k, id) || (p.pts >= 1 ? "" : "แต้มไม่พอ");
}
export function toggleNode(p: Profile, id: number) {
  if (originReason(p, id)) return false;
  const k = p.legacy!.kit;
  if (k.nodes.includes(id)) {
    k.nodes = k.nodes.filter((n) => n !== id);
    k.keys = k.keys.filter((n) => n !== id);
    p.pts++;
  } else {
    k.nodes.push(id);
    p.pts--;
    if (isKey(id) && k.keys.length < 2) k.keys.push(id);
  }
  return true;
}
export function toggleKey(p: Profile, id: number) {
  const kit = p.legacy?.kit;
  if (!kit || !kit.nodes.includes(id) || !isKey(id)) return false;
  if (kit.keys.includes(id)) kit.keys = kit.keys.filter((i) => i !== id);
  else if (kit.keys.length < 2) kit.keys.push(id);
  else return false;
  return true;
}
export function refundOrigin(p: Profile) {
  if (!p.legacy) return 0;
  const n = p.legacy.kit.nodes.length;
  p.pts += n;
  p.legacy.kit = { nodes: [], keys: [] };
  return n;
}
export function preset(p: Profile, i: number, save: boolean) {
  const m = p.legacy;
  if (!m || !Number.isInteger(i) || i < 0 || i >= 5) return false;
  if (save) m.presets[i] = cloneKit(m.kit);
  else {
    const target = m.presets[i],
      budget = p.pts + m.kit.nodes.length;
    if (!target || !validKit(target) || target.nodes.length > budget) return false;
    p.pts = budget - target.nodes.length;
    m.kit = cloneKit(target);
  }
  return true;
}
export function growOrigin(p: Profile) {
  if (!p.legacy || p.wallet.essence < 100 || p.pts + p.legacy.kit.nodes.length >= 72) return false;
  p.wallet.essence -= 100;
  p.pts++;
  return true;
}
export function trainPath(p: Profile, id: number) {
  const path = p.legacy?.paths[id];
  if (!path || p.wallet.crystals < 1 || path.xp >= pathXpAt(30)) return false;
  p.wallet.crystals--;
  const prev = pathLevel(path.xp);
  path.xp = Math.min(pathXpAt(30), path.xp + 60);
  if (prev < 20 && pathLevel(path.xp) >= 20) path.ultimate = true;
  return true;
}
const O = (r: Run, id: number) => Number(r.mode !== 4 && !!r.v.origin?.includes(id));
function launchLegacy(r: Run, p: Profile) {
  if (r.mode === 4 || !p.legacy) return;
  const k = p.legacy.kit;
  r.v.origin = k.nodes.filter((i) => !isKey(i) || k.keys.includes(i));
  const e = entry(p.legacy.paths[r.primary]);
  r.v.pathLevel = pathLevel(e.xp);
  r.v.aurora = e.palette;
  r.v.crown = e.charm;
  r.v.awaken = e.ultimate;
  r.max += O(r, 12) * 6 + O(r, 18) * 8;
  r.hp = r.max;
  r.cap += O(r, 24) + 2 * O(r, 30);
  r.mp = r.cap;
  r.gold += 12 * O(r, 48) + 15 * O(r, 51);
  r.charge += 8 * O(r, 60);
  r.power = Math.max(0, r.power + O(r, 0) - O(r, 22));
  if (e.starter && !r.skills.includes(4 * r.primary + e.starter)) {
    r.v.earlySkill = 4 * r.primary + e.starter;
    r.skills.push(r.v.earlySkill);
  }
  if (e.bloom >= 0) {
    r.v.blooms[4 * r.primary] = e.bloom;
    r.v.freeBloom = true;
  }
}
function startLegacy(r: Run) {
  const v = r.v,
    first = r.enemies[0],
    bossFight = boss(first.id);
  r.combo += O(r, 7);
  r.guard = Math.max(
    0,
    r.guard +
      2 * O(r, 13) +
      6 * O(r, 16) * Number(bossFight) +
      6 * O(r, 19) * Number(r.hp <= r.max / 2) +
      9 * O(r, 22) -
      4 * O(r, 10) +
      3 * O(r, 66) * Number(secondary(r) >= 0),
  );
  r.poison = Math.max(0, r.poison - O(r, 21));
  if (O(r, 23) && r.hp <= r.max * 0.3) heal(r, 9);
  r.charge = Math.min(100, r.charge + O(r, 25) * 3);
  mana(r, O(r, 27));
  if (!(v.pathLevel >= 10)) return;
  switch (r.primary) {
    case 0:
      v.heat += 10;
      break;
    case 1:
      v.ice++;
      break;
    case 2:
      v.ap++;
      break;
    case 3:
      for (const e of r.enemies) e.venom++;
      break;
    case 4:
      v.blood += 4;
      break;
    case 5:
      r.guard += 4;
      break;
    case 6:
      v.rage = Math.min(100, v.rage + 8);
      break;
    case 7:
      if (v.garden[0]) v.garden[0].age++;
      break;
    case 8:
      if (v.army[0]) {
        v.army[0].max += 6;
        v.army[0].hp += 6;
      }
      break;
    case 9:
      v.copies.push(36);
      break;
    case 10:
      mana(r, 2);
      break;
    case 11:
      first.mark = Math.max(first.mark, 1);
      break;
  }
}
export const ultimateName = (r: Run) => (r.v.awaken ? awakened[r.primary] : ultNames[r.primary]);
function awake(r: Run) {
  const v = r.v;
  log(r, awakened[r.primary] + " · " + ultGifts[r.primary]);
  switch (r.primary) {
    case 0:
      for (const e of r.enemies) e.burn = Math.min(6, e.burn + 2);
      break;
    case 1:
      for (const e of r.enemies) e.cold = Math.min(3, e.cold + 1);
      r.guard += 5;
      break;
    case 2:
      mana(r, 3);
      r.guard += 5;
      break;
    case 3:
      for (const e of r.enemies) e.venom += 4;
      break;
    case 4:
      heal(r, 8);
      v.blood = Math.min(40, v.blood + 5);
      break;
    case 5:
      r.guard += 14;
      break;
    case 6:
      v.rage = Math.min(100, v.rage + 25);
      break;
    case 7:
      for (const c of v.garden) c.age++;
      heal(r, 6);
      break;
    case 8:
      recruit(r, v.kind);
      r.guard += 4;
      break;
    case 9:
      v.evade = true;
      break;
    case 10:
      mana(r, 5);
      r.charge = Math.min(100, r.charge + 10);
      break;
    case 11:
      for (const e of r.enemies) e.mark = 3;
      heal(r, 6);
      break;
  }
}
export function pathProgress(p: Profile, r: Run) {
  const side = secondary(r);
  const earned = 12 * r.kills + 4 * r.floor + 30 * r.v.bossKills + (r.screen === "clear" ? 80 : 0);
  const paths = p.legacy?.paths;
  if (!paths || r.v.practice) return [];
  const changes = [];
  for (const id of [r.primary, side]) {
    if (id < 0) continue;
    const path = paths[id],
      prev = path.xp;
    path.xp = Math.min(pathXpAt(30), prev + (id === side ? Math.floor(earned * 0.4) : earned));
    const before = pathLevel(prev),
      after = pathLevel(path.xp);
    if (after >= 20 && before < 20) path.ultimate = true;
    changes.push({ id, xp: path.xp - prev, before, after });
  }
  return changes;
}

// V34.4 · Stars belong to species. Combat levels and duplicate checks belong to organs.
type Sample = { id: number; level: number };
type Research = { stars: number[]; loadout: Sample[] };
export const dnaBudget = 6;
export const starPrices = [0, 2, 4, 7, 12];
export const starPerks = [
  "พบศัตรูเพื่อเปิด DNA เริ่มต้น Lv.1",
  "ลดค่า Lv.1 เหลือ 2",
  "เปิด Lv.2 ใช้งบ 4",
  "ลดค่า Lv.2 เหลือ 3",
  "เปิด Lv.3 ใช้งบ 5",
];
const costTable = [
  [0, 0, 0],
  [3, 0, 0],
  [2, 0, 0],
  [2, 4, 0],
  [2, 3, 0],
  [2, 3, 5],
];
export const sampleCost = (stars: number, level: number) => costTable[stars]?.[level - 1] ?? 0;
export const budgetUsed = (lab: Research) =>
  lab.loadout.reduce((sum, s) => sum + sampleCost(lab.stars[s.id], s.level), 0);
export function sampleIssue(lab: Research, id: number, level: number) {
  const cost = sampleCost(lab.stars[id], level);
  if (!Number.isInteger(id) || !names[id] || !Number.isInteger(level) || !cost) return "ยังไม่ปลดล็อก";
  const others = lab.loadout.filter((s) => s.id !== id);
  if (others.some((s) => organFor(s.id) === organFor(id))) return "อวัยวะซ้ำ · ถอดชิ้นเดิมก่อน";
  if (others.length >= 3) return "ครบ 3 ช่องแล้ว";
  if (cost + budgetUsed({ ...lab, loadout: others }) > dnaBudget) return "งบไม่พอ";
  return "";
}
function validPlan(lab: Research) {
  const loadout: Sample[] = [];
  if (Array.isArray(lab.loadout))
    for (const s of lab.loadout) {
      if (
        s &&
        !loadout.some((a) => a.id === s.id) &&
        !sampleIssue({ stars: lab.stars, loadout }, s.id, s.level)
      ) {
        loadout.push({ id: s.id, level: s.level });
        if (loadout.length === 3) break;
      }
    }
  return loadout;
}
export function restoreResearch(p: Profile, full = false) {
  const old = p.research;
  const stars = names.map((_, id) => {
    if (full) return 5;
    const prev = old?.stars?.[id];
    const seen = p.seen.includes(id) || p.essence.includes(id);
    return seen && Number.isInteger(prev) ? Math.max(1, Math.min(5, prev!)) : Number(seen);
  });
  p.research = { stars, loadout: validPlan({ stars, loadout: old?.loadout ?? [] }) };
  if (p.dnaSets !== undefined) {
    const saved = p.dnaSets;
    p.dnaSets = [0, 1, 2].map((i) => (Array.isArray(saved) ? validatedSet(stars, saved[i]) : null));
  }
}
// A preset must be legal in full. Never silently equip a partial or stale plan.
function validatedSet(stars: number[], plan?: Sample[] | null) {
  if (!Array.isArray(plan) || plan.length < 1 || plan.length > 3) return null;
  const copy = validPlan({ stars, loadout: plan });
  return copy.length === plan.length ? copy : null;
}
export function dnaPreset(p: Profile, slot: number, action: "save" | "load" | "delete") {
  const lab = p.research;
  if (!lab || ![0, 1, 2].includes(slot)) return false;
  const saved = p.dnaSets?.[slot];
  if (action === "load") {
    const selected = validatedSet(lab.stars, saved);
    if (!selected) return false;
    lab.loadout = selected;
    return true;
  }
  const copy = action === "save" ? validatedSet(lab.stars, lab.loadout) : null;
  if (action === "save" ? !copy : !saved) return false;
  (p.dnaSets ??= [null, null, null])[slot] = copy;
  return true;
}
export function findSpecies(query: string) {
  const q = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return names.flatMap((name, i) => {
    const text = [name, organs[organFor(i)], zones[speciesZone(i)], organText(organFor(i), 1)]
      .join(" ")
      .toLowerCase();
    return q.every((t) => text.includes(t)) ? [i] : [];
  });
}
export function researchStar(p: Profile, id: number) {
  const lab = p.research;
  const cost = starPrices[lab?.stars[id] ?? 0];
  if (!lab || !Number.isInteger(id) || !cost || p.wallet.research < cost) return false;
  p.wallet.research -= cost;
  lab.stars[id]++;
  return true;
}
export function setSample(p: Profile, id: number, level: number) {
  const lab = p.research;
  if (!lab || (level === 0 ? !lab.loadout.some((s) => s.id === id) : !!sampleIssue(lab, id, level)))
    return false;
  const index = lab.loadout.findIndex((s) => s.id === id);
  if (!level) lab.loadout.splice(index, 1);
  else if (index === -1) lab.loadout.push({ id, level });
  else lab.loadout[index] = { id, level };
  return true;
}

export const dressSlots = ["ผ้าพันคอ", "ปีก", "ภูต", "ออรา"];
// Each tuple is [label, achievement count]. Slot zero always restores the original model.
export const wardrobe = [
  [
    ["ดั้งเดิม", 0],
    ["กุหลาบ", 0],
    ["ทะเลใต้", 3],
    ["หยก", 12],
    ["ราชวงศ์", 30],
    ["รัตติกาล", 55],
  ],
  [
    ["ไม่มีปีก", 0],
    ["ใบไม้", 0],
    ["เกล็ดหิมะ", 8],
    ["ค้างคาว", 20],
    ["สุริยัน", 40],
    ["ผีเสื้อฝัน", 75],
  ],
  [
    ["ไม่มีภูต", 0],
    ["หยดน้ำ", 0],
    ["ต้นกล้า", 5],
    ["จิ้งจอก", 16],
    ["แมวดำ", 35],
    ["ราชาน้อย", 90],
  ],
  [
    ["ไม่มีออรา", 0],
    ["ประกาย", 0],
    ["ผลึก", 10],
    ["เปลวไฟ", 25],
    ["ดอกไม้", 50],
    ["จักรวาล", 100],
  ],
] as const;
export type Dress = { pieces: number[]; title: number };
export const plainDress = (): Dress => ({ pieces: [0, 0, 0, 0], title: -1 });
export function fitDress(p: Profile, draft?: Dress): Dress {
  const earned = p.achievements ?? [];
  const pieces = wardrobe.map((slot, i) => {
    const id = draft?.pieces?.[i] ?? 0;
    return Number.isInteger(id) && slot[id] && slot[id][1] <= earned.length ? id : 0;
  });
  const title = draft?.title ?? -1;
  return { pieces, title: earned.includes(title) ? title : -1 };
}
export function restoreHonors(p: Profile, full = false) {
  const owned = new Set(Array.isArray(p.achievements) ? p.achievements : []);
  p.achievements = achievements.flatMap((_, id) => (full || owned.has(id) ? [id] : []));
  awardAchievements(p);
  p.dress = fitDress(p, p.dress);
}

// V40. Each lesson owns a disposable run. Do not call track or load a player's file.
export const recommendedPartner = [3, 5, 8, 11, 9, 7, 5, 8, 3, 11, 0, 4];
export function firstAdventure() {
  const run = start(0, profile(), 0, 401, "2026-01-01");
  run.hp = 90;
  const wolf = run.enemies[0];
  wolf.hp = 27;
  wolf.plan = { turn: 1, type: 1 };
  return run;
}
export function lessonStep(r: Run, action: number) {
  if (r.screen === "reward" && [0, 1, 2].includes(action)) reward(r, action);
  else if (r.screen === "battle") {
    if (r.turn === 1 && action === -2) {
      act(r, action);
      r.enemies[0].plan = { turn: 2, type: 0 };
    } else if (r.turn === 2 && action === -1) act(r, action);
    else if (action === -4 && canEat(r, r.enemies[0])) eat(r);
    else return false;
  } else return false;
  r.score = 0;
  return true;
}
export function firstHint(r: Run) {
  if (r.mode || r.v.practice) return;
  if (r.screen === "reward") return r.room === "elite" ? "loot" : "reward";
  if (r.screen === "map") return r.v.altar ? "altar" : secondary(r) >= 0 ? "fusion" : "route";
  if (r.screen !== "battle") return;
  const e = r.enemies[r.target];
  if (!e) return;
  if (canEat(r, e)) return "bite";
  if (r.enemies.some((a) => intent(r, a).type === 1)) return "charge";
  if (boss(e.id)) return "boss";
  if (r.enemies.length > 1) return "target";
  if (r.combo >= 4) return "combo";
  if (r.turn === 1) return "intent";
  if (r.turn === 2) return "limit";
}

// V42 · permanent-to-the-run choices live separately from encounter counters.
// No new prompts on victory. A path can be reconfigured on the map.
export const builds42 = [
  [
    ["ระเบิดไฟ", "จุดระเบิดแล้วทิ้งพื้นไฟ 2 ตา"],
    ["ไฟลามทุ่ง", "สกิลเพลิงจุดพื้นไฟ 2 ตาและลามไปเป้าอื่น"],
    ["เพลิงคลั่ง", "Inferno อยู่ 4 ตา ดับแล้วฟื้น 6 HP"],
  ],
  [
    ["แช่แข็ง", "หยุดเป้าด้วยน้ำแข็งแล้วคืน 1 MP"],
    ["แตกผลึก", "ทุบผลึกใส่เป้าเย็นแล้วทะลุเกราะเพิ่ม"],
    ["เกราะน้ำแข็ง", "ตั้งรับได้เกราะ +3 ต่อผลึก"],
  ],
  [
    ["ต่อคอมโบ", "สกิลที่สามในชุดชาร์จไม้ตาย 10%"],
    ["สายฟ้าชิ่ง", "สลับขั้วแล้วช็อตเป้าอื่นอีกครั้ง"],
    ["ประจุล้น", "ยิงรวบยอดแล้วเก็บ 2 AP ไว้ตาหน้า"],
  ],
  [
    ["พิษสะสม", "ใช้เขี้ยวกรดเติมพิษอีก 2"],
    ["นักปรุง", "ปรุงยาจากคลังได้เกราะ 8 · เก็บได้ 3 ขวด"],
    ["จุดพิษ", "ระเบิดพิษแล้วเหลือเชื้อพิษ 4"],
  ],
  [
    ["คลังโลหิต", "ถ่ายเลือดแล้วฝากเลือด 4 เข้าธนาคาร"],
    ["อาวุธเลือด", "หอกเลือดใส่เป้าเลือดไหลสร้างใบมีดตามซ้ำ"],
    ["เส้นตาย", "HP ต่ำกว่าครึ่ง ใช้สกิลเลือดแล้วรับเลือดสำรอง 5"],
  ],
  [
    ["สวนกลับ", "สวนหลังรับถูกแล้วเบรก +10"],
    ["เกราะสะสม", "เกราะคงเหลือ 90% เมื่อจบตา"],
    ["ป้อมเหล็ก", "สร้างป้อมแล้วล้างพิษและคืน 3 MP"],
  ],
  [
    ["เสี่ยงตาย", "HP ≤ 30% ท่าปิดตีซ้ำ 1 ครั้ง"],
    ["คลั่งต่อเนื่อง", "อันดับ S ขึ้นไป โจมตีคืน 2 MP"],
    ["ประหาร", "ประหารที่ 25% · บอส 10%"],
  ],
  [
    ["สวนชีวิต", "ปลูก 2 ต้นขึ้นไป ต้นชีวิตโตเต็มที่ฟื้นเพิ่มต้นละ 3 HP ต่อตา"],
    ["เถาหนาม", "ตั้งรับขณะมีสวนแล้วสวนด้วยหนามตามจำนวนพืช"],
    ["เก็บเกี่ยว", "เก็บเกี่ยวผลสุกได้ 5 ทองต่อคำสั่ง"],
  ],
  [
    ["กองทัพ", "มีบริวารต่างชนิด 3 ชนิดขึ้นไป เริ่มโจมตีด้วยเกราะ 5"],
    ["ยักษ์พิทักษ์", "รวมร่างแล้วเพิ่ม HP สูงสุดและฟื้น 12"],
    ["สังเวย", "เสียสละแล้วคืน 3 MP และชาร์จ 12%"],
  ],
  [
    ["เชิดเงา", "สลับเงาใช้ร่างเดียวและคืน 2 MP"],
    ["นักฆ่า", "ลอบสังหารพร้อมร่างเงาแล้วตีเจาะซ้ำ"],
    ["เสียงสะท้อน", "เงาตัวที่สามเลียนแบบธาตุของท่าที่เล่นซ้ำ"],
  ],
  [
    ["วงเวท", "สูตรพิเศษให้เกราะเพิ่ม 4"],
    ["ระเบิดมานา", "ร่ายขณะมี MP อย่างน้อยครึ่งหลอด ยิงคลื่นพลังหมู่"],
    ["ร่ายต่อเนื่อง", "ร่ายสูตรใหม่ต่อจากสูตรเดิม คืน 2 MP"],
  ],
  [
    ["คิเมรา", "ล่าจุดอ่อนพร้อมยีนต่างชนิด 2 ชิ้นขึ้นไป ได้เกราะเพิ่ม 5"],
    ["จ้าวนักล่า", "หิว 60 ขึ้นไป เพิ่มเกณฑ์กลืน 5% · ตีบอสแรงขึ้น"],
    ["เลียนแบบ", "ท่าที่ขโมยใช้ซ้ำได้อีกครั้งในศึกนี้"],
  ],
] as const;
export const ranks42 = ["D", "C", "B", "A", "S", "SS", "SSS"];
function fight42() {
  return {
    floorFire: 0,
    inferno: 0,
    selfFire: 0,
    momentum: 0,
    stand: 0,
    spent: false,
    bonus: false,
    timeline: [] as number[],
    queued: "",
    relicDNA: -1,
    usedStolen: [] as number[],
    hybridTurn: 0,
    usedSerum: false,
    taunt: false,
    shadowRune: "",
  };
}
function legacy42() {
  return {
    ...fight42(),
    builds: Array<number>(12).fill(0),
    hunger: 30,
    library: [] as number[],
    stolen: [] as number[],
    saved: [] as string[],
    stock: [] as string[],
    herbs: 1,
    discovered: [] as string[],
    bank: 0,
    pact: false,
  };
}
type Echo42 = ReturnType<typeof legacy42>;
function restore42(raw?: Partial<Echo42>) {
  const x = legacy42();
  if (!raw || typeof raw !== "object") return x;
  const bound = (a: unknown, max: number, fallback = 0) =>
    Number.isInteger(a) && Number(a) >= 0 && Number(a) <= max ? Number(a) : fallback;
  const list = (a: unknown) => (Array.isArray(a) ? a : []);
  const ids = (a: unknown, max: number) => [
    ...new Set<number>(list(a).filter((i) => bound(i, max, -1) >= 0)),
  ];
  for (const k of ["pact", "spent", "bonus", "usedSerum", "taunt"] as const) x[k] = raw[k] === true;
  for (const [key, cap] of Object.entries({
    floorFire: 4,
    inferno: 4,
    selfFire: 4,
    momentum: 6,
    stand: 2,
    hunger: 100,
    bank: 40,
    herbs: 9,
    hybridTurn: 99999,
  }) as [
    keyof Pick<
      Echo42,
      "floorFire" | "inferno" | "selfFire" | "momentum" | "stand" | "hunger" | "bank" | "herbs" | "hybridTurn"
    >,
    number,
  ][])
    x[key] = bound(raw[key], cap, x[key]);
  x.builds = x.builds.map((_, p) => bound(list(raw.builds)[p], 2));
  x.library = ids(raw.library, names.length - 1);
  x.stolen = ids(raw.stolen, names.length - 1)
    .filter((i) => x.library.includes(i))
    .slice(0, 2);
  x.usedStolen = list(raw.usedStolen)
    .filter((i) => x.stolen.includes(i))
    .slice(0, 4);
  x.timeline = list(raw.timeline)
    .filter((i) => Number.isInteger(i) && i >= -3 && i < 48)
    .slice(-3);
  x.relicDNA = bound(raw.relicDNA, organs.length - 1, -1);
  x.saved = [
    ...new Set<string>(list(raw.saved).filter((i) => typeof i === "string" && /^[0-5]{3}$/.test(i))),
  ].slice(0, 4);
  x.stock = list(raw.stock)
    .filter((i) => typeof i === "string" && Object.hasOwn(potions, i))
    .slice(0, 3);
  x.discovered = [...new Set<string>(list(raw.discovered).filter((i) => Object.hasOwn(potions, i)))].slice(
    0,
    6,
  );
  if (typeof raw.queued === "string" && /^[a-z]+[0-9]{0,2}$/.test(raw.queued)) x.queued = raw.queued;
  x.shadowRune =
    typeof raw.shadowRune === "string" && /^[0-5]{3}$/.test(raw.shadowRune) ? raw.shadowRune : "";
  return x;
}
export function build42(r: Run) {
  return r.v.echo42.builds[r.primary];
}
export function setBuild42(r: Run, i: number) {
  if (!Number.isInteger(i) || !builds42[r.primary]?.[i] || !["map", "oath"].includes(r.screen)) return;
  r.v.echo42.builds[r.primary] = i;
}
export function memory42(r: Run, id: number) {
  const x = r.v.echo42;
  if (r.primary !== 11 || r.screen !== "map" || !x.library.includes(id)) return;
  if (x.stolen.includes(id)) x.stolen = x.stolen.filter((a) => a !== id);
  else if (x.stolen.length < 2) x.stolen.push(id);
}
export function bindRune42(r: Run, code: string) {
  if (r.primary !== 10 || r.screen !== "battle" || r.v.used || !/^[0-5]{3}$/.test(code)) return;
  const x = r.v.echo42;
  if (x.saved.includes(code)) x.saved = x.saved.filter((a) => a !== code);
  else if (x.saved.length < 4) x.saved.push(code);
}
export function recall42(r: Run, code: string) {
  if (
    r.primary === 10 &&
    r.screen === "battle" &&
    !r.v.used &&
    r.v.echo42.saved.includes(code) &&
    code.startsWith(r.v.sealed)
  )
    r.v.mix = code;
}
export function runeText42(code: string) {
  if (!/^[0-5]{3}$/.test(code)) return "";
  if (Object.hasOwn(recipes, code)) return recipes[code];
  const [a, b, c] = code.split("").map(Number);
  return [
    ["ไฟ +2", "เย็น +1", "ชิ่ง", "เกราะ +5", "ฟื้น 4 HP", "ทะลุเกราะ"][a],
    ["เน้นเดี่ยว", "ล้างโล่ 8", "หมู่", "เบรก +6", "ดูดพลัง", "ตีซ้ำ"][b],
    ["เผา", "เย็น", "คืน MP", "ชาร์จ", "ล้างพิษ", "เลือดไหล"][c],
  ].join(" · ");
}
function compose42(r: Run, e: Foe, n: number, code: string) {
  const [a, b, c] = code.split("").map(Number);
  if (b === 1) e.shield = Math.max(0, e.shield - 8);
  for (const t of b === 2 ? r.enemies : [e]) {
    hit(t, (b === 0 ? 11 : b === 2 ? 6 : 8) * n, a === 5);
    if (a === 0) t.burn = Math.min(6, t.burn + 2);
    if (a === 1) t.cold = Math.min(2, t.cold + 1);
  }
  if (a === 2) for (const f of r.enemies) if (f !== e) hit(f, 5 * n);
  if (a === 3) r.guard += 5;
  if (a === 4) heal(r, 4);
  if (b === 3) stagger(r, e, 6);
  if (b === 4) heal(r, 3);
  if (b === 5) hit(e, 4 * n);
  if (c === 0) e.burn = Math.min(6, e.burn + 1);
  if (c === 1) e.cold = Math.min(2, e.cold + 1);
  if (c === 2) mana(r, 2);
  if (c === 3) r.charge = Math.min(100, r.charge + 8);
  if (c === 4) r.poison = 0;
  if (c === 5) e.bleed = Math.max(e.bleed, 2);
}
export function distill42(r: Run, code: string) {
  if (
    r.primary !== 3 ||
    !(r.screen === "map" || (r.screen === "event" && r.room === "camp")) ||
    !Object.hasOwn(potions, code)
  )
    return;
  const x = r.v.echo42;
  if (x.herbs < 1 || x.stock.length >= (build42(r) === 1 ? 3 : 2)) return;
  x.herbs--;
  x.stock.push(code);
  if (!x.discovered.includes(code)) x.discovered.push(code);
}

const comboTriggers42 = [
  "ระบายหรือระเบิดเตา",
  "ใช้ผลึก",
  "ต่อสายฟ้าท่าที่ 2",
  "ปรุงยา",
  "ใช้เลือดสำรอง",
  "รับถูกจังหวะ",
  "ใช้โทสะ",
  "รดน้ำหรือเก็บเกี่ยว",
  "สั่งทัพโจมตี",
  "ใช้คำสั่งเงา",
  "ร่ายสูตรรูน",
  "ล่าจุดอ่อน",
];
const accents42 = [
  "เผาเป้า 2 ตา",
  "เพิ่มเย็น 1 · ครบ 3 หยุดเป้า",
  "ชิ่งหมู่และคืน 1 MP",
  "แพร่พิษ 3 หมู่",
  "เลือดไหล 2 และฟื้น 3 HP",
  "เกราะ 6",
  "ซัดแรงขึ้นตามเลือดที่หาย",
  "งอกราก 2 ตา",
  "เรียกผู้ช่วย 1 ตัว",
  "เงาตีซ้ำ",
  "คืน 2 MP และชาร์จ 5%",
  "รอยล่า 2 ตา",
];
const specialPairs42: Record<number, string> = {
  8: "จุดระเบิดเรียกภูตเพลิง 1 ตัว",
  17: "ใช้ผลึกเพิ่มเกราะ 4 ต่อผลึกที่มี",
  43: "ปรุงยาแล้วได้สมุนไพรเพิ่ม 1 ครั้งต่อศึก",
  61: "รับถูกจังหวะแล้วเพิ่มเย็น 2 · ครบ 3 แช่แข็ง",
  76: "สังหารแล้วฟื้น 5 HP และเพิ่มโทสะ 10",
  87: "พืชที่เริ่มให้ผลทุกต้นปล่อยพิษ 2",
  96: "กองทัพโจมตีติดไฟ · บริวารตายระเบิดหมู่",
  97: "บริวารโจมตีเพิ่มเย็น 1 · ครบ 3 หยุดเป้า",
  107: "เสียสละเพื่อยืมพลัง DNA ตามชนิดบริวารจนจบศึก",
  118: "เงาล่าสุดร่ายเวทตามธาตุสกิล",
  129: "ร่ายคาถาแล้วรูนเงาช่วยคัดลอกรูนล่าสุด",
  140: "กลืนศัตรูแล้วสร้างบริวารจากสายพันธุ์นั้น",
};
function pair42(p: number, t: number) {
  return p * 12 + t;
}
export function hybrid42(p: number, t: number) {
  if (t === p || !titles[p] || !titles[t]) return "";
  return specialPairs42[pair42(p, t)] ?? comboTriggers42[p] + " → " + accents42[t];
}
function cold42(e: Foe, a: number) {
  e.cold += a;
  if (e.cold >= 3) {
    e.stun = 1;
    e.cold = 0;
  }
}
function link42(r: Run, e: Foe, s: number, j: number) {
  const p = r.primary,
    t = secondary(r),
    v = r.v,
    x = v.echo42;
  if (t < 0 || x.hybridTurn === r.turn) return;
  const key = pair42(p, t);
  if (key === 87 || key === 76 || key === 140) return; // Harvest, kill and devour triggers.
  if (
    ![
      j >= 0,
      j >= 0,
      v.rush && v.chain.length === 1,
      j === 0,
      j >= 0,
      j >= 0 && j <= 2 && v.parries > 0,
      j >= 0,
      j >= 0,
      r.pet > 0 && v.order !== 1,
      j >= 0,
      j === 0,
      j === 0,
    ][p]
  )
    return;
  x.hybridTurn = r.turn;
  const power = 1 + r.power * 0.018;
  switch (key) {
    case 8:
      if (j === 1) recruit(r, 2);
      return;
    case 17:
      r.guard += 4 * Math.max(1, v.ice);
      return;
    case 43:
      if (!x.usedSerum) {
        x.herbs = Math.min(9, x.herbs + 1);
        x.usedSerum = true;
      }
      return;
    case 61:
      cold42(e, 2);
      return;
    case 96:
      e.burn = Math.min(6, e.burn + 2);
      return;
    case 97:
      cold42(e, 1);
      return;
    case 107:
      return;
    case 118:
      return; // Replayed in timeline order by play42.
    case 129:
      x.shadowRune = v.lastSpell;
      return;
  }
  switch (t) {
    case 0:
      e.burn = Math.min(6, e.burn + 2);
      break;
    case 1:
      cold42(e, 1);
      break;
    case 2:
      for (const a of r.enemies) hit(a, 3 * power);
      mana(r, 1);
      break;
    case 3:
      for (const a of r.enemies) a.venom += 3;
      break;
    case 4:
      e.bleed = Math.max(2, e.bleed);
      heal(r, 3);
      break;
    case 5:
      r.guard += 6;
      break;
    case 6:
      hit(e, 4 * power + Math.min(12, (r.max - r.hp) * 0.09));
      break;
    case 7:
      r.roots = Math.max(2, r.roots);
      break;
    case 8:
      recruit(r, v.kind);
      break;
    case 9:
      hit(e, skill(r, s, e).damage * 0.12);
      break;
    case 10:
      mana(r, 2);
      r.charge = Math.min(100, r.charge + 5);
      break;
    case 11:
      e.mark = Math.max(e.mark, 2);
      break;
  }
}
export function stealText42(id: number) {
  const e = affinities[id],
    attack = Number(patterns[id]?.includes("1"));
  return (
    (boss(id) ? "บอส · " : "") +
    [
      "พ่นไฟหมู่",
      "แช่แข็ง",
      "ช็อตหมู่",
      "พ่นพิษ",
      "ดูดเลือด",
      "สร้างเกราะ",
      "ทุบเจาะ",
      "ฟื้นฟู",
      "เรียกบริวาร",
      "หลบหลีก",
      "คืน MP",
      "รอยล่า",
    ][e] +
    (attack ? " · เบรก +5" : "")
  );
}
function steal42(r: Run, id: number, e: Foe) {
  const element = affinities[id],
    power = (boss(id) ? 11 : 8) + r.power * 0.14;
  hit(e, power, true);
  if (patterns[id]?.includes("1")) stagger(r, e, 5);
  switch (element) {
    case 0:
      for (const a of r.enemies) a.burn = Math.min(6, a.burn + 2);
      break;
    case 1:
      e.stun = 1;
      break;
    case 2:
      for (const a of r.enemies) hit(a, power * 0.65);
      break;
    case 3:
      e.venom += 8;
      break;
    case 4:
      heal(r, Math.ceil(power / 2));
      e.bleed = 3;
      break;
    case 5:
      r.guard += Math.ceil(power);
      break;
    case 6:
      hit(e, power, true);
      break;
    case 7:
      heal(r, 7);
      r.roots = 3;
      break;
    case 8:
      recruit(r, id % units.length);
      break;
    case 9:
      r.v.evade = true;
      break;
    case 10:
      mana(r, 5);
      break;
    case 11:
      e.mark = 3;
      break;
  }
}
export function options42(r: Run) {
  const v = r.v,
    x = v.echo42,
    e = r.enemies[r.target],
    list: { code: string; label: string; tip: string; ready: boolean }[] = [];
  if (r.screen !== "battle" || !e) return list;
  const opt = (code: string, label: string, tip: string, ready: boolean) =>
    list.push({ code, label, tip, ready: !!ready && !v.used });
  const high = build42(r) === 2;
  switch (r.primary) {
    case 0:
      opt("spread", "ลุกลาม", "ใช้ไฟบนเป้า จุดพื้นไฟและติดไฟทุกตัว 2 ตา", e.burn > 0);
      opt(
        "fuel",
        "ดูดเปลวไฟ",
        "ดับไฟบนสนามและตัวเอง · คืน MP ตามไฟ สูงสุด 8",
        !!(x.inferno || x.floorFire || x.selfFire || r.enemies.some((a) => a.burn)),
      );
      opt("ignite", "จุดติดตัวเอง", "เสีย 5 HP · ร้อน +50 · โจมตีแรงขึ้น 20% สองตา", r.hp > 5 && !x.selfFire);
      opt(
        "melt",
        "หลอมเกราะ",
        "เผาไฟบนเป้าทั้งหมด ล้างเกราะและทำดาเมจ 6 ต่อชั้น",
        e.shield > 0 && e.burn > 0,
      );
      break;
    case 1:
      opt(
        "shatter",
        "ทุบจุดเปราะ",
        "ใช้ความเย็นหรือยอมปล่อยเป้าแช่แข็งเพื่อซัดทะลุเกราะ",
        !!(e.cold || e.stun),
      );
      break;
    case 2:
      opt("over", "รวมประจุ", "ใช้ 4 AP เพิ่ม 2 คอมโบ แลกกับการไม่ได้เร่งจังหวะ", v.ap >= 4);
      break;
    case 3:
      x.stock.forEach((k, i) => opt("bottle" + i, "ดื่ม · " + potions[k], recipes[k] + " · ไม่ใช้ MP", true));
      opt("toxin", "พิษต้องห้าม", "ใช้สมุนไพร 2 · ศัตรูทุกตัวพิษ +12 · ตัวเองติดพิษ 2 ตา", x.herbs >= 2);
      break;
    case 4:
      opt("deposit", "ฝากเลือด", "จ่าย 8 HP เก็บเลือด 12 ข้ามศึก · สูงสุด 40", r.hp > 8 && x.bank <= 28);
      opt(
        "withdraw",
        "ถอนเลือด",
        "ถอนสูงสุด 15 ฟื้น HP และได้เลือดสำรองครึ่งหนึ่ง",
        x.bank > 0 && (r.hp < r.max || v.blood < 40),
      );
      opt("blade", "หลอมดาบเลือด", "4 MP → เลือดสำรอง 8 · เกราะ 6 · ตีซ้ำตามเลือด", r.mp >= 4);
      opt(
        "pact",
        "สัญญาเลือด",
        "ลด HP สูงสุด 12 จนจบรอบ · สกิลเลือดได้เกราะ 4 และเจาะซ้ำ",
        !x.pact && r.max > 30,
      );
      break;
    case 5:
      opt(
        "parry",
        "ปัดป้อง",
        "บอสกำลังชาร์จ · ใช้แรงสะสม 10 รับเกราะ 12 และเบรก 15",
        boss(e.id) && intent(r, e).type === 1 && r.damage >= 10,
      );
      break;
    case 6:
      opt("trade", "แลกหมัด", "เสียเกราะทั้งหมด · ซัดกลับตามแรงโจมตีที่เห็น", intent(r, e).amount > 0);
      opt(
        "taunt",
        "ท้าทาย",
        "ศัตรูที่ไม่ใช่บอสโจมตีปกติทุกตัวในตานี้ · โทสะ +20",
        r.enemies.some((a) => !boss(a.id) && !a.role),
      );
      opt(
        "execute",
        "ประหาร",
        "เป้าทั่วไป ≤ " +
          (high ? 25 : 18) +
          "% · บอส ≤ " +
          (high ? 10 : 6) +
          "% · จัดการแล้วเล่นต่อถ้ามีเป้าเหลือ",
        !e.role && e.hp <= e.max * (boss(e.id) ? (high ? 0.1 : 0.06) : high ? 0.25 : 0.18),
      );
      opt("frenzy", "เดือดสุดขีด", "เสีย 8 HP แลกอีก 1 ท่า · ครั้งเดียวต่อศึก", r.hp > 8 && !x.bonus);
      break;
    case 7:
      opt(
        "graft",
        "ผสมพันธุ์",
        "ใช้พืชสองต้นแรก สร้างลูกผสมโตเต็มที่ชนิดใหม่และรับผลแม่พันธุ์ทั้งสอง",
        v.garden.length >= 2 && v.garden[0].kind !== v.garden[1].kind,
      );
      break;
    case 8:
      opt(
        "evolve",
        "ยกระดับแนวหน้า",
        "ใช้ 5 MP เพิ่มระดับและ HP 10 ให้ตัวหน้า · ถึง Lv.3",
        r.mp >= 5 && v.army.length > 0 && v.army[0].level < 3,
      );
      break;
    case 9:
      opt(
        "swap",
        "สลับเงา",
        "เสียเงา " + (build42(r) === 0 ? 1 : 2) + " ตัวเพื่อรับการโจมตีแทนหนึ่งครั้ง",
        x.timeline.length >= (build42(r) === 0 ? 1 : 2),
      );
      opt("merge", "รวมเงา", "สละเงาทั้งหมดโจมตีทะลุเกราะ · ล้างบันทึก", x.timeline.length >= 2);
      x.timeline.forEach((s, i) =>
        opt(
          "erase" + i,
          "ลบ · " + skill(r, s).label,
          "ลบคำสั่งลำดับที่ " + (i + 1) + " ออกจากประวัติและรับ 4 เกราะ",
          true,
        ),
      );
      break;
    case 10:
      opt("discharge", "ระเบิดมานา", "ใช้ MP ที่เหลือหลังออกท่า ยิงหมู่ 2 ต่อ MP สูงสุด 10 MP", r.mp >= 4);
      break;
    case 11:
      x.stolen.forEach((id) =>
        opt(
          "copy" + id,
          names[id],
          stealText42(id) + " · ใช้ได้ " + (high ? 2 : 1) + " ครั้งต่อศึก",
          x.usedStolen.filter((s) => s === id).length < (high ? 2 : 1),
        ),
      );
      opt("digest", "ย่อยฉุกเฉิน", "ใช้ความหิว 40 ฟื้น 8 HP และเพิ่มเกราะตามอวัยวะ", x.hunger >= 40);
      break;
  }
  return list;
}
export function prepare42(r: Run, code: string) {
  const z = options42(r).find((a) => a.code === code && a.ready);
  if (!z) return;
  const x = r.v.echo42;
  if (code === "taunt") x.taunt = true;
  if (code === "blade") r.mp -= 4;
  if (code === "evolve") r.mp -= 5;

  r.v.special = z.label;
  r.v.used = true;
  x.queued = code;
}

function command42(r: Run, e: Foe, c: string) {
  const v = r.v,
    x = v.echo42,
    b = build42(r),
    n = 1 + r.power * 0.016,
    i = Number(c.replace(/\D/g, ""));
  if (!c) return;
  x.queued = "";
  if (c.startsWith("copy") && x.stolen.includes(i)) {
    x.usedStolen.push(i);
    steal42(r, i, e);
  }
  if (c.startsWith("erase") && x.timeline[i] !== undefined) {
    x.timeline.splice(i, 1);
    r.guard += 4;
  }
  if (c.startsWith("bottle") && x.stock[i]) {
    const mix = v.mix;
    v.mix = x.stock.splice(i, 1)[0];
    brew(r, e);
    v.mix = mix;
    if (b === 1) r.guard += 8;
  }
  switch (c) {
    case "spread":
      x.floorFire = 3;
      for (const a of r.enemies) a.burn = Math.min(6, a.burn + 2);
      break;
    case "fuel":
      mana(r, Math.min(8, x.floorFire + x.selfFire + x.inferno + r.enemies.reduce((m, a) => m + a.burn, 0)));
      if (x.inferno && b === 2) heal(r, 6);
      x.floorFire = x.inferno = x.selfFire = v.heat = 0;
      for (const a of r.enemies) a.burn = 0;
      break;
    case "ignite":
      r.hp = Math.max(1, r.hp - 5);
      x.selfFire = 2;
      v.heat = Math.min(100, v.heat + 50);
      break;
    case "melt":
      e.shield = 0;
      hit(e, e.burn * 6, true);
      e.burn = 0;
      break;
    case "shatter":
      hit(e, (e.stun ? 19 : e.cold * 6) * n, true);
      e.cold = e.stun = 0;
      break;
    case "over":
      v.ap = 0;
      r.combo = Math.min(4, r.combo + 2);
      break;
    case "toxin":
      x.herbs -= 2;
      for (const f of r.enemies) f.venom += 12;
      r.poison = Math.max(r.poison, 2);
      break;
    case "deposit":
      r.hp = Math.max(1, r.hp - 8);
      x.bank += 12;
      break;
    case "withdraw": {
      const qty = Math.min(15, x.bank);
      x.bank -= qty;
      heal(r, qty);
      v.blood = Math.min(40, v.blood + Math.floor(qty / 2));
      break;
    }
    case "blade":
      v.blood = Math.min(40, v.blood + 8);
      r.guard += 6;
      hit(e, v.blood * 0.55);
      break;
    case "pact":
      if (!x.pact && r.max > 30) {
        r.max -= 12;
        r.hp = Math.min(r.max, r.hp);
        x.pact = true;
      }
      break;
    case "parry":
      r.damage = Math.max(0, r.damage - 10);
      r.guard += 12;
      stagger(r, e, 15);
      break;
    case "trade":
      hit(e, intent(r, e).amount * 0.9, true);
      r.guard = 0;
      break;
    case "taunt":
      v.rage = Math.min(100, v.rage + 20);
      break;
    case "execute":
      if (!e.role && e.hp <= e.max * (boss(e.id) ? (b === 2 ? 0.1 : 0.06) : b === 2 ? 0.25 : 0.18))
        hit(e, e.hp, true);
      break;
    case "frenzy":
      x.bonus = true;
      r.hp = Math.max(1, r.hp - 8);
      break;
    case "graft": {
      if (v.garden.length < 2) break;
      const [a, d] = v.garden.splice(0, 2);
      harvest(r, e, a, 1);
      harvest(r, e, d, 1);
      const kind = plants.findIndex((_, k) => k !== a.kind && k !== d.kind && k >= (a.kind + d.kind) % 5);
      v.garden.unshift({
        kind: kind >= 0 ? kind : plants.findIndex((_, k) => k !== a.kind && k !== d.kind),
        age: 3,
      });
      break;
    }
    case "evolve": {
      const u = v.army[0];
      if (u && u.level < 3) {
        u.level++;
        u.hp += 10;
        u.max += 10;
      }
      break;
    }
    case "swap":
      x.timeline.splice(0, b === 0 ? 1 : 2);
      v.evade = true;
      if (b === 0) mana(r, 2);
      break;
    case "merge":
      hit(e, x.timeline.length * 14 * n, true);
      x.timeline = [];
      v.copies = [];
      break;
    case "discharge": {
      const spend = Math.min(r.mp, 10);
      r.mp -= spend;
      for (const a of r.enemies) hit(a, spend * 2);
      break;
    }
    case "digest":
      x.hunger = Math.max(0, x.hunger - 40);
      heal(r, 8);
      r.guard += v.body.length * 3;
      break;
  }
  log(r, "เตรียม · " + v.special);
}
function play42(
  r: Run,
  s: number,
  e: Foe,
  guard: boolean,
  burst: boolean,
  j: number,
  code: string,
  wasCold: number,
  parried: number,
) {
  const v = r.v,
    x = v.echo42,
    b = build42(r),
    power = 1 + r.power * 0.016;
  link42(r, e, s, j);
  // In late Ascension fights reward maintaining each path's own setup.
  if ((r.ascension ?? 0) >= 4 && r.floor >= 16) {
    if (r.primary === 0 && e.burn) r.guard += 7;
    if (r.primary === 1 && (e.cold || v.ice)) r.guard += 4;
    if (r.primary === 3 && (e.venom || j === 0)) r.guard += 9;
    if (r.primary === 4 && e.bleed) r.guard += 8;
    if (r.primary === 5 && v.parries) r.guard += 3;
    if (r.primary === 7 && v.garden.length) r.guard += 5;
    if (r.primary === 8 && r.pet) r.guard += 4;
  }
  switch (r.primary) {
    case 0:
      if (j === 1 && b === 0) x.floorFire = 2;
      if (b === 1 && s >= 0 && path(s) === 0) {
        x.floorFire = 2;
        for (const f of r.enemies) if (f !== e) f.burn = Math.min(6, f.burn + 1);
      }
      if (x.inferno) {
        for (const f of r.enemies) f.burn = Math.min(6, f.burn + 1);
        r.hp -= Math.ceil(r.max * 0.035);
        x.inferno--;
        if (!x.inferno) v.heat = 0;
      } else if (v.heat >= 100) {
        x.inferno = b === 2 ? 4 : 3;
        log(r, "เพลิงคลั่ง · สกิลเพลิงลด 2 MP");
      }
      if (x.selfFire) x.selfFire--;
      if (x.floorFire) {
        for (const f of r.enemies) hit(f, 3 * power, true);
        x.floorFire--;
      }
      break;
    case 1:
      if (!b && e.stun && s >= 0) mana(r, 1);
      if (b === 1 && j === 0 && wasCold) hit(e, 10 * power, true);
      if (b === 2 && guard) r.guard += 3 * v.ice;
      if (wasCold >= 2) stagger(r, e, 3);
      break;
    case 2:
      if (!b && v.rush && v.chain.length === 2) r.charge = Math.min(100, r.charge + 10);
      if (
        b === 1 &&
        v.rush &&
        v.chain.length &&
        s >= 0 &&
        v.chain.at(-1)! >= 0 &&
        v.chain.at(-1)! % 2 !== s % 2
      )
        for (const f of r.enemies) if (f !== e) hit(f, 7 * power);
      if (b === 2 && j === 2) v.reserve = 2;
      break;
    case 3:
      if (!b && s === 12) e.venom += 2;
      break;
    case 4:
      if (!b && j === 0) x.bank = Math.min(40, x.bank + 4);
      if (b === 1 && j === 2 && e.bleed) hit(e, 8 * power, true);
      if (b === 2 && r.hp < r.max * 0.5 && s >= 0 && path(s) === 4) v.blood = Math.min(40, v.blood + 5);
      if (x.pact && s >= 0 && path(s) === 4) {
        r.guard += 4;
        hit(e, 5 * power, true);
      }
      break;
    case 5:
      if (!b && parried && j === 3) stagger(r, e, 10);
      if (b === 2 && j === 4) {
        r.poison = 0;
        mana(r, 3);
      }
      break;
    case 6:
      x.momentum = Math.min(6, Math.max(0, x.momentum + (guard ? -2 : weak[e.element] === path(s) ? 2 : 1)));
      if (!b && burst && r.hp <= r.max * 0.3) hit(e, 11 * power);
      if (b === 1 && !guard && x.momentum >= 4) mana(r, 2);
      break;
    case 7:
      for (const crop of v.garden) {
        if (!b && v.garden.length >= 2 && crop.kind === 0 && crop.age >= 3) heal(r, 3);
        if (crop.age >= 2 && secondary(r) === 3) e.venom += 2;
      }
      if (b === 1 && guard) hit(e, v.garden.length * 4, true);
      if (b === 2 && j === 1) r.gold += 5;
      break;
    case 8:
      if (!b && new Set(v.army.map((u) => u.kind)).size >= 3) r.guard += 5;
      if (b === 2 && j === 0) {
        mana(r, 3);
        r.charge = Math.min(100, r.charge + 12);
      }
      break;
    case 9: {
      const combo = x.timeline;
      if (b === 1 && j === 2 && combo.length) hit(e, 9 * power, true);
      for (let i = 0; i < combo.length; i++) {
        const move = combo[combo.length - 1 - i],
          echo = skill(r, move, e);
        if (echo.guard) r.guard += Math.ceil(echo.block * 0.12);
        else
          hit(
            e,
            echo.damage * ((fortified42(r, e) ? 0.055 : (r.ascension ?? 0) >= 4 ? 0.09 : 0.1) - 0.02 * i),
          );
        if (i === 0 && secondary(r) === 10 && echo.t >= 0)
          compose42(r, e, 0.55, String(echo.t % 6).repeat(3));
        if (i === 2 && b === 2 && echo.t >= 0) effect(r, e, echo.t, false);
      }
      combo.push(s);
      if (combo.length > 3) combo.shift();
      break;
    }
    case 10:
      if (j === 0) {
        if (!b && spells[code]) r.guard += 4;
        if (b === 1 && r.mp >= r.cap / 2) for (const f of r.enemies) hit(f, 6 * power);
      }
      break;
    case 11:
      if (!b && j === 0 && v.body.length >= 2) r.guard += 5;
      if (x.hunger < 25) heal(r, 2);
      x.hunger = Math.min(100, x.hunger + 12);
      break;
  }
}
function feed42(r: Run, e: Foe) {
  const x = r.v.echo42;
  if (r.primary !== 11 || e.role) return;
  add(x.library, e.id);
  if (x.stolen.length < 2) add(x.stolen, e.id);
  if (x.hunger <= 25) r.guard += 3;
  x.hunger = Math.max(0, x.hunger - 38);
  if (secondary(r) === 8) recruit(r, e.id % units.length);
}
function momentum42(r: Run, e: Foe) {
  const x = r.v.echo42;
  if (r.primary !== 6 || e.role) return;
  x.momentum = Math.min(6, x.momentum + 1);
  if (secondary(r) === 4) {
    heal(r, 5);
    r.v.rage = Math.min(100, r.v.rage + 10);
  }
  if (x.stand) {
    x.stand = 0;
    heal(r, Math.ceil(r.max * 0.15));
    log(r, "ยืนหยัดสำเร็จ");
  }
}
