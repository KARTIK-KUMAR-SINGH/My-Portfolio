import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Java } from "@/components/ui/svgs/java";

/*
  ============================================================
  THIS IS THE ONLY FILE YOU NEED TO EDIT TO CHANGE YOUR SITE.
  ============================================================
  - Text, projects, achievements, links: all live below.
  - Photos: put them in the "public" folder and point to them
    here, e.g.  image: "/projects/smart-cctv.jpg"
  - Leave a field as "" if you don't have it yet.
*/

export const DATA = {
  name: "Kartik Kumar Singh",
  initials: "KS",
  // Change this to your final website address after you host it.
  url: "https://kartik-kumar-singh-portfolio.netlify.app",
  location: "Tumakuru, Karnataka, India",
  locationLink: "https://www.google.com/maps/place/Tumakuru",
  description:
    "I train AI models and put them to work inside robots and edge devices. eYRC 2026 team leader, selected for ISRO's IRoC-U 2026.",
  summary:
    "I'm an Electronics & Communication Engineering student at [Siddaganga Institute of Technology](/#education). I like taking an idea all the way from circuit to working robot: wiring sensors, writing firmware, training vision models and running them on boards like the Raspberry Pi and NVIDIA Jetson.\n\nI've won [5 first places](/#hackathons) at hackathons and robotics competitions, led my team in the [e-Yantra Robotics Competition](/#work), and my team was selected for the ISRO Robotics Challenge (IRoC-U 2026). My goal is to build low-cost, edge-based systems that solve real problems, and to work on AI and robotics at places like NVIDIA.",
  avatarUrl: "/me.jpg",

  // Words typed one after another in the hero.
  roles: ["edge AI systems", "computer vision models", "intelligent robots", "deep learning apps"],

  // Big numbers under the hero.
  stats: [
    { value: 5, suffix: "×", label: "1st places" },
    { value: 30, suffix: "+", label: "competitions" },
    { value: 8, suffix: "", label: "projects built" },
    { value: 216, suffix: "", label: "LeetCode solved" },
  ],

  // Skills grouped into boxes.
  skillGroups: [
    { title: "ai_ml", items: ["Deep Learning", "Machine Learning", "TensorFlow / Keras", "EfficientNet", "Transfer Learning"] },
    { title: "computer_vision", items: ["OpenCV", "YOLOv8", "Object Detection", "Image Classification", "Crowd Analysis"] },
    { title: "edge_ai", items: ["NVIDIA Jetson", "Raspberry Pi", "ONNX", "Model Optimisation", "FastAPI", "Flask"] },
    { title: "robotics", items: ["ROS 2", "Gazebo", "Robotic Arms", "Line Followers", "LiDAR"] },
    { title: "embedded", items: ["ESP32", "Arduino", "Embedded C", "Sensors", "KiCad"] },
    { title: "languages", items: ["Python", "C", "C++", "Java", "JavaScript"] },
  ],

  // The three things you focus on (shown in the About section).
  focus: [
    { title: "Artificial Intelligence", text: "Training deep learning and machine learning models for real problems like disease detection and air quality prediction." },
    { title: "Computer Vision & Edge AI", text: "Running detection models on Jetson and Raspberry Pi, with no cloud needed." },
    { title: "Robotics", text: "Giving AI a body: ROS 2 robots, robotic arms and autonomous navigation." },
  ],


  // Short highlight chips shown under your name.
  highlights: [
    "5× 1st Place",
    "ISRO IRoC-U 2026",
    "eYRC Team Leader",
    "Best Mini Project 2026",
    "216 LeetCode problems",
  ],

  skills: [
    { name: "Python", icon: Python },
    { name: "C", icon: null },
    { name: "C++", icon: null },
    { name: "Embedded C", icon: null },
    { name: "Java", icon: Java },
    { name: "JavaScript", icon: null },
    { name: "ROS 2", icon: null },
    { name: "Gazebo", icon: null },
    { name: "OpenCV", icon: null },
    { name: "YOLOv8", icon: null },
    { name: "TensorFlow / Keras", icon: null },
    { name: "ONNX", icon: null },
    { name: "FastAPI", icon: null },
    { name: "Flask", icon: null },
    { name: "NVIDIA Jetson", icon: null },
    { name: "Raspberry Pi", icon: null },
    { name: "ESP32", icon: null },
    { name: "Arduino", icon: null },
    { name: "KiCad", icon: null },
    { name: "Fusion 360", icon: null },
    { name: "3D Printing", icon: null },
  ],

  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],

  contact: {
    email: "kartiksinghcarrier@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/KARTIK-KUMAR-SINGH",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kartik-kumar-singh-a405b0306",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:kartiksinghcarrier@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  // Shown as "Experience & Leadership"
  work: [
    {
      company: "e-Yantra Robotics Competition (eYRC) 2026-27",
      href: "https://www.e-yantra.org/",
      badges: [],
      location: "IIT Bombay",
      title: "Team Leader, Team 1742",
      logoUrl: "",
      start: "2026",
      end: "Present",
      description:
        "Leading a team on the StrataCobot theme: a UR7e robotic arm and an eBot mobile robot working together, built with ROS 2 and simulated in Gazebo. Completed tasks on arm control, eBot navigation and combined arm + eBot runs, and cleared the Task 3C viva.",
    },
    {
      company: "ISRO Robotics Challenge (IRoC-U 2026)",
      href: "https://www.isro.gov.in/",
      badges: [],
      location: "National level",
      title: "Selected Team",
      logoUrl: "",
      start: "2026",
      end: "Present",
      description:
        "Our team was selected for the national-level ISRO Robotics Challenge for university students.",
    },
    {
      company: "CORSIT – Robotics Club, SIT",
      href: "",
      badges: [],
      location: "Tumakuru",
      title: "Member",
      logoUrl: "",
      start: "2024",
      end: "Present",
      description:
        "Build and test competition robots (line followers, soccer bots, maze solvers) and take part in robotics events across Karnataka.",
    },
    {
      company: "AI Brewery – AI/ML Club",
      href: "",
      badges: [],
      location: "Tumakuru",
      title: "Member",
      logoUrl: "",
      start: "2025",
      end: "Present",
      description:
        "Take part in AI events and workshops, including the AI Days 2025 Vibe Coding Hackathon and AI Agents Workshop.",
    },
    {
      company: "TEDx KRONOSPECT 2025",
      href: "",
      badges: [],
      location: "Tumakuru",
      title: "Event Management Volunteer",
      logoUrl: "",
      start: "2024",
      end: "2025",
      description:
        "Helped plan and run the TEDx event as part of the event management team.",
    },
  ],

  education: [
    {
      school: "Siddaganga Institute of Technology",
      href: "https://sit.ac.in",
      degree: "B.E. in Electronics & Communication Engineering",
      logoUrl: "",
      start: "2024",
      end: "2028",
    },
  ],

  // Add a photo or short video for each project for the best look.
  // image: "/projects/<file>"  (put the file in public/projects)
  projects: [
    {
      title: "AI Smart Guidance Cane",
      tag: "AI + Robotics",
      href: "",
      dates: "2026",
      active: true,
      description:
        "A smart cane for visually impaired people. An NVIDIA Jetson TX2 runs computer vision and object detection, an Arduino Uno drives the hardware, a servo nudges the user left or right, and GPS plus voice input and speaker output help with navigation. I led the team.",
      technologies: ["Jetson TX2", "Computer Vision", "Object Detection", "ROS 2", "Arduino", "GPS"],
      links: [],
      image: "/projects/guidance-cane.svg",
      video: "",
    },
    {
      title: "Smart CCTV – Crowd Monitoring",
      tag: "AI · Vision",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Edge AI system that watches crowd density (Normal / Increasing / High-Risk) on a Raspberry Pi 5 with no cloud needed, and sends step-by-step GSM alerts to higher authorities as the risk grows, to help prevent stampedes.",
      technologies: ["Python", "OpenCV", "Edge AI", "Raspberry Pi 5", "GSM"],
      links: [],
      image: "/projects/smart-cctv.svg",
      video: "",
    },
    {
      title: "Mango Flower Disease Detection",
      tag: "AI · Deep Learning",
      href: "https://github.com/KARTIK-KUMAR-SINGH/Mango-Flower-Disease-Detection-and-Prediction-Deep-Learning-Project",
      dates: "2026",
      active: true,
      description:
        "Deep learning model that sorts mango flower images into 4 classes to spot disease early, built with transfer learning on EfficientNetV2B0 and served through a FastAPI backend.",
      technologies: ["Python", "TensorFlow / Keras", "EfficientNetV2B0", "FastAPI"],
      links: [
        {
          type: "Source",
          href: "https://github.com/KARTIK-KUMAR-SINGH/Mango-Flower-Disease-Detection-and-Prediction-Deep-Learning-Project",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/mango.svg",
      video: "",
    },
    {
      title: "Smart Farming Robot",
      tag: "AI + Robotics",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Low-cost robot that detects crops with a YOLOv8 model (optimised with ONNX) running on a Raspberry Pi, and handles them with a servo robotic arm. Includes live video streaming through Flask.",
      technologies: ["Python", "YOLOv8", "ONNX", "OpenCV", "Flask", "Raspberry Pi", "Servos"],
      links: [],
      image: "/projects/farming-robot.svg",
      video: "",
    },
    {
      title: "AirGuardian AI",
      tag: "AI · ML",
      href: "",
      dates: "",
      active: true,
      description:
        "Machine learning model that predicts the Air Quality Index (AQI) from pollution and weather data.",
      technologies: ["Python", "Machine Learning", "Data Analysis"],
      links: [],
      image: "/projects/airguardian.svg",
      video: "",
    },
    {
      title: "Smart Cleaning Robot",
      tag: "Robotics",
      href: "",
      dates: "2026 – in progress",
      active: true,
      description:
        "Autonomous indoor cleaning robot that maps rooms and moves around obstacles using LiDAR and ROS 2.",
      technologies: ["ROS 2", "LiDAR", "Autonomous Navigation"],
      links: [],
      image: "/projects/cleaning-robot.svg",
      video: "",
    },
    {
      title: "ESP-NOW Wireless Robotic Arm",
      tag: "Robotics",
      href: "",
      dates: "2026",
      active: true,
      description:
        "A 5-DOF robotic arm controlled wirelessly with a joystick. Commands travel over ESP-NOW from an ESP8266 to an Arduino Mega that drives the servos.",
      technologies: ["Arduino Mega", "ESP8266", "ESP-NOW", "Servos", "Embedded C"],
      links: [],
      image: "/projects/robotic-arm.svg",
      video: "",
    },
    {
      title: "Cardiac Emergency Response System",
      tag: "Embedded",
      href: "",
      dates: "2026",
      active: true,
      description:
        "Prototype wearable with a chest band and a wrist band, each on an ESP32 (ECG, heart rate / SpO2 and motion sensors). They send data over BLE to a Flutter app that fuses the readings, sends GPS alerts and gives CPR guidance.",
      technologies: ["ESP32", "BLE", "Flutter", "Sensor Fusion", "ECG"],
      links: [],
      image: "/projects/cardiac.svg",
      video: "",
    },
  ],

  // Shown as the "Achievements" timeline.
  // kind: "win" shows a trophy, "robot" a robot, "code" a code icon.
  hackathons: [
    {
      title: "Code for Innovex 2025",
      dates: "2025",
      location: "NMAM Institute of Technology, NITTE University",
      description: "24-hour national-level hackathon run by the NSS IT Wing.",
      win: "1st Place",
      kind: "win",
      links: [],
    },
    {
      title: "Line Follower Robot – Technisium 2025",
      dates: "2025",
      location: "Siddaganga Institute of Technology",
      description: "Designed and tuned a fast line-following robot for the robotics track.",
      win: "1st Place",
      kind: "win",
      links: [],
    },
    {
      title: "Circuit Clash – IGNITE 2025",
      dates: "2025",
      location: "IEEE",
      description: "Electronics circuit design and debugging competition.",
      win: "1st Place",
      kind: "win",
      links: [],
    },
    {
      title: "IEEE Arduino Competition",
      dates: "",
      location: "IEEE",
      description: "Arduino coding and hardware competition.",
      win: "1st Place",
      kind: "win",
      links: [],
    },
    {
      title: "DSA Competition",
      dates: "First year",
      location: "Siddaganga Institute of Technology",
      description: "Data structures and algorithms coding contest.",
      win: "1st Place",
      kind: "win",
      links: [],
    },
    {
      title: "Best Mini Project Award",
      dates: "2026",
      location: "Dept. of Electronics & Communication Engineering, SIT",
      description: "Department award for the best mini project of the year.",
      win: "Award",
      kind: "win",
      links: [],
    },
    {
      title: "IEEE Photonics – Innovative Idea",
      dates: "",
      location: "IEEE Photonics Society",
      description: "Pitched an innovative idea in the photonics competition.",
      win: "2nd Place",
      kind: "win",
      links: [],
    },
    {
      title: "ISRO Robotics Challenge – IRoC-U 2026",
      dates: "2026",
      location: "National level",
      description: "Our team was selected for ISRO's robotics challenge for university students.",
      win: "Selected",
      kind: "robot",
      links: [],
    },
    {
      title: "e-Yantra Robotics Competition 2026",
      dates: "2026",
      location: "IIT Bombay",
      description: "Team Leader of Team 1742 on the StrataCobot theme. Cleared the Task 3C viva.",
      win: "Team Leader",
      kind: "robot",
      links: [],
    },
    {
      title: "Smart India Hackathon 2025",
      dates: "2025",
      location: "Internal round, SIT",
      description: "Took part in the internal hackathon and selection process.",
      win: "",
      kind: "code",
      links: [],
    },
    {
      title: "HackXerve 2.0",
      dates: "",
      location: "National level",
      description: "24-hour hardware hackathon.",
      win: "",
      kind: "code",
      links: [],
    },
    {
      title: "ROBOCOR '25",
      dates: "2025",
      location: "Robotics fest",
      description:
        "Competed in 7 events: Cyber Kick (soccer bot), Cyber Track, Neon Maze, Neon Run, Arduino Forge, Binary Duels and Nexus Quiz.",
      win: "",
      kind: "robot",
      links: [],
    },
    {
      title: "ROBOMANIA 2K25",
      dates: "2025",
      location: "Robotics fest",
      description: "Line Follower Robot (5th place) and Robot Soccer.",
      win: "",
      kind: "robot",
      links: [],
    },
    {
      title: "InnovateX 3.0",
      dates: "",
      location: "IEEE Bangalore Section",
      description: "Hardware Design Competition, Line Follower and RC Rally.",
      win: "",
      kind: "robot",
      links: [],
    },
    {
      title: "IdEEEas 2k25",
      dates: "2025",
      location: "IEEE",
      description: "Robotics, RECTIFIER electronics and C-NARIO programming competitions.",
      win: "",
      kind: "code",
      links: [],
    },
    {
      title: "AI Days 2025",
      dates: "2025",
      location: "AI Brewery",
      description: "Vibe Coding Hackathon and AI Agents Workshop.",
      win: "",
      kind: "code",
      links: [],
    },
  ],
} as const;
