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
  gp_manufacturing,
  geneia_health,
  ryder_logistics,
  comcast_service,
  initialLetterLogo,
} from "../assets";

const initialLetterIcon = initialLetterLogo;
const remainingLetters = "ajashekhar";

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
    title: "Lead Salesforce Developer",
    icon: web,
  },
  {
    title: "Salesforce CPQ Expert",
    icon: mobile,
  },
  {
    title: "MuleSoft Integrator",
    icon: backend,
  },
  {
    title: "AI & Analytics Specialist",
    icon: web,
  },
];

const technologies = [
  {
    name: "Salesforce CRM",
    icon: salesforce,
  },
  {
    name: "MuleSoft",
    icon: mulesoft,
  },
  {
    name: "Tableau CRM",
    icon: tableau,
  },
  {
    name: "Apex",
    icon: salesforce,
  },
  {
    name: "LWC",
    icon: salesforce,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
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
    name: "git",
    icon: git,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Lead Salesforce Developer",
    company_name: "Georgia-Pacific LLC",
    icon: gp_logo,
    iconBg: "#383E56",
    date: "Jan 2022 – Present",
    points: [
      "Led the development efforts of a cross-functional team of over 10 Salesforce professionals to build and optimize custom Salesforce CRM solutions.",
      "Implemented Salesforce Manufacturing Cloud, including tailored forecasting models and sales agreements using Apex, LWC, and SOQL.",
      "Automated complex pricing models with Salesforce CPQ, resulting in a 40% reduction in the quote-to-cash cycle.",
      "Integrated SAP ERP through MuleSoft using RESTful APIs for real-time data synchronization.",
      "Developed advanced analytics dashboards in Tableau CRM for strategic decision-making."
    ],
  },
  {
    title: "Senior Salesforce Lightning Developer",
    company_name: "Geneia",
    icon: geneia_logo,
    iconBg: "#E6DEDD",
    date: "April 2018 – Dec 2021",
    points: [
      "Implemented Salesforce Health Cloud and integrated EHR systems using MuleSoft and HL7 standards.",
      "Built a telehealth integration module using Twilio APIs for real-time video interactions.",
      "Created custom LWCs and dynamic page layouts to optimize healthcare professional workflows.",
      "Leveraged Salesforce Shield for encryption and compliance with HIPAA and GDPR regulations."
    ],
  },
  {
    title: "Salesforce Administrator/Developer",
    company_name: "Ryder",
    icon: ryder_logo,
    iconBg: "#383E56",
    date: "June 2017 – March 2018",
    points: [
      "Optimized fleet maintenance tracking with custom Apex triggers and LWCs.",
      "Integrated Salesforce with Transportation Management Systems (TMS) and SAP via MuleSoft.",
      "Developed custom CPQ solutions for logistics service pricing models.",
      "Implemented Service Cloud features like Omni-Channel and Email-to-Case."
    ],
  },
  {
    title: "Salesforce Administrator / Developer",
    company_name: "Comcast",
    icon: comcast_logo,
    iconBg: "#E6DEDD",
    date: "March 2016 - April 2017",
    points: [
      "Centralized customer interactions using Service Console and Omni-Channel routing.",
      "Developed customized Apex triggers and Visualforce pages for customer service agents.",
      "Integrated Salesforce with SAP and third-party tools like Jira and Outlook.",
      "Maintained >90% test coverage for Apex code customizations."
    ],
  },
  {
    title: "Salesforce Administrator/ Developer",
    company_name: "Cyber Best Tech",
    icon: salesforce,
    iconBg: "#383E56",
    date: "Jul 2014 – Dec 2015",
    points: [
      "Gathered business requirements and collaborated with stakeholders to align Salesforce solutions with organizational objectives.",
      "Participated in the end-to-end implementation of Salesforce Service Cloud, enhancing case management.",
      "Set up automated workflows, approval processes, and custom notifications to streamline operations."
    ]
  }
];

const projects = [
  {
    name: "Manufacturing CRM & CPQ",
    description:
      "A comprehensive CRM solution for Georgia-Pacific's manufacturing operations, featuring automated pricing models and SAP integration.",
    features: [
      "Custom forecasting models using Apex and LWC.",
      "CPQ automation for complex pricing structures.",
      "Real-time SAP ERP data synchronization via MuleSoft.",
      "Tableau CRM dashboards for predictive analytics."
    ],
    tags: [
      {
        name: "Salesforce",
        color: "blue-text-gradient",
      },
      {
        name: "MuleSoft",
        color: "green-text-gradient",
      },
      {
        name: "CPQ",
        color: "pink-text-gradient",
      },
      {
        name: "LWC",
        color: "orange-text-gradient",
      },
    ],
    image: gp_manufacturing,
    source_code_link: "#",
    live_link: "#",
  },
  {
    name: "Healthcare Analytics Hub",
    description:
      "A secure patient management and analytics platform implemented for Geneia, integrating EHR systems and telehealth capabilities.",
    features: [
      "Salesforce Health Cloud implementation.",
      "HL7/FHIR integration via MuleSoft.",
      "Telehealth module with Twilio APIs.",
      "HIPAA/GDPR compliance with Salesforce Shield."
    ],
    tags: [
      {
        name: "Health-Cloud",
        color: "blue-text-gradient",
      },
      {
        name: "Twilio",
        color: "green-text-gradient",
      },
      {
        name: "Shield",
        color: "pink-text-gradient",
      },
      {
        name: "Tableau-CRM",
        color: "orange-text-gradient",
      },
    ],
    image: geneia_health,
    source_code_link: "#",
    live_link: "#",
  },
  {
    name: "Fleet Logistics & Management",
    description:
      "A custom logistics dashboard for Ryder to optimize fleet maintenance and real-time shipment tracking.",
    features: [
      "Reusable LWCs for logistics dashboards.",
      "TMS integration using REST APIs.",
      "Automated fleet maintenance data synchronization.",
      "Custom CPQ for tailored service pricing."
    ],
    tags: [
      {
        name: "LWC",
        color: "blue-text-gradient",
      },
      {
        name: "Apex",
        color: "green-text-gradient",
      },
      {
        name: "TMS-API",
        color: "pink-text-gradient",
      },
      {
        name: "Service-Cloud",
        color: "orange-text-gradient",
      },
    ],
    image: ryder_logistics,
    source_code_link: "#",
    live_link: "#",
  },
  {
    name: "Comcast Service Console",
    description:
      "Centralized customer service console for Comcast agents, integrating multi-channel support and real-time analytics.",
    features: [
      "Service Console with Omni-Channel routing.",
      "Live Agent features for real-time resolution.",
      "SAP and Jira integrations via MuleSoft.",
      "Einstein Analytics for churn rate tracking."
    ],
    tags: [
      {
        name: "Service-Console",
        color: "blue-text-gradient",
      },
      {
        name: "Omni-Channel",
        color: "green-text-gradient",
      },
      {
        name: "Einstein-Analytics",
        color: "pink-text-gradient",
      },
    ],
    image: comcast_service,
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
