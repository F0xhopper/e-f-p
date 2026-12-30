import { Cathedral } from "./components/Ascii";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="term mx-auto max-w-[100ch] px-[2ch] py-12 text-fg">
      <h1 className="font-bold">Not found</h1>
      <p className="mt-6">
        That page doesn&apos;t exist. Everything is on{" "}
        <Link href="/">the home page</Link>.
      </p>
      <div className="mt-12">
        <Cathedral />
      </div>
    </main>
  );
}
