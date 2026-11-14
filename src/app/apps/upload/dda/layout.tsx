import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "GMA Upload Portal · DDA",
    template: "%s · GMA Upload Portal · DDA",
  },
  description:
    "Internal documentation for the DDA GMA Parent Upload Portal — admin workflows and technical reference.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DdaDocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
