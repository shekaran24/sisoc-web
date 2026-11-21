import { contactSubmissions } from "../../drizzle/schema";
import { db, sqlite } from "./db.server";

type ContactSubmission = {
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  service: string;
  message: string;
};

const writeContactSubmission = sqlite.transaction((submission: ContactSubmission) => {
  const recentCount = sqlite
    .prepare(
      "SELECT COUNT(*) FROM contact_submissions WHERE lower(email) = lower(?) AND created_at >= datetime('now', '-10 minutes')",
    )
    .pluck()
    .get(submission.email) as number | undefined;

  if ((recentCount ?? 0) >= 3) return false;

  db.insert(contactSubmissions).values(submission).run();
  return true;
});

export function saveContactSubmission(submission: ContactSubmission) {
  return writeContactSubmission(submission);
}