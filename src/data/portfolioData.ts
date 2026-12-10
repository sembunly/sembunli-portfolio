import {
  FaDatabase,
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaJava,
  FaLinkedin,
  FaPhoneAlt,
  FaTelegramPlane,
} from "react-icons/fa";
import { DiMsqlServer, DiVisualstudio } from "react-icons/di";
import { TbBrandCSharp } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import {
  SiAndroidstudio, SiBootstrap, SiCakephp, SiClion, SiCplusplus, SiCss, SiDart, SiDotnet, SiExpress,
  SiDocker, SiFlutter, SiGit, SiGithub, SiGitlab, SiHtml5, SiIntellijidea,
  SiJavascript, SiLaravel, SiMysql, SiNotion, SiPhp, SiPostgresql,
  SiPhpmyadmin, SiPostman, SiReact, SiRider, SiSpringboot, SiSubversion, SiSwagger, SiTailwindcss, SiTiktok,
} from "react-icons/si";
import classFeedbackImg from "../assets/biu-se/class-feedback.jpg";
import kompotTripImg from "../assets/biu-se/biu-kompot-trip.jpg";
import solarProjectImg from "../assets/project/solar-proj.jpg";
import paymentProjectImg from "../assets/project/payment.jpg";
import novaNewsImg from "../assets/project/nova-news.jpg";
import { COLORS } from "../theme/tokens";
import type {
  ContactData,
  ProjectCardData,
  SkillGroupData,
  SocialLinkData,
} from "../types/portfolio";

export const skillGroups: readonly SkillGroupData[] = [
  {
    title: "Programming",
    description:
      "Programming languages I use to solve problems and build applications.",
    categories: [
      {
        title: "Languages",
        items: [
          ["C++", SiCplusplus, "#659ad2"],
          ["C#", TbBrandCSharp, "#9b4f96"],
          ["Java", FaJava, "#f89820"],
          ["JavaScript", SiJavascript, "#f7df1e"],
          ["PHP", SiPhp, "#777bb4"],
          ["Dart", SiDart, "#0175c2"],
        ],
      },
    ],
  },
  {
    title: "Software Development",
    description: "Frameworks and databases for building complete applications.",
    categories: [
      {
        title: "Backend",
        items: [
          ["Laravel", SiLaravel, "#ff2d20"],
          ["CakePHP", SiCakephp, "#d33c43"],
          ["Spring Boot (Fundamentals)", SiSpringboot, "#6db33f"],
          ["Express.js", SiExpress, "#f0f4ff"],
          ["ASP.NET Core (Fundamentals)", SiDotnet, "#8b6cef"],
        ],
      },
      {
        title: "Frontend & Mobile",
        items: [
          ["React", SiReact, "#61dafb"],
          ["Flutter", SiFlutter, "#54c5f8"],
          ["HTML", SiHtml5, "#e34f26"],
          ["CSS", SiCss, "#1572b6"],
          ["Bootstrap", SiBootstrap, "#7952b3"],
          ["Tailwind CSS", SiTailwindcss, "#38bdf8"],
        ],
      },
      {
        title: "Databases",
        items: [
          ["MySQL", SiMysql, "#4479a1"],
          ["SQL Server", DiMsqlServer, "#cc2927"],
          ["PostgreSQL", SiPostgresql, "#4169e1"],
          ["Oracle Database 26ai", FaDatabase, "#f80000"],
        ],
      },
    ],
  },
  {
    title: "Tools",
    description: "Tools I use for development, version control, and testing.",
    categories: [
      {
        title: "Version Control",
        items: [
          ["Git", SiGit, "#f05032"],
          ["SVN", SiSubversion, "#809cc9"],
          ["GitHub", SiGithub, "#f0f4ff"],
          ["GitLab", SiGitlab, "#fc6d26"],
        ],
      },
      {
        title: "Editors & IDEs",
        items: [
          ["VS Code", VscVscode, "#22a7f2"],
          ["Visual Studio", DiVisualstudio, "#a179dc"],
          ["IntelliJ IDEA", SiIntellijidea, "#f24e1e"],
          ["Android Studio", SiAndroidstudio, "#3ddc84"],
          ["JetBrains Rider", SiRider, "#ff637b"],
          ["CLion", SiClion, "#21d789"],
        ],
      },
      {
        title: "API, Data & Workflow",
        items: [
          ["Postman", SiPostman, "#ff6c37"],
          ["Swagger", SiSwagger, "#85ea2d"],
          ["Docker", SiDocker, "#2496ed"],
          ["SQL Developer", FaDatabase, "#f80000"],
          ["pgAdmin 4", SiPostgresql, "#4169e1"],
          ["phpMyAdmin", SiPhpmyadmin, "#a0a9d5"],
          ["Notion", SiNotion, "#f0f4ff"],
        ],
      },
    ],
  },
];

