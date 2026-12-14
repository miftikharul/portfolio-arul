
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Arul | Full-Stack Developer, Frontend Developer & QA",
    template: "%s | Arul Portfolio",
  },

  description:
    "Personal portfolio of Arul, showcasing full-stack development, frontend development, software quality assurance, test automation, web applications, technical projects, and professional skills.",

  keywords: [
    "Arul",
    "Full-Stack Developer",
    "Frontend Developer",
    "Software Quality Assurance",
    "QA Engineer",
    "Software Tester",
    "Automation Testing",
    "Manual Testing",
    "Playwright",
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Laravel",
    "Vue.js",
    "PostgreSQL",
    "Prisma ORM",
    "Tailwind CSS",
    "Web Development",
    "Git",
    "GitHub",
    "Portfolio",
  ],

  authors: [
    {
      name: "Arul",
    },
  ],

  openGraph: {
    title: "Arul | Full-Stack Developer, Frontend Developer & QA",
    description:
      "Explore my portfolio featuring full-stack and frontend development projects, software testing experience, technical skills, and certifications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
