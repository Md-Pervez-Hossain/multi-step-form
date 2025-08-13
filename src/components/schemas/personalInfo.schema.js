import { z } from "zod";

export const personalInfoSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, { message: "Full name is required" })
    .refine((val) => val.split(/\s+/).length >= 2, {
      message: "Please enter at least two words",
    }),

  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),

  phone: z
    .string()
    .min(1, { message: "Phone number is required" })
    .regex(/^\+\d{1,3}-\d{3}-\d{3}-\d{4}$/, {
      message: "Phone format must be like +1-123-456-7890",
    }),

  dob: z
    .string()
    .refine((val) => {
      if (!val) return false;
      const date = new Date(val);
      const ageDifMs = Date.now() - date.getTime();
      const ageDate = new Date(ageDifMs);
      return Math.abs(ageDate.getUTCFullYear() - 1970) >= 18;
    }, { message: "You must be at least 18 years old" }),

  profilePicture: z
    .any()
    .refine((files) => {
      if (!files || files.length === 0) return true; // optional
      const file = files[0];
      const allowedTypes = ["image/jpeg", "image/png"];
      return allowedTypes.includes(file.type);
    }, { message: "Only JPG/PNG files are allowed" })
    .refine((files) => {
      if (!files || files.length === 0) return true;
      const file = files[0];
      return file.size <= 2 * 1024 * 1024; // 2MB
    }, { message: "Max file size is 2MB" }),
});
