"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { personalInfoSchema } from "../schemas/personalInfo.schema";

const StepOnePersonalInfo = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(personalInfoSchema),
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Full Name */}
      <div>
        <Input type="text" placeholder="Full Name" {...register("fullName")} />
        {errors.fullName && (
          <p className="text-red-500">{errors.fullName.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <Input type="email" placeholder="Email" {...register("email")} />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <Input
          type="tel"
          placeholder="+1-123-456-7890"
          {...register("phone")}
        />
        {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
      </div>

      {/* DOB */}
      <div>
        <Input type="date" {...register("dob")} />
        {errors.dob && <p className="text-red-500">{errors.dob.message}</p>}
      </div>

      {/* Profile Picture */}
      <div>
        <Input
          type="file"
          accept=".jpg,.jpeg,.png"
          {...register("profilePicture")}
        />
        {errors.profilePicture && (
          <p className="text-red-500">{errors.profilePicture.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Next
      </button>
    </form>
  );
};

export default StepOnePersonalInfo;
