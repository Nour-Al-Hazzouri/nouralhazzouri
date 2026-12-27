import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { IndexPill, NotFound } from "@nour/ui";
import { loadResume, parseResume } from "../../apps/resume/src/data/loadResume";
import { resumeSchema, type Resume } from "../../apps/resume/src/data/schema";

function cloneResume(): Record<string, unknown> {
  return JSON.parse(JSON.stringify(loadResume())) as Record<string, unknown>;
}

describe("resume.json and Zod schema", () => {
  test("valid resume.json passes loadResume() and resumeSchema", () => {
    const resume = loadResume();
    expect(resume.basics.name).toBe("Nour Al Hazzouri");
    expect(resumeSchema.safeParse(resume).success).toBe(true);
    expect(resume.work.length).toBeGreaterThan(0);
    expect(resume.education.length).toBeGreaterThan(0);
    expect(resume.skills.length).toBeGreaterThan(0);
    expect(resume.certificates.length).toBeGreaterThan(0);
    expect(resume.languages.length).toBeGreaterThan(0);
    expect(resume.volunteer.length).toBeGreaterThan(0);
    expect(resume.projects).toHaveLength(3);
  });

  test("resume.json omits open FILL fields and never contains private fields", () => {
    const resume = loadResume();
    expect("phone" in resume.basics).toBe(false);
    expect("address" in resume.basics.location).toBe(false);
    expect("postalCode" in resume.basics.location).toBe(false);

    const thirdInternship = resume.certificates.find((c) =>
      c.name.includes("Third Internship"),
    );
    const claudeCourse = resume.certificates.find((c) =>
      c.name.includes("Claude Code"),
    );
    const ambassadorCert = resume.certificates.find((c) =>
      c.name.includes("Ambassador Program"),
    );
    expect(thirdInternship?.url).toBeUndefined();
    expect(claudeCourse?.url).toBeUndefined();
    expect(ambassadorCert?.url).toBe("https://lnkd.in/p/dxM-YzJ9");

    const ambassador = resume.volunteer.find((v) => v.position === "Ambassador");
    expect(ambassador?.summary).toContain("Champion");
    expect(resume.volunteer.some((v) => v.position === "Champion")).toBe(false);
    expect(resume.languages.every((l) => l.inPdf === false)).toBe(true);
    expect(
      resume.certificates.find((c) => c.name.includes("AI Foundations"))?.issuer,
    ).toBe("Coursera (IBM)");
  });

  test.each([
    ["non-empty string", "+96100000000"],
    ["empty string", ""],
    ["null", null],
    ["undefined", undefined],
  ])("privacy gate rejects basics.phone when %s", (_label, value) => {
    const data = cloneResume();
    (data.basics as Record<string, unknown>).phone = value;
    const result = resumeSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  test.each([
    ["address", "123 Main St"],
    ["address", ""],
    ["address", null],
    ["address", undefined],
    ["postalCode", "1300"],
    ["postalCode", ""],
    ["postalCode", null],
    ["postalCode", undefined],
  ])(
    "privacy gate rejects basics.location.%s (%j)",
    (key, value) => {
      const data = cloneResume();
      const location = (data.basics as Record<string, unknown>)
        .location as Record<string, unknown>;
      location[key] = value;
      const result = resumeSchema.safeParse(data);
      expect(result.success).toBe(false);
    },
  );

  test.each(["2025", "2025-1", "2025-00", "2025-13", "2025-01-15", "Jan 2025"])(
    "rejects non-YYYY-MM date %j on work.startDate",
    (badDate) => {
      const data = cloneResume();
      const work = data.work as Array<Record<string, unknown>>;
      work[0].startDate = badDate;
      expect(() => parseResume(data)).toThrow();
    },
  );

  test.each(["2025", "2025-13", "2025-01-01"])(
    "rejects non-YYYY-MM date %j on work.endDate and certificates.date",
    (badDate) => {
      const workData = cloneResume();
      (workData.work as Array<Record<string, unknown>>)[0].endDate = badDate;
      expect(resumeSchema.safeParse(workData).success).toBe(false);

      const certData = cloneResume();
      (certData.certificates as Array<Record<string, unknown>>)[0].date =
        badDate;
      expect(resumeSchema.safeParse(certData).success).toBe(false);
    },
  );

  test("accepts empty string endDate (ongoing) and omitted endDate", () => {
    const ongoing = cloneResume();
    (ongoing.work as Array<Record<string, unknown>>)[0].endDate = "";
    expect(resumeSchema.safeParse(ongoing).success).toBe(true);

    const omitted = cloneResume();
    delete (omitted.work as Array<Record<string, unknown>>)[0].endDate;
    expect(resumeSchema.safeParse(omitted).success).toBe(true);
  });

  test("validates meta.lastModified as YYYY-MM or YYYY-MM-DD only", () => {
    const monthOnly = cloneResume();
    (monthOnly.meta as Record<string, unknown>).lastModified = "2026-12";
    expect(resumeSchema.safeParse(monthOnly).success).toBe(true);

    const fullDate = cloneResume();
    (fullDate.meta as Record<string, unknown>).lastModified = "2026-12-27";
    expect(resumeSchema.safeParse(fullDate).success).toBe(true);

    const invalid = cloneResume();
    (invalid.meta as Record<string, unknown>).lastModified = "27-12-2026";
    expect(resumeSchema.safeParse(invalid).success).toBe(false);
  });

  test("rejects invalid aiLevel on work and projects", () => {
    const badWork = cloneResume();
    (badWork.work as Array<Record<string, unknown>>)[0].aiLevel = "mostly";
    expect(resumeSchema.safeParse(badWork).success).toBe(false);

    const badProject = cloneResume();
    (badProject.projects as Array<Record<string, unknown>>)[0].aiLevel = "ai";
    expect(resumeSchema.safeParse(badProject).success).toBe(false);
  });

  test.each(["expert", "", null, undefined])(
    "rejects skills[].level (%j)",
    (level) => {
      const data = cloneResume();
      (data.skills as Array<Record<string, unknown>>)[0].level = level;
      expect(resumeSchema.safeParse(data).success).toBe(false);
    },
  );

  test("rejects invalid email, profile URL, and countryCode length", () => {
    const badEmail = cloneResume();
    (badEmail.basics as Record<string, unknown>).email = "not-an-email";
    expect(resumeSchema.safeParse(badEmail).success).toBe(false);

    const badUrl = cloneResume();
    const profiles = (badUrl.basics as Record<string, unknown>)
      .profiles as Array<Record<string, unknown>>;
    profiles[0].url = "linkedin.com/in/no-protocol";
    expect(resumeSchema.safeParse(badUrl).success).toBe(false);

    const badCountry = cloneResume();
    const loc = (badCountry.basics as Record<string, unknown>)
      .location as Record<string, unknown>;
    loc.countryCode = "LEB";
    expect(resumeSchema.safeParse(badCountry).success).toBe(false);
  });

  test("inPdf flags exclude non-web-dev entries and secondary certificates", () => {
    const resume: Resume = loadResume();
    const pdfWork = resume.work.filter((w) => w.inPdf !== false);
    const pdfSkills = resume.skills.filter((s) => s.inPdf !== false);
    const pdfCerts = resume.certificates.filter((c) => c.inPdf !== false);
    const pdfVolunteer = resume.volunteer.filter((v) => v.inPdf !== false);

    expect(pdfWork.some((w) => w.position === "PC Technician")).toBe(false);
    expect(pdfSkills.some((s) => s.name === "IT support")).toBe(false);
    expect(pdfCerts.some((c) => c.name.includes("AI Foundations"))).toBe(
      false,
    );
    expect(pdfCerts.some((c) => c.name.includes("Web Design"))).toBe(false);
    expect(pdfCerts.some((c) => c.name.includes("Ambassador Program"))).toBe(
      false,
    );
    expect(pdfVolunteer.some((v) => v.position === "Champion")).toBe(false);
  });
});

describe("Shared UI components used by resume", () => {
  test("NotFound renders themed 404 markup with customizable copy and link", () => {
    const html = renderToStaticMarkup(
      React.createElement(NotFound, { linkLabel: "Back to resume" }),
    );
    expect(html).toContain("404");
    expect(html).toContain("oops, wrong turn");
    expect(html).toContain("Page not found");
    expect(html).toContain("Back to resume");
    expect(html).toContain('href="/"');
    expect(html).toContain('aria-hidden="true"');
  });

  test("IndexPill constrains height and enables overscroll containment", () => {
    const html = renderToStaticMarkup(
      React.createElement(IndexPill, {
        sections: [{ id: "top", label: "Top" }],
        activeId: "top",
        open: true,
        onOpenChange: () => {},
      }),
    );
    expect(html).toContain("overflow-y-auto");
    expect(html).toContain("overscroll-contain");
    expect(html).toContain("max-h-");
    expect(html).toContain('aria-expanded="true"');
  });
});
