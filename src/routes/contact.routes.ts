import { Router } from "express";
import { z } from "zod";
import { prisma } from "../config/prisma";

const router = Router();

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please provide a valid email address.").max(254),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters.").max(150),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(5000),
});

router.post("/", async (req, res, next): Promise<void> => {
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !errors[field]) {
        errors[field] = issue.message;
      }
    }

    res.status(400).json({
      message: "Please correct the highlighted fields.",
      errors,
    });
    return;
  }

  try {
    const contact = await prisma.contactMessage.create({
      data: parsed.data,
      select: { id: true, createdAt: true },
    });

    res.status(201).json({
      message: "Message sent successfully.",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
