import type { Metadata } from "next";
import { RESUME_LAST_UPDATED } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of Isaac Velez. Last updated ${RESUME_LAST_UPDATED}.`,
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "website",
    url: "/resume",
    title: "Résumé of Isaac Velez",
    description: `Résumé of Isaac Velez. Last updated ${RESUME_LAST_UPDATED}.`,
  },
};

const file = "/Velez_Isaac_Resume_Website.pdf";

export default function Resume() {
  return (
    <div className="page pb-24">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 pt-12 sm:pt-20">
        <h1 className="title">My résumé</h1>
        <p className="text-lg">
          <a href={file} download className="link">Download the PDF</a>
          <span className="mt-2 block text-sm text-slate-500 dark:text-slate-400">Last updated {RESUME_LAST_UPDATED}</span>
        </p>
      </div>
      <object data={file} type="application/pdf" className="h-[85vh] rounded-md w-full bg-slate-100 dark:bg-slate-900" aria-label="Isaac Velez's résumé">
        <p className="p-10">Your browser can&apos;t show the PDF here. <a href={file} className="link">Open it directly</a></p>
      </object>
    </div>
  );
}
