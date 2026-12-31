// What each service includes, and when a customer does not need it. Shown on the five service pages.
export const serviceDetails: Record<string, { get: string[]; skip: string }> = {
  "Web & App Development": {
    get: [
      "A design you agree to before we start building",
      "A website, a web app or a phone app, joined to one system if you need more than one",
      "The working software, its documentation and help with the launch",
    ],
    skip: "If people only need to read about you, start with a website. An app makes sense when they come back often.",
  },
  "Custom Business Software": {
    get: [
      "Screens that follow your own steps, not a general menu",
      "A login for each role, so staff see only what they need",
      "Reports from the same data, with no copying between sheets",
    ],
    skip: "If a ready-made tool already does most of the job, use it. Custom software pays off when you keep working around the tool you have.",
  },
  "Online Stores": {
    get: [
      "Product pages, a cart, orders and online payment",
      "An admin screen where you change products and prices yourself",
      "Order updates for your customers",
    ],
    skip: "If you sell a few items a month, a marketplace or a simple payment link may be enough to start.",
  },
  "Game Development": {
    get: [
      "A small playable version first, because you cannot judge fun on paper",
      "A game for the web or for phones",
      "Play with friends online, if the game needs it",
    ],
    skip: "If you need a quiz for one event, a ready-made quiz tool costs less. To see our own work, play Token Budget.",
  },
  "UI/UX Design": {
    get: [
      "The most important screens drawn first",
      "A version you can click through on your phone",
      "One set of colours, text sizes and buttons, ready for developers",
    ],
    skip: "If only one screen confuses people, ask us to fix that screen, not the whole app.",
  },
  "Website Redesign": {
    get: [
      "A review of what is unclear, slow or broken today",
      "New pages that say what you do in the first line",
      "Old page addresses sent to the new ones, so links and search visits are not lost",
    ],
    skip: "If your pages are clear but nobody finds them, you need search work, not a new design.",
  },
  "First Version for Startups": {
    get: [
      "One main task done well, not ten half done",
      "A working product that real users can try",
      "A list of what to build next, based on what those users did",
    ],
    skip: "If you have not talked to ten possible customers yet, do that first. It costs nothing.",
  },
  "System Design": {
    get: [
      "A plan in plain language: the parts, the data and how they connect",
      "For a slow system, the cause, with measurements",
      "The options, with the cost and the weak side of each one",
    ],
    skip: "A small website does not need this. It matters when many people or branches share the same data.",
  },
  "AI & Automation": {
    get: [
      "A look at which repeated task costs you the most time",
      "A tool that does it, with a person checking the results that matter",
      "Search and answers from your own documents",
    ],
    skip: "If the task takes ten minutes a week, leave it as it is. Automation pays off on work you do every day.",
  },
  "AI Chatbots": {
    get: [
      "Answers taken from your own pages and documents",
      "A way to reach a person when the chatbot does not know",
      "A list of what people ask, so you can improve your pages",
    ],
    skip: "If customers ask the same five questions, one good page of answers may be enough.",
  },
  "Document Processing": {
    get: [
      "Bills, forms and PDFs read into a table or into your system",
      "A check screen for anything the tool is not sure about",
      "Files named and sorted the same way every time",
    ],
    skip: "If your data already comes in Excel files, you need a simple import, not AI.",
  },
  "Dashboards & Reports": {
    get: [
      "The few numbers that matter, on one page",
      "Reports that are made and sent on the day you choose",
      "Data joined from the different places you keep it",
    ],
    skip: "If you have one sheet and one reader, a chart inside that sheet is enough.",
  },
  "Cloud Management": {
    get: [
      "Your software moved to the cloud, or a new cloud set up",
      "Backups, and a test that they can really be restored",
      "An alert when something stops working",
    ],
    skip: "A simple website on a managed host usually needs no extra cloud care.",
  },
  "Software Integration": {
    get: [
      "A check of how each system can share its data",
      "A connection that sends the data by itself",
      "A record of what was sent and what failed",
    ],
    skip: "If you move the data once a year, a file export costs less.",
  },
  "WhatsApp Automation": {
    get: [
      "Replies to the questions people ask most",
      "Reminders and order updates",
      "Set up on WhatsApp's official service for businesses",
    ],
    skip: "If you get a few messages a day, the free WhatsApp Business app is enough.",
  },
  "Maintenance & Support": {
    get: [
      "Fixes when something breaks",
      "Updates, including security updates",
      "Small changes as your work changes",
    ],
    skip: "If your software came with a support contract, use that first.",
  },
  "Software Testing": {
    get: [
      "A list of bugs, with the steps to repeat each one",
      "Tests on real phones and browsers",
      "A second check after the bugs are fixed",
    ],
    skip: "If the design still changes every week, wait. Test when the main screens are settled.",
  },
  "Security Checks": {
    get: [
      "A check of logins, permissions and how data is stored",
      "The problems we find, with the serious ones first",
      "Help to fix them",
    ],
    skip: "This is a review by our developers. If a law or a customer asks for a certified audit, you need a certified auditor.",
  },
  "SEO & Website Speed": {
    get: [
      "Page speed measured, then improved",
      "Clear titles, descriptions and search data",
      "Broken links and missing pages fixed",
    ],
    skip: "If someone promises you first place on Google, be careful. Nobody can promise that, and we don't.",
  },
  "Training & Workshops": {
    get: [
      "Classes on quantum computing, AI or app building",
      "Practice in every class, with QuanBit for quantum computing",
      "Lessons matched to the level of the group",
    ],
    skip: "If you want to learn quantum computing alone, you can start on quanbit.tech without us.",
  },
};
