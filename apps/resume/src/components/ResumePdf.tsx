import React from "react";
import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import type { AiLevel, Resume } from "../data/schema";

const AI_LEVEL_LABELS: Record<Exclude<AiLevel, "none">, string> = {
  partial: "Hand-built with AI help",
  full: "AI-built from my specification",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingBottom: 28,
    paddingHorizontal: 40,
    fontSize: 9.5,
    fontFamily: "Helvetica",
    lineHeight: 1.38,
    color: "#111111",
  },
  header: {
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
    paddingBottom: 8,
  },
  name: {
    fontSize: 19,
    fontFamily: "Helvetica-Bold",
    lineHeight: 1.15,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 10,
    color: "#444444",
    marginBottom: 5,
  },
  contactLine: {
    fontSize: 8.5,
    color: "#333333",
  },
  link: {
    color: "#111111",
    textDecoration: "underline",
  },
  section: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.4,
    borderBottomWidth: 0.75,
    borderBottomColor: "#dddddd",
    paddingBottom: 2,
    marginBottom: 5,
  },
  entry: {
    marginBottom: 6,
  },
  entryTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
  },
  entryMeta: {
    fontSize: 8.5,
    color: "#444444",
    marginBottom: 2,
  },
  bullet: {
    marginLeft: 10,
    marginBottom: 1.5,
  },
  skillRow: {
    marginBottom: 3,
  },
  skillLabel: {
    fontFamily: "Helvetica-Bold",
  },
  compactLine: {
    marginBottom: 3,
  },
});

function formatRange(startDate?: string, endDate?: string): string {
  if (!startDate && !endDate) return "";
  if (startDate && (!endDate || endDate === "")) return `${startDate} - Present`;
  if (!startDate) return endDate ?? "";
  return startDate === endDate ? startDate : `${startDate} - ${endDate}`;
}

export function ResumePdf({ resume }: { resume: Resume }) {
  const { basics, meta } = resume;

  const work = resume.work.filter((item) => item.inPdf !== false);
  const education = resume.education.filter((item) => item.inPdf !== false);
  const skills = resume.skills.filter((item) => item.inPdf !== false);
  const certificates = resume.certificates.filter(
    (item) => item.inPdf !== false,
  );
  const languages = resume.languages.filter((item) => item.inPdf !== false);
  const volunteer = resume.volunteer.filter((item) => item.inPdf !== false);
  const projects = resume.projects.filter((item) => item.inPdf !== false);

  const locationText = [basics.location.city, basics.location.region, "Lebanon"]
    .filter(Boolean)
    .join(", ");

  return (
    <Document
      title={`${basics.name} - Resume`}
      author={basics.name}
      subject={`Resume (${meta.lastModified})`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{basics.name}</Text>
          <Text style={styles.subtitle}>
            {basics.label} - {locationText}
          </Text>
          <Text style={styles.contactLine}>
            <Link src={`mailto:${basics.email}`} style={styles.link}>
              {basics.email}
            </Link>
            {basics.profiles.map((profile) => (
              <React.Fragment key={profile.network}>
                {" | "}
                <Link src={profile.url} style={styles.link}>
                  {profile.network}
                </Link>
              </React.Fragment>
            ))}
            {" | "}
            <Link src="https://nouralhazzouri.com" style={styles.link}>
              Portfolio
            </Link>
          </Text>
        </View>

        {basics.summary ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text>{basics.summary}</Text>
          </View>
        ) : null}

        {work.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {work.map((entry, index) => {
              const dates = formatRange(entry.startDate, entry.endDate);
              const metaParts = [entry.name, entry.location, dates];
              if (entry.aiLevel !== "none") {
                metaParts.push(AI_LEVEL_LABELS[entry.aiLevel]);
              }

              return (
                <View
                  key={`${entry.name}-${entry.position}-${index}`}
                  style={styles.entry}
                >
                  <Text style={styles.entryTitle}>{entry.position}</Text>
                  <Text style={styles.entryMeta}>
                    {metaParts.filter(Boolean).join(" | ")}
                  </Text>
                  {entry.highlights?.map((bullet) => (
                    <Text key={bullet} style={styles.bullet}>
                      - {bullet}
                    </Text>
                  ))}
                </View>
              );
            })}
          </View>
        ) : null}

        {education.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((entry) => {
              const dates = formatRange(entry.startDate, entry.endDate);
              return (
                <View
                  key={`${entry.institution}-${entry.studyType}`}
                  style={styles.entry}
                >
                  <Text style={styles.entryTitle}>
                    {entry.studyType}, {entry.area}
                  </Text>
                  <Text style={styles.entryMeta}>
                    {[entry.institution, dates, entry.score]
                      .filter(Boolean)
                      .join(" | ")}
                  </Text>
                </View>
              );
            })}
          </View>
        ) : null}

        {skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            {skills.map((group) => (
              <Text key={group.name} style={styles.skillRow}>
                <Text style={styles.skillLabel}>{group.name}: </Text>
                {group.keywords.join(", ")}
              </Text>
            ))}
          </View>
        ) : null}

        {certificates.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certificates</Text>
            {certificates.map((cert) => {
              const metaParts = [cert.issuer, cert.date, cert.credentialId];
              return (
                <View
                  key={`${cert.issuer}-${cert.name}`}
                  style={styles.compactLine}
                >
                  <Text>
                    <Text style={styles.skillLabel}>{cert.name}</Text>
                    {" - "}
                    {metaParts.filter(Boolean).join(", ")}
                    {cert.url ? (
                      <>
                        {" ("}
                        <Link src={cert.url} style={styles.link}>
                          Verify
                        </Link>
                        {")"}
                      </>
                    ) : null}
                  </Text>
                </View>
              );
            })}
          </View>
        ) : null}

        {languages.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Languages</Text>
            <Text>
              {languages
                .map((lang) => `${lang.language} (${lang.fluency})`)
                .join(" | ")}
            </Text>
          </View>
        ) : null}

        {volunteer.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Volunteering</Text>
            {volunteer.map((entry) => {
              const dates = formatRange(entry.startDate, entry.endDate);
              return (
                <Text
                  key={`${entry.organization}-${entry.position}`}
                  style={styles.compactLine}
                >
                  <Text style={styles.skillLabel}>
                    {entry.position}, {entry.organization}
                  </Text>
                  {dates ? ` (${dates})` : ""}
                  {entry.summary ? ` - ${entry.summary}` : ""}
                </Text>
              );
            })}
          </View>
        ) : null}

        {projects.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((project) => {
              const dates = formatRange(project.startDate, project.endDate);
              const aiLabel =
                project.aiLevel !== "none"
                  ? AI_LEVEL_LABELS[project.aiLevel]
                  : "";
              return (
                <View key={project.name} style={styles.entry}>
                  <Text>
                    <Text style={styles.skillLabel}>{project.name}</Text>
                    {dates ? ` (${dates})` : ""}
                    {aiLabel ? ` [${aiLabel}]` : ""}
                  </Text>
                  <Text>{project.description}</Text>
                  {project.url || project.repoUrl ? (
                    <Text style={styles.entryMeta}>
                      {project.url ? (
                        <Link src={project.url} style={styles.link}>
                          Live Demo
                        </Link>
                      ) : null}
                      {project.url && project.repoUrl ? " | " : null}
                      {project.repoUrl ? (
                        <Link src={project.repoUrl} style={styles.link}>
                          Repository
                        </Link>
                      ) : null}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
