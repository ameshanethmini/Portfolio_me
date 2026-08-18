import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page is not available on Amesha Rajapaksha's portfolio.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="not-found">
      <p>404</p>
      <h1>This page is not available.</h1>
      <Link href="/">Back to home</Link>
    </main>
  );
}
