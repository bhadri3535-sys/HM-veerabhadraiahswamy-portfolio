// All website content lives here. Edit this file to update the site.

export const profile = {
  name: "H M VEERABHADRAIAH SWAMY",
  shortName: "H M Veerabhadraiah Swamy",
  title: "Aspiring Embedded Engineer",
  identity: "Electronics and Communication Engineering Student | Embedded Systems | IoT | Hardware Development",
  status: "Final-year B.E. ECE · Open to internships and entry-level roles",
  typedTitles: [
    "Embedded Systems Enthusiast",
    "IoT Developer",
    "Electronics Engineering Student",
    "Hardware Prototyping Enthusiast",
  ],
  intro:
    "I am an aspiring Embedded Engineer passionate about developing innovative hardware and IoT solutions. I enjoy working with microcontrollers, sensors, Raspberry Pi, and embedded technologies to solve real-world problems.",
  objective:
    "Motivated Electronics and Communication Engineering student with hands-on experience in Embedded Systems and IoT development using ESP32, Raspberry Pi, and Arduino UNO. Interested in sensor interfacing, hardware prototyping, wireless communication, and automation. Seeking an entry-level Embedded Engineer opportunity to apply technical knowledge, develop practical solutions, and grow professionally.",
  location: "Bangalore, Karnataka, India",
  email: "bhadri3535@gmail.com",
  phone: "+91-8073303066",
  phoneHref: "tel:+918073303066",
  // Editable social links
  linkedin: "https://www.linkedin.com/in/h-m-veerabhadraiah-swamy-428009457",
  github: "https://github.com/bhadri3535-sys",
  resume: "/H_M_Veerabhadraiah_Swamy_Resume.pdf",
  photo: { webp: "/profile.webp", png: "/profile.png" },
  languages: ["Kannada", "Hindi", "English", "Telugu"],
};

export const aboutPoints = [
  { icon: "GraduationCap", title: "ECE student", text: "Pursuing B.E. in Electronics and Communication Engineering, graduating in 2027." },
  { icon: "Search", title: "Fresher seeking opportunities", text: "Looking for an entry-level Embedded Engineer role or internship." },
  { icon: "Cpu", title: "Embedded systems interest", text: "Microcontroller programming and sensor interfacing on ESP32, Arduino and Raspberry Pi." },
  { icon: "Wifi", title: "IoT development", text: "Cloud-connected monitoring with mobile and email notifications." },
  { icon: "Blend", title: "Hardware and software integration", text: "Connecting sensors, boards, apps and cloud services into working systems." },
  { icon: "Wrench", title: "Practical project development", text: "Learning by building, testing and debugging prototypes." },
  { icon: "TrendingUp", title: "Continuous learning", text: "Always adding new tools, protocols and techniques." },
];

export const education = [
  {
    school: "East Point College of Engineering and Technology",
    program: "B.E. Electronics and Communication Engineering",
    period: "2023–2027",
    score: "6.8 CGPA",
    current: true,
  },
  {
    school: "BELLARY INDP PU College",
    program: "Karnataka State Pre-University Board",
    period: "2020–2022",
    score: "81%",
  },
  {
    school: "GURUDEVA ENG MED HIGH SCHOOL",
    program: "Karnataka Secondary Education Examination Board",
    period: "2019–2020",
    score: "91%",
  },
];

export const skills = [
  { icon: "Code", title: "Programming", items: ["C/C++", "Python (basics)"] },
  { icon: "Cpu", title: "Microcontrollers", items: ["ESP32", "Arduino UNO", "Raspberry Pi 4B"] },
  { icon: "Radio", title: "Communication", items: ["I2C", "SPI", "UART", "Bluetooth HC-05", "Wi-Fi"] },
  { icon: "Gauge", title: "Sensors", items: ["IR", "HC-SR04 Ultrasonic", "Gas", "Fire", "TDS", "pH", "Turbidity", "Temperature"] },
  { icon: "Boxes", title: "Modules", items: ["SIM800L GSM", "L298N Motor Driver", "Servo Motors"] },
  { icon: "Terminal", title: "Software", items: ["Arduino IDE", "Thonny", "Blynk IoT", "Cadence", "Overleaf"] },
  { icon: "CircuitBoard", title: "ECE tools", items: ["Proteus", "Tinkercad", "Wokwi", "MATLAB", "Raspberry Pi OS"] },
];

