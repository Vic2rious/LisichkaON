import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nutzungsbedingungen · Lisichka",
  description: "Terms of use for the Lisichka attendance app",
};

export default function TermsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
