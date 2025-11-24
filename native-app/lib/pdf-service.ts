import type { Resume } from "../../src/app/lib/redux/types";
import type { Settings } from "../../src/app/lib/redux/settingsSlice";

const DEFAULT_BASE_URL = "http://localhost:3000";

export type PdfResponse = {
  byteLength: number;
};

export const requestPdf = async (resume: Resume, settings: Settings) => {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL || DEFAULT_BASE_URL;
  const response = await fetch(`${baseUrl}/api/pdf`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ resume, settings }),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Unable to generate PDF");
  }

  const buffer = await response.arrayBuffer();
  return { byteLength: buffer.byteLength } as PdfResponse;
};
