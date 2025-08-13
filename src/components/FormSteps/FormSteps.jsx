"use client";
import React, { useState, useEffect } from "react";
import StepOnePersonalInfo from "./StepOnePersonalInfo";
import StepTwoJobDetails from "./StepTwoJobDetails";
import StepThreeSkillsAndPreferences from "./StepThreeSkillsAndPreferences";
import StepFourEmergencyContact from "./StepFourEmergencyContact";
import StepFiveReviewAndSubmit from "./StepFiveReviewAndSubmit";

const FormSteps = () => {
  const totalSteps = 5;

  const [formData, setFormData] = useState({
    step1: {},
    step2: {},
    step3: {},
    step4: {},
    step5: {},
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [errorsSteps, setErrorsSteps] = useState([]);

  // Warn user if leaving page
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, []);

  const handleNext = (stepData) => {
    setFormData((prev) => ({ ...prev, [`step${currentStep}`]: stepData }));
    setErrorsSteps((prev) => prev.filter((s) => s !== currentStep));
    setCompletedSteps((prev) => [...new Set([...prev, currentStep])]);
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleStepError = () => {
    setErrorsSteps((prev) => [...new Set([...prev, currentStep])]);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepOnePersonalInfo
            onNext={handleNext}
            onError={handleStepError}
            defaultValues={formData.step1}
          />
        );
      case 2:
        return (
          <StepTwoJobDetails
            onNext={handleNext}
            onBack={handleBack}
            onError={handleStepError}
            defaultValues={formData.step2}
          />
        );
      case 3:
        return (
          <StepThreeSkillsAndPreferences
            onNext={handleNext}
            onBack={handleBack}
            onError={handleStepError}
            defaultValues={formData.step3}
          />
        );
      case 4:
        return (
          <StepFourEmergencyContact
            onNext={handleNext}
            onBack={handleBack}
            onError={handleStepError}
            defaultValues={formData.step4}
          />
        );
      case 5:
        return <StepFiveReviewAndSubmit onBack={handleBack} data={formData} />;
      default:
        return null;
    }
  };

  return (
    <div>
      {/* Step Tracker */}
      <div className="flex  gap-2 w-full justify-between my-5">
        {[...Array(totalSteps)].map((_, idx) => {
          const step = idx + 1;
          const isCompleted = completedSteps.includes(step);
          const isCurrent = currentStep === step;
          const hasError = errorsSteps.includes(step);

          // User can go to completed step or current step
          const isClickable = isCompleted || isCurrent;

          return (
            <div
              key={step}
              className={`flex items-center gap-2 px-3 py-2 rounded cursor-pointer ${
                hasError
                  ? "bg-red-500 text-white"
                  : isCompleted
                  ? "bg-green-500 text-white"
                  : isCurrent
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-600"
              }`}
              onClick={() => isClickable && setCurrentStep(step)}
            >
              <span className="w-6 h-6 flex items-center justify-center rounded-full border border-white">
                {hasError ? "!" : isCompleted ? "✔" : step}
              </span>
              <span>Step {step}</span>
            </div>
          );
        })}
      </div>

      {/* Form Content */}
      <div className="flex-1">{renderStep()}</div>
    </div>
  );
};

export default FormSteps;
