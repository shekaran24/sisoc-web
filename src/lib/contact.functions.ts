import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { saveContactSubmission } from "./contact.server";

const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1).max(200),
  company: z.string().trim().max(200),
  email: z.string().trim().email().max(320).transform((value) => value.toLowerCase()),
  phone: z.string().trim().max(50),
  service: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(5000),
  website: z.string().max(200),
});

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .validator(contactSubmissionSchema)
  .handler(async ({ data }) => {
    if (data.website) return { success: true };

    const saved = saveContactSubmission({
      name: data.name,
      company: data.company || null,
      email: data.email,
      phone: data.phone || null,
      service: data.service,
      message: data.message,
    });
    if (!saved) throw new Error("Please wait before submitting another enquiry.");

    return { success: true };
  });