
export type Project = {
  title: string;
  cat: "Development" | "Design" | "QA";
  desc: string;
  tech: string[];
  img?: string;
  github?: string;
  demo?: string;
};

export const projectData: Project[] = [
  {
    title: "Employee Payroll System",
    cat: "Development",
    desc: "Optimized complex MySQL schemas for payroll management.",
    tech: ["Laravel", "MySQL"],
    img: "/abco.jpg",
    github: "https://github.com/miftikharul/TA-WebsiteAbco",
  },
  {
    title: "Project Based Learning",
    cat: "Development",
    desc: "This MBKM/Archive internship application based on a website was created by students of the Vocational Faculty of Brawijaya University.",
    tech: ["Laravel"],
    img: "/mbkm.png",
    github: "https://github.com/klvnd/PBL-web-MBKM-Arsip",
  },
  {
    title: "Project Based Learning E-Commerce Store",
    cat: "Development",
    desc: "Built a functional clothing store with core e-commerce features.",
    tech: ["JavaScript", "Laravel", "Figma"],
    img: "/smith.png",
    github: "https://github.com/miftikharul/web-tokoonline",
  },
  {
    title: "SG8 Group Internship",
    cat: "Development",
    desc: "Designed and implemented RESTful APIs using Laravel, supporting seamless data exchange.",
    tech: ["React.js", "Laravel"],
    img: "/sg8.jpeg",
    github: "https://github.com/sg8group/fe-sg8group",
  },
  {
    title: "LIBY UI/UX Design",
    cat: "Design",
    desc: "Created high-fidelity wireframes and mockups in Figma.",
    tech: ["Figma"],
    img: "/liby.png",
    github: "https://github.com/miftikharul/LIBY-UI-UX-Design",
  },
  {
    title: "Mendadak Outdoor E-Commerce",
    cat: "Development",
    desc: "Full-stack e-commerce application featuring product management, shopping cart, order processing, admin functionality, and shipping integration.",
    tech: ["Next.js", "React", "Express.js", "Prisma", "PostgreSQL"],
    img: "/mendadak.png",
    github: "https://github.com/miftikharul/Ecommerce-MendadakOutdoor",
  },

];
