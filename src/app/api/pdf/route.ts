import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { ResumePDF } from "components/Resume/ResumePDF";
import type { Resume } from "lib/redux/types";
import type { Settings } from "lib/redux/settingsSlice";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      resume?: Resume;
      settings?: Settings;
    };

    if (!body.resume || !body.settings) {
      return NextResponse.json(
        { error: "resume and settings payloads are required" },
        { status: 400 }
      );
    }

    const buffer = await renderToBuffer(
      <ResumePDF resume={body.resume} settings={body.settings} isPDF />
    );

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=resume.pdf",
        "Content-Length": buffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("PDF generation failed", error);
    return NextResponse.json({ error: "Unable to render PDF" }, { status: 500 });
  }
}
