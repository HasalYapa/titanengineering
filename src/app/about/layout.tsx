import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | TITAN Engineering",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
