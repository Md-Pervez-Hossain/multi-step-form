"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalInfoSchema } from "../schemas/personalInfo.schema";
import { Input } from "@/components/ui/input";

const StepOnePersonalInfo = ({ onNext, defaultValues }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(personalInfoSchema),
    defaultValues,
    mode: "onTouched",
  });

  const [preview, setPreview] = useState(null);

  // If defaultValues has a file, show a preview
  useEffect(() => {
    if (defaultValues?.profilePicture) {
      setPreview(URL.createObjectURL(defaultValues.profilePicture));
      // Set value in react-hook-form for validation
      setValue("profilePicture", defaultValues.profilePicture);
    }
  }, [defaultValues, setValue]);

  const onSubmit = (data) => {
    // Include the uploaded file in the data
    onNext({ ...data, profilePicture: watch("profilePicture")[0] });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setValue("profilePicture", e.target.files); // set for react-hook-form validation
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input type="text" placeholder="Full Name" {...register("fullName")} />
        {errors.fullName && (
          <p className="text-red-500 text-sm">{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <Input type="email" placeholder="Email" {...register("email")} />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Input
          type="tel"
          placeholder="+1-123-456-7890"
          {...register("phone")}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <Input type="date" {...register("dob")} />
        {errors.dob && (
          <p className="text-red-500 text-sm">{errors.dob.message}</p>
        )}
      </div>

      {/* File Upload with preview */}
      <div>
        <Input
          type="file"
          accept=".jpg,.jpeg,.png"
          {...register("profilePicture")}
          onChange={handleFileChange}
        />
        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mt-2 h-20 w-20 object-cover rounded"
          />
        )}
        {errors.profilePicture && (
          <p className="text-red-500 text-sm">
            {errors.profilePicture.message}
          </p>
        )}
      </div>

      <div className="flex justify-between">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </form>
  );
};

export default StepOnePersonalInfo;
