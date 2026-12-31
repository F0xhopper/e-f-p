import { writeManual } from "../lib/manual";
import { getSections } from "../lib/projects";

// What curl gets in place of the page, see next.config.ts.
export const revalidate = 3600;

export async function GET() {
  return new Response(writeManual(await getSections()), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "x-robots-tag": "noindex",
    },
  });
}
