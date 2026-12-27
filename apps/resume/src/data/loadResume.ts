import rawResume from "../../resume.json";
import { resumeSchema, type Resume } from "./schema";

export function parseResume(input: unknown): Resume {
  return resumeSchema.parse(input);
}

export function loadResume(): Resume {
  return parseResume(rawResume);
}
