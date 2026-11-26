import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzhinweise · Lisichka",
  description: "Privacy notice for the Lisichka attendance app",
};

export default function PrivacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
