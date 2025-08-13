import { z } from "zod";

export const jobDetailsSchema = z.object({
  department: z.enum(["Engineering", "Marketing", "Sales", "HR", "Finance"], {
    required_error: "Department is required",
  }),
  positionTitle: z.string().min(3, "Position Title must be at least 3 characters"),
  startDate: z
    .string()
    .refine((val) => {
      const date = new Date(val);
      const today = new Date();
      const maxFuture = new Date();
      maxFuture.setDate(today.getDate() + 90);
      return date >= today && date <= maxFuture;
    }, "Start date must be today or within 90 days in the future"),
  jobType: z.enum(["Full-time", "Part-time", "Contract"], {
    required_error: "Job type is required",
  }),
  salary: z
    .number({ required_error: "Salary is required" })
    .refine(
      (val, ctx) => {
        const jobType = ctx?.parent?.jobType;
        if (jobType === "Full-time") return val >= 30000 && val <= 200000;
        if (jobType === "Contract") return val >= 50 && val <= 150;
        return true;
      },
      (val, ctx) => {
        const jobType = ctx.parent.jobType;
        return jobType === "Full-time"
          ? { message: "Full-time salary must be $30,000 - $200,000" }
          : { message: "Contract hourly rate must be $50 - $150" };
      }
    ),
  manager: z.string().min(1, "Manager is required"),
});
