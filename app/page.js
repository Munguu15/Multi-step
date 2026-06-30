"use client";
import Image from "next/image";
import { useState } from "react";
import { StepOne } from "./_components/stepOne";
import { StepTwo } from "./_components/stepTwo";
import { StepThree } from "./_components/stepThree";
import { StepTFour } from "./_components/stepFour";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="flex bg-[#f3f4f6] , rounded-lg w-full justify-center items-center w-100 min-h-screen">
      {currentStep == 1 && (
        <StepOne handleNext={handleNext} currentStep={currentStep} />
      )}

      {currentStep == 2 && (
        <StepTwo
          handleBack={handleBack}
          handleNext={handleNext}
          currentStep={currentStep}
        />
      )}

      {currentStep == 3 && (
        <StepThree
          handleBack={handleBack}
          handleNext={handleNext}
          currentStep={currentStep}
        />
      )}

      {currentStep == 4 && <StepTFour />}
    </div>
  );
}