export const university: readonly ProjectCardData[] = [
  {
    num: "01",
    name: "Class Feedback Session",
    desc: "Presenting work and receiving feedback during a university classroom session.",
    type: "Academic Activity",
    year: "2026",
    color: COLORS.accent,
    img: classFeedbackImg,
    imgAlt: "University class feedback session",
  },
  {
    num: "02",
    name: "Kampot Field Trip",
    desc: "An educational journey exploring Kampot with university.",
    type: "Student Activity",
    color: COLORS.accent,
    img: kompotTripImg,
    imgAlt: "Sem Bunly and classmates on a university trip to Kompot",
  },
];

export const projectDemos: readonly ProjectCardData[] = [
  {
    num: "01",
    name: "Solar",
    desc: "A web platform for exploring solar.",
    type: "Live Demo",
    color: COLORS.accent,
    img: solarProjectImg,
    imgAlt: "Solar energy project website preview",
    link: "https://solar.sembunly.site/",
  },
  {
    num: "02",
    name: "Laravel KHQR Payment",
    desc: "A Laravel integration for KHQR payments.",
    type: "GitHub",
    color: COLORS.accent2,
    img: paymentProjectImg,
    imgAlt: "Laravel KHQR payment project preview",
    link: "https://github.com/sembunly/Laravel-KHQR-Payment",
  },
  {
    num: "03",
    name: "Novanews",
    desc: "A modern news platform covering the latest stories and global insights.",
    type: "Live Demo",
    color: COLORS.accent,
    img: novaNewsImg,
    imgAlt: "Novanews project preview",
    link: "https://news.sembunly.site/",
  },
];

export const socialLinks: readonly SocialLinkData[] = [
  {
    label: "GitHub",
    value: "@sembunly",
    href: "https://github.com/sembunly",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "in/sembunly",
    href: "https://www.linkedin.com/in/sembunly/",
    Icon: FaLinkedin,
  },
  {
    label: "Instagram",
    value: "@sem.bunli",
    href: "https://www.instagram.com/sem.bunli",
    Icon: FaInstagram,
  },
  {
    label: "Facebook",
    value: "Sem Bunly",
    href: "https://www.facebook.com/sem.bunlisem.14jan",
    Icon: FaFacebook,
  },
];

export const contacts: readonly ContactData[] = [
  {
    Icon: FaPhoneAlt,
    label: "Phone",
    value: "010 800 921",
    href: "tel:+85510800921",
  },
  {
    Icon: FaTelegramPlane,
    label: "Telegram",
    value: "@bunly_main",
    href: "https://t.me/bunly_main",
    target: "_blank",
  },
  {
    Icon: FaEnvelope,
    label: "Email",
    value: "sembunly2005@gmail.com",
    href: "mailto:sembunly2005@gmail.com",
    target: "_blank",
  },
  {
    label: "GitHub",
    value: "github.com/sembunly",
    href: "https://github.com/sembunly",
    target: "_blank",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sembunly",
    href: "https://www.linkedin.com/in/sembunly/",
    target: "_blank",
    Icon: FaLinkedin,
  },
  {
    label: "Instagram",
    value: "instagram.com/sem.bunli",
    href: "https://www.instagram.com/sem.bunli",
    target: "_blank",
    Icon: FaInstagram,
  },
  {
    label: "Facebook",
    value: "facebook.com/sem.bunlisem.14jan",
    href: "https://www.facebook.com/sem.bunlisem.14jan",
    target: "_blank",
    Icon: FaFacebook,
  },
  {
    label: "TikTok",
    value: "tiktok.com/@s.bunli.jan14",
    href: "https://www.tiktok.com/@s.bunli.jan14",
    target: "_blank",
    Icon: SiTiktok,
  },
];
