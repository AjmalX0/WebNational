
import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  nextJs,
  redux,
  tailwind,
  angular,
  nodejs,
  mongodb,
  java,
  mysql,
  git,
  nickelfox,
  newgen,
  skillrisers,
  proximus,
  aptihealthWeb,
  aptihealthApp,
  zealWeb,
  zealApp,
  rollWeb,
  rollApp,
  linkedIn,
  github,
} from "../assets";

const navigationPaths = {
  home: "/",
  about: "about",
  venue: "venue",
  contact: "contact",
  conferencetracks: "conferencetracks",
};


export const navLinks = [
    {
      id: navigationPaths.about,
      title: "Call For Papers",
    },
    {
      id: navigationPaths.conferencetracks,
      title: " Conference Tracks",
    },
    {
      id: navigationPaths.venue,
      title: " Venue",
    },
    {
      id: navigationPaths.contact,
      title: "Contact",
    },
    {
      id: "registration",
      title: "Registration",
    },
  ];

const services = [
  {
    title: "Cutting-edge research presentations",
    icon: web,
  },
  {
    title: "Networking opportunities",
    icon: mobile,
  },
  {
    title: "Workshops and panel discussions",
    icon: backend,
  },
  {
    title: "Industry-academia collaborations",
    icon: creator,
  },
];

const experiences = [
  {
    title: "Cyber Physical Systems and Intelligent Automation",
    icon: nickelfox,
    iconBg: "#E6DEDD",
    date: "Track I",
    points: [
      "Internet of Things (IoT)",
      "Edge Computing",
      "Smart Automation",
      "Smart Manufacturing",
      "Autonomous Vehicles",
    ],
  },
  {
    title: "Computational Intelligence",
    icon: skillrisers,
    iconBg: "#E6DEDD",
    date: "Track II",
    points: [
      "AI & ML",
      "Quantum Computing",
      "Computer Vision",
      "Data Science",
      "Fuzzy Logic",
      "Evolutionary Computation",
      "Information Security",
    ],
  },
  {
    title: "Cyber Security, Forensics and Resilient Computing",
    icon: newgen,
    iconBg: "#E6DEDD",
    date: "Track III",
    points: [
      "Cyber Security and Privacy",
      "Digital Forensics and Incident Response",
      "Network and Cloud Forensics",
      "Blockchain Technology and Security",
      "AI-Driven Security and Malware Analysis",
      "Cyber-Physical Systems Security and Resilient Computing",
    ],
  },
  {
    title: "Intelligent Sustainable Energy Systems and Storage Technologies",
    icon: proximus,
    iconBg: "#E6DEDD",
    date: "Track IV",
    points: [
      "Sustainable and Resilient Energy Systems",
      "Advanced Energy Storage Technologies",
      "Intelligent Battery Management Systems in EVs",
    ],
  },
];

const projects = [
  {
    name: "Zeal Web",
    description:
      "The Zeal website elevates the experience of enjoying activities with trusted friends, fostering connections and making every interaction exciting.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "firebase",
        color: "pink-text-gradient",
      },
    ],
    image: zealWeb,
    hosted_link: "https://getzeal.co/",
  },
];

const personalInfo = {
  name: "NCICPS 27",
  fullName: "NCICPS 27",
  email: "raishridhar619@gmail.com",
  role: "Software Developer",
  about: `NCICPS'27 invites full paper submissions in various tracks. All accepted papers will be published in the conference proceedings, and selected papers will be published in a Scopus Indexed Journal, subject to the standards prescribed by the publisher (APC applies).

We welcome innovative research, case studies, and practical applications in the fields of Cyber Physical Systems and Intelligent Automation, Computational Intelligence, Cyber Security, Forensics and Resilient Computing, and Intelligent Sustainable Energy Systems and Storage Technologies.`,
  projectsIntro: `The 4th National Conference on Intelligent Cyber Physical Systems (NCICPS'27) is a premier gathering of researchers, practitioners, and innovators in the field of cyber-physical systems and their intelligent applications.

Join us in shaping the future of intelligent systems and their impact on our interconnected world.`,
};

const publicUrls = {
  resume:
    "https://drive.google.com/file/d/1hk62mEf_nv5BxKVmXPzGSqACcwOBy5vw/view",
  socialProfiles: {
    linkedin: {
      title: "linkedin",
      link: "https://www.linkedin.com/in/",
      icon: linkedIn,
    },
    github: {
      title: "github",
      link: "https://github.com/",
      icon: github,
    },
  },
};

export {
  services,
  experiences,
  projects,
  navigationPaths,
  personalInfo,
  publicUrls,
};
