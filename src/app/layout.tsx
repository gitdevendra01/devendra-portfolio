import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Devendra Kushwah | AI & Full-Stack Developer",

  description:
    "Portfolio of Devendra Kushwah, an Artificial Intelligence and Robotics student at MITS Gwalior with experience in Python, machine learning, LLM evaluation and full-stack development.",

  keywords: [
    "Devendra Kushwah",
    "AI Developer",
    "Python Developer",
    "Machine Learning",
    "Full Stack Developer",
    "MITS Gwalior",
    "Generative AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}