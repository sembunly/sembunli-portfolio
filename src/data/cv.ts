import paymentProjectImage from "../assets/project/payment.jpg";
import monitorProjectImage from "../assets/project/monitor-cpp.jpg";
import newsProjectImage from "../assets/project/splash-screen.jpg";

export interface CareerEntry {
  title: string;
  organization: string;
  period: string;
  logo?: string;
  website?: string;
  details: readonly string[];
}

// UDAYA
export const experience: readonly CareerEntry[] = [
  {
    title: "Backend Software Developer",
    organization: "UDAYA Technology Co., Ltd.",
    period: "Present",
    logo: "/logos/udaya.png",
    website: "https://www.udaya-tech.com/",
    details: [
      "Develop and maintain Electronic Medical Record (EMR) systems.",
      "Implement new features and enhance existing system functionality.",
      "Investigate and resolve system issues and software defects.",
      "Optimize system performance and data processing.",
      "Support system maintenance and production deployments.",
      "Collaborate with team members to deliver reliable healthcare solutions.",
    ],
  },
  {
    title: "Backend Software Developer Intern",
    organization: "UDAYA Technology Co., Ltd.",
    period: "2026",
    logo: "/logos/udaya.png",
    website: "https://www.udaya-tech.com/",
    details: [
      "Assisted in EMR system development, bug fixes, database operations, and system maintenance.",
      "Supported system integration and feature implementation based on technical requirements and documentation.",
    ],
  },

  // PEDRO
  {
    title: "Retail Sales Executive",
    organization: "PEDRO · M.W Metropolitan International Brands Co., Ltd.",
    period: "January 2024 – February 2026",
    logo: "/logos/pedro.webp",
    website: "https://www.pedroshoes.com/",
    details: [
      "Supported inventory control through physical stock counts and Visual Merchandising product counts, maintaining accurate stock records and preparing monthly stock reports.",
      "Processed POS transactions and payments, prepared end-of-day sales reports, and performed daily sales reconciliation to verify transaction accuracy.",
      "Completed daily store checklists and participated in daily team meetings to coordinate store operations and priorities.",
      "Assisted customers with payment-related issues and resolved transaction discrepancies while maintaining accurate records and following company procedures.",
    ],
  },
];

export const education: readonly CareerEntry[] = [
  {
    title: "Bachelor’s Degree in Software Engineering",
    organization: "BELTEI International University",
    period: "In progress · Year 3, Semester 2",
    logo: "/logos/beltei.webp",
    website: "https://www.beltei.edu.kh/biu",
    details: ["Major: Software Engineering."],
  },
  {
    title: "High School Diploma",
    organization: "Hun Sen Saang High School",
    period: "2023",
    logo: "/logos/moeys.png",
    website: "https://facebook.com/hunsengsaanghighschool",
    details: ["Completed secondary education."],
  },
  {
    title: "Flutter & Dart Short Course",
    organization: "Udemy",
    period: "Short course",
    logo: "/logos/udemy.svg",
    website: "https://www.udemy.com/",
    details: ["Studied Flutter fundamentals, Dart basics, UI widgets, and simple mobile application development."],
  },
];

export const cvProjects = [
  {
    name: "Laravel Bakong Payment",
    stack: "Laravel · PHP · MySQL · Bootstrap · Bakong API",
    description: "A real-time payment system that generates QR codes and automatically verifies transactions through the Bakong API.",
    url: "https://github.com/sembunly/Laravel-KHQR-Payment",
    image: paymentProjectImage,
    imageAlt: "Laravel Bakong payment integration project preview",
  },
  {
    name: "System Monitor Desktop",
    stack: "C++20 · Qt 6 · CMake",
    description: "A desktop application for monitoring CPU, memory, swap, and disk usage with live gauges and performance charts.",
    url: "https://github.com/sembunly/system-monitor-desktop",
    image: monitorProjectImage,
    imageAlt: "System Monitor Desktop dashboard with CPU, RAM, swap, and disk charts",
  },
  {
    name: "NEWS Flutter App",
    stack: "Flutter · Dart · GetX · Dio · GetStorage · GNews API",
    description: "A multilingual news application with English and Khmer localization, light and dark themes, and detailed article views.",
    url: "https://github.com/sembunly/news_app",
    image: newsProjectImage,
    imageAlt: "News App preview showing English and Khmer screens with light and dark themes",
  },
  {
    name: "Spring Security Auth JWT",
    stack: "Java · Spring Boot · Spring Security · JWT · PostgreSQL · Docker",
    description: "A secure REST API with JWT authentication, role-based authorization, PostgreSQL integration, and Docker support.",
    url: "https://github.com/sembunly/spring_security_auth_jwt_demo",
  },
  {
    name: "Student CRUD System",
    stack: "C# · .NET · SQL Server",
    description: "A Windows Forms application with CRUD operations, SQL Server integration, and validation that prevents future dates of birth.",
  },
  {
    name: "E-Commerce Website",
    stack: "Laravel · PHP · MySQL · Bootstrap · Blade · Bakong API",
    description: "An e-commerce system with an admin dashboard, product CRUD, cart, checkout, and order and payment management.",
    url: "https://github.com/sembunly/e-commerce-platform-web",
  },
] as const;
