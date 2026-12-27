import { renderToBuffer } from "@react-pdf/renderer";
import { ResumePdf } from "../../components/ResumePdf";
import { loadResume } from "../../data/loadResume";

export const dynamic = "force-static";

export async function GET() {
  const resume = loadResume();
  const buffer = await renderToBuffer(ResumePdf({ resume }));

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="resume.pdf"',
    },
  });
}
