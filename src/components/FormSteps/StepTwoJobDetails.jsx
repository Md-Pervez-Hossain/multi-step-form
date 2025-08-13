"use client";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { jobDetailsSchema } from "../schemas/jobDetailsSchema";
import { mockManagers } from "@/mockData/mockData";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const StepTwoJobDetails = ({ onNext, onBack, defaultValues }) => {
  const [filteredManagers, setFilteredManagers] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    control,
  } = useForm({
    resolver: zodResolver(jobDetailsSchema),
    defaultValues,
    mode: "onTouched",
  });

  const watchDepartment = watch("department");
  const watchJobType = watch("jobType");

  useEffect(() => {
    if (watchDepartment) {
      setFilteredManagers(
        mockManagers.filter((m) => m.department === watchDepartment)
      );
      setValue("manager", ""); // reset manager if department changes
    }
  }, [watchDepartment, setValue]);

  const onSubmit = (data) => {
    onNext(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Department (shadcn Select) */}
      <div>
        <Controller
          name="department"
          control={control}
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Departments</SelectLabel>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
        {errors.department && (
          <p className="text-red-500 text-sm">{errors.department.message}</p>
        )}
      </div>

      {/* Position Title */}
      <div>
        <Input
          type="text"
          placeholder="Position Title"
          {...register("positionTitle")}
        />
        {errors.positionTitle && (
          <p className="text-red-500 text-sm">{errors.positionTitle.message}</p>
        )}
      </div>

      {/* Start Date */}
      <div>
        <Input type="date" {...register("startDate")} />
        {errors.startDate && (
          <p className="text-red-500 text-sm">{errors.startDate.message}</p>
        )}
      </div>

      {/* Job Type (shadcn RadioGroup) */}
      <div>
        <Controller
          name="jobType"
          control={control}
          render={({ field }) => (
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value}
              className="flex gap-6"
            >
              {["Full-time", "Part-time", "Contract"].map((type) => (
                <div key={type} className="flex items-center gap-2">
                  <RadioGroupItem value={type} id={type} />
                  <Label htmlFor={type}>{type}</Label>
                </div>
              ))}
            </RadioGroup>
          )}
        />
        {errors.jobType && (
          <p className="text-red-500 text-sm">{errors.jobType.message}</p>
        )}
      </div>

      {/* Salary */}
      <div>
        <Input
          type="number"
          placeholder={
            watchJobType === "Full-time"
              ? "Annual Salary ($30,000 - $200,000)"
              : watchJobType === "Contract"
              ? "Hourly Rate ($50 - $150)"
              : "Salary"
          }
          {...register("salary", { valueAsNumber: true })}
        />
        {errors.salary && (
          <p className="text-red-500 text-sm">{errors.salary.message}</p>
        )}
      </div>

      {/* Manager (shadcn Select) */}
      <div>
        <Controller
          name="manager"
          control={control}
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Manager" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Managers</SelectLabel>
                  {filteredManagers.map((m) => (
                    <SelectItem key={m.id} value={m.name}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
        {errors.manager && (
          <p className="text-red-500 text-sm">{errors.manager.message}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
        >
          Back
        </button>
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

export default StepTwoJobDetails;
