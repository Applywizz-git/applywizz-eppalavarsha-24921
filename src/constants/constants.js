import {
  mobile,
  backend,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  carrent,
  jobit,
  inkSync,
  tracker,
  threejs,
  nextjs,
  express,
  java,
  salesforce,
  mulesoft,
  tableau,
  gp_logo,
  geneia_logo,
  ryder_logo,
  comcast_logo,
  initialLetterLogo,
  banking_platform,
  financial_dashboard,
  jwt,
  postgresql,
  shopify,
  tesla,
  meta,
  starbucks,
} from "../assets";

const initialLetterIcon = initialLetterLogo;
const remainingLetters = "arsha Eppala";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Java Developer",
    icon: web,
  },
  {
    title: "Full Stack Engineer",
    icon: mobile,
  },
  {
    title: "Microservices Architect",
    icon: backend,
  },
  {
    title: "Digital Content (AEM) Developer",
    icon: web,
  },
];

const technologies = [
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Spring Boot",
    icon: backend,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "AEM / DCC Developer",
    company_name: "Comcast",
    icon: comcast_logo,
    iconBg: "#383E56",
    date: "Sep 2025 - Present",
    points: [
      "Engineered backend services using Java, Spring Boot, and REST APIs to manage media asset workflows within Adobe Experience Manager (AEM) DAM.",
      "Built reusable digital content components with Apache Sling, OSGi, HTL (Sightly), HTML5, CSS3, and JavaScript.",
      "Integrated React.js and TypeScript frontend modules with backend services using Spring Boot REST APIs.",
      "Optimized high-traffic media delivery by configuring Akamai CDN caching strategies and Redis distributed caching.",
      "Containerized Java microservices using Docker and Kubernetes to support scalable media processing services.",
    ],
  },
  {
    title: "Java Developer",
    company_name: "Bluestone IT Solutions",
    icon: shopify,
    iconBg: "#E6DEDD",
    date: "Feb 2024 - Aug 2025",
    points: [
      "Engineered backend microservices using Java, Spring Boot, and REST APIs to support enterprise digital platforms.",
      "Developed reusable backend modules with Spring Data JPA, Hibernate, and SQL Server to optimize data access layers.",
      "Implemented Adobe Experience Manager (AEM) components using Apache Sling, OSGi, and HTL.",
      "Integrated distributed caching using Redis with Spring Boot services to store frequently accessed session data.",
    ],
  },
  {
    title: "Java Developer",
    company_name: "Wells Fargo",
    icon: tesla,
    iconBg: "#383E56",
    date: "Jun 2023 - Jan 2024",
    points: [
      "Developed secure backend APIs using Java, Spring Boot, and REST APIs to handle customer account and transaction requests.",
      "Strengthened financial service security by configuring Spring Security with OAuth2 and JWT authentication.",
      "Optimized database interaction layers using Spring Data JPA and Hibernate with SQL Server and MySQL.",
      "Built scalable backend modules using Java and Microservices Architecture with Spring Boot.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Intel",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Jul 2019 – Jul 2021",
    points: [
      "Designed backend services using Java and REST APIs to capture and process device telemetry data stored in MySQL.",
      "Implemented inter-service communication using JSON-based REST APIs, enabling monitoring applications to exchange device status information.",
      "Optimized database operations through SQL query tuning on MySQL, improving execution efficiency for device activity queries.",
      "Developed internal monitoring dashboards using HTML5, CSS3, and JavaScript.",
    ],
  },
];

const projects = [
  {
    name: "Enterprise Microservices Banking Platform",
    description:
      "A scalable microservices-based banking platform built to manage accounts, transactions, and payments with high throughput.",
    features: [
      "Developed backend microservices using Java and Spring Boot for account and transaction management.",
      "Implemented asynchronous communication using Apache Kafka for reliable event streaming.",
      "Containerized services with Docker and Kubernetes for scalable cloud deployment.",
      "Integrated Redis caching to reduce API response latency by 30%.",
    ],
    tags: [
      {
        name: "Spring Boot",
        color: "blue-text-gradient",
      },
      {
        name: "Kafka",
        color: "green-text-gradient",
      },
      {
        name: "Kubernetes",
        color: "pink-text-gradient",
      },
      {
        name: "Java",
        color: "orange-text-gradient",
      },
    ],
    image: banking_platform,
    source_code_link: "#",
    live_link: "#",
  },
  {
    name: "Financial Data Analytics Dashboard",
    description:
      "A real-time analytics dashboard for visualizing financial metrics and operational insights for internal business teams.",
    features: [
      "Built backend data ingestion services using Python-based REST APIs.",
      "Developed interactive dashboards using HTML5, CSS3, and JavaScript.",
      "Implemented data validation and aggregation scripts using Python and SQL.",
      "Improved accuracy of reporting datasets and reduced inconsistencies by 25%.",
    ],
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "SQL",
        color: "green-text-gradient",
      },
      {
        name: "Data Mining",
        color: "pink-text-gradient",
      },
    ],
    image: financial_dashboard,
    source_code_link: "#",
    live_link: "#",
  },
];

const testimonials = [];

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  initialLetterIcon,
  remainingLetters,
};