export const handsOn = [
  {
    icon: "Camera",
    title: "Raspberry Pi 4B",
    points: ["Camera interfacing", "OCR-based text recognition", "Excel data storage", "Voice alerts", "ESP32 communication"],
  },
  {
    icon: "Wifi",
    title: "ESP32",
    points: ["Blynk Cloud monitoring", "Wi-Fi and Bluetooth communication", "Mobile and email notifications", "Servo control"],
  },
  {
    icon: "Cpu",
    title: "Arduino UNO",
    points: ["Sensor interfacing", "L298N motor control", "Bluetooth-controlled robotics"],
  },
  {
    icon: "Wrench",
    title: "Hardware prototyping",
    points: ["Breadboard connections", "Soldering", "Multimeter testing", "Hardware debugging", "Buck converter power regulation"],
  },
];

// To use a real photo for a project, drop it in /public/projects and set image: "/projects/name.jpg".
// With image: null, a simple illustration of the system is shown instead.
export const projects = [
  {
    id: "pillcare",
    title: "Smart PillCare",
    subtitle: "IoT Medicine Dispenser for Elderly",
    tech: ["ESP32", "Blynk IoT"],
    description:
      "An automatic medicine dispenser that helps elderly people take their tablets on time. It reminds the user before each dose, dispenses the pill, tracks how many tablets remain, and alerts the caregiver if a dose is missed.",
    features: [
      "Pre-alert reminders before each dose",
      "Automatic pill dispensing",
      "Remaining-tablet count",
      "Blynk app notifications",
      "Email alerts to caregivers for missed doses",
    ],
    note: "Documented in an IEEE-format paper.",
    image: null,
    flow: [
      { icon: "Pill", label: "Pill dispenser" },
      { icon: "Cpu", label: "ESP32" },
      { icon: "Cloud", label: "Blynk IoT" },
      { icon: "Smartphone", label: "Caregiver alert" },
    ],
  },
  {
    id: "aquavision",
    title: "AquaVision",
    subtitle: "Smart Water Quality Monitoring",
    tech: ["ESP32", "Blynk Cloud"],
    description:
      "An IoT system that checks the quality of water and the tank level in real time. Readings go to the cloud, and the user is warned by a mobile notification and a buzzer.",
    features: [
      "Monitors TDS, pH, turbidity and temperature",
      "Measures water level with an HC-SR04 ultrasonic sensor",
      "Mobile notifications",
      "Buzzer alerts",
    ],
    image: null,
    flow: [
      { icon: "Droplets", label: "Water sensors" },
      { icon: "Cpu", label: "ESP32" },
      { icon: "Cloud", label: "Blynk Cloud" },
      { icon: "Bell", label: "Phone and buzzer" },
    ],
  },
  {
    id: "disaster-robot",
    title: "Disaster Management Robot",
    subtitle: "Rescue robot with fire and gas detection",
    tech: ["Arduino UNO", "ESP32"],
    description:
      "A rescue robot designed to support disaster response. It detects fire and gas, avoids obstacles, can be driven over Bluetooth, reports to an IoT dashboard, and includes an automatic medicine dispenser.",
    features: [
      "Fire and gas detection",
      "Obstacle avoidance",
      "Bluetooth control",
      "IoT monitoring",
      "Automatic medicine dispenser",
    ],
    achievement: "First Prize in Embedded Systems Hackathon",
    image: null,
    flow: [
      { icon: "Flame", label: "Fire and gas sensors" },
      { icon: "Cpu", label: "Arduino UNO" },
      { icon: "Wifi", label: "ESP32 IoT link" },
      { icon: "Bot", label: "Robot motion" },
    ],
  },
  {
    id: "street-light",
    title: "Automatic Street Light",
    subtitle: "Energy-efficient lighting control",
    tech: ["ESP32", "IR Sensors"],
    description:
      "An automatic street light system for energy-efficient lighting. IR sensors feed an ESP32 that controls the light.",
    features: ["Automatic light control", "IR sensor input", "Energy-efficient operation"],
    note: "An IEEE-format paper was prepared on this project.",
    image: null,
    flow: [
      { icon: "Eye", label: "IR sensors" },
      { icon: "Cpu", label: "ESP32" },
      { icon: "Lightbulb", label: "Street light" },
    ],
  },
];

export const careerInterests = [
  { icon: "Cpu", label: "Embedded Engineer" },
  { icon: "Wifi", label: "IoT Developer" },
  { icon: "Binary", label: "Firmware Development" },
  { icon: "CircuitBoard", label: "Hardware Development" },
  { icon: "Zap", label: "Electronics Engineering" },
  { icon: "SlidersHorizontal", label: "Automation and Control Systems" },
];

export const achievement = {
  title: "First Prize – Embedded Systems Hackathon",
  text: "Awarded for the Disaster Management Robot project.",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
