import React from "react";
import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";

export const dynamic = "force-static";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: "Helvetica",
  },
  heading: {
    fontSize: 20,
    marginBottom: 8,
  },
  section: {
    marginTop: 14,
  },
  sectionTitle: {
    fontSize: 13,
    marginBottom: 4,
  },
});

function ResumeSpikePdf() {
  return React.createElement(
    Document,
    { title: "Nour Al Hazzouri - PDF Spike" },
    React.createElement(
      Page,
      { size: "A4", style: styles.page },
      React.createElement(
        View,
        null,
        React.createElement(
          Text,
          { style: styles.heading },
          "Nour Al Hazzouri",
        ),
        React.createElement(
          Text,
          null,
          "Software Developer - Tripoli, North Lebanon",
        ),
      ),
      React.createElement(
        View,
        { style: styles.section },
        React.createElement(Text, { style: styles.sectionTitle }, "Summary"),
        React.createElement(
          Text,
          null,
          "Minimal single-column PDF spike to verify static build output and text extraction order.",
        ),
      ),
      React.createElement(
        View,
        { style: styles.section },
        React.createElement(Text, { style: styles.sectionTitle }, "Experience"),
        React.createElement(
          Text,
          null,
          "Example Role - Example Organization (2025 - Present)",
        ),
        React.createElement(
          Text,
          null,
          "- First bullet point in reading order.",
        ),
        React.createElement(
          Text,
          null,
          "- Second bullet point in reading order.",
        ),
      ),
      React.createElement(
        View,
        { style: styles.section },
        React.createElement(Text, { style: styles.sectionTitle }, "Skills"),
        React.createElement(Text, null, "TypeScript, Next.js, React, Node.js"),
      ),
    ),
  );
}

export async function GET() {
  const buffer = await renderToBuffer(React.createElement(ResumeSpikePdf));

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="resume.pdf"',
    },
  });
}
