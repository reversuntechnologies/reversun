export const SITE_URL = "https://www.reversun.com";
export const EMAIL = "info@reversun.com";
export const MSME_NUMBER = "UDYAM-TN-02-0517264";

export const serviceGroups = [
  {
    title: "Build",
    slug: "software-development",
    services: [
      {
        name: "Web & App Development",
        summary: "Websites, web apps and mobile apps, from the first design to launch.",
      },
      {
        name: "Custom Business Software",
        summary: "Billing, stock, staff or customer systems made for the way you work.",
      },
      {
        name: "Online Stores",
        summary: "Shops with products, orders and online payment.",
      },
      {
        name: "Game Development",
        summary: "Games for web and mobile, like our own Token Budget.",
      },
    ],
  },
  {
    title: "Plan and design",
    slug: "ui-ux-design",
    services: [
      {
        name: "UI/UX Design",
        summary: "Screens that are clear and easy to use, designed before any code is written.",
      },
      {
        name: "Website Redesign",
        summary: "A clear, modern look for a website that feels old or confusing.",
      },
      {
        name: "First Version for Startups",
        summary: "A small first version of your idea, so you can test it with real users.",
      },
      {
        name: "System Design",
        summary: "Planning how a new system should be built, or finding out why an existing one is slow.",
      },
    ],
  },
  {
    title: "AI and data",
    slug: "ai-automation",
    services: [
      {
        name: "AI & Automation",
        summary: "Tools that take over repeated work, or answer questions from your own documents.",
      },
      {
        name: "AI Chatbots",
        summary: "Assistants for your website or app that answer your customers' questions.",
      },
      {
        name: "Document Processing",
        summary: "Reading bills, forms and PDFs, and entering the data for you.",
      },
      {
        name: "Dashboards & Reports",
        summary: "Your data in clear charts, with reports that make themselves.",
      },
    ],
  },
  {
    title: "Connect and run",
    slug: "cloud-integration",
    services: [
      {
        name: "Cloud Management",
        summary: "Setting up and looking after the servers, databases and backups your software runs on.",
      },
      {
        name: "Software Integration",
        summary: "Connecting your systems so they share data, such as an app and an ERP.",
      },
      {
        name: "WhatsApp Automation",
        summary: "Automatic replies, reminders and order updates on WhatsApp.",
      },
      {
        name: "Maintenance & Support",
        summary: "Fixing problems and keeping your software updated after launch.",
      },
    ],
  },
  {
    title: "Improve and train",
    slug: "testing-training",
    services: [
      {
        name: "Software Testing",
        summary: "Finding the bugs in your app or website before your customers do.",
      },
      {
        name: "Security Checks",
        summary: "Looking for weak points in your app or website, and fixing them.",
      },
      {
        name: "SEO & Website Speed",
        summary: "Making your website faster and easier to find on Google.",
      },
      {
        name: "Training & Workshops",
        summary: "Classes for colleges and teams on quantum computing, AI and app building.",
      },
    ],
  },
];

export const services = serviceGroups.flatMap((group) => group.services);
