"use client";

import Image from "next/image";
import { use, useState } from "react";

export const StepTwo = ({ handleBack, handleNext, currentStep }) => {
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [emailNameError, setEmailNameError] = useState("");
  const [phoneNumberError, setPhoneNumberNameError] = useState("");
  const [passwordError, setPasswordNameError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const validateStepTwo = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
    const phoneRegex = /^[0-9]{8,12}$/;
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[^\s]{8,}$/;
    let isValid = false;

    if (email.trim() === "") {
      setEmailNameError("Емайл хаягаа оруулна уу ?");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setEmailNameError(" зөв емайл хаяг оруулна уу ?");
      isValid = false;
    } else {
      setEmailNameError("");
      isValid = true;
    }
    if (phoneNumber.trim() === "") {
      setPhoneNumberNameError("Утасны дугаараа оруулна уу ?");
      isValid = false;
    } else if (!phoneRegex.test(phoneNumber)) {
      setPhoneNumberNameError("зөв утасны дугаар оруулна уу ?");
      isValid = false;
    } else {
      setPhoneNumberNameError("");
      isValid = true;
    }
    if (password.trim() === "") {
      setPasswordNameError("Нууц үгээ оруулна уу ?");
      isValid = false;
    } else if (!passRegex.test(password)) {
      setPasswordNameError(
        " 8 дээш оронтой, том үсэг орсон байна, тэмдэгт орсон байх ёстой",
      );
      isValid = false;
    } else {
      setPasswordNameError("");
      isValid = true;
    }
    if (confirmPassword.trim() === "") {
      setConfirmPasswordError("Нууц үгээ давтан оруулна уу ?");
      isValid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("Нууц үг хоорондоо таарахгүй байна!");
      isValid = false;
    } else {
      setConfirmPasswordError("");
      isValid = true;
    }
    return isValid;
  };
  const handleClick = () => {
    const valid = validateStepTwo();
    if (valid == true) {
      handleNext();
    }
  };
  return (
    <div className="flex flex-col w-[480px] min-h-[655px] p-8 bg-white rounded-lg">
      <Image
        className="border-solid rounded-lg"
        src="/main-1.svg"
        alt="Main Image"
        width={60}
        height={60}
      />

      <h1 className="text-black text-[26px] text-foreground font-semibold ">
        Join Us!😎
      </h1>
      <p className="text-[#8e8e8e] text-[18px] whitespace-nowrap w-[400] mb-7">
        Please provide all current information accurately.
      </p>
      <div>
        <label
          htmlFor="Email"
          className="block text-sm font-semibold text-black"
        >
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="text"
          className="border rounded-lg w-full pl-2 mt-2 py-1.5"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailNameError.length > 0 && (
          <p className="text-red-400">{emailNameError}</p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="LastName"
          className="block text-sm font-semibold text-black"
        >
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          id="LastName"
          type="text"
          className="border rounded-lg w-full pl-2 mt-2 py-1.5"
          placeholder="Your phone number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        {phoneNumberError.length > 0 && (
          <p className="text-red-400">{phoneNumberError}</p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="UserName"
          className="block text-sm font-semibold text-black"
        >
          Password <span className="text-red-500">*</span>
        </label>
        <input
          id="UserName"
          type="text"
          className="border rounded-lg w-full pl-2 mt-2 py-1.5"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {passwordError.length > 0 && (
          <p className="text-red-400">{passwordError}</p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="UserName"
          className="block text-sm font-semibold text-black"
        >
          Confirm password <span className="text-red-500">*</span>
        </label>
        <input
          id="UserName"
          type="text"
          className="border rounded-lg w-full pl-2 mt-2 py-1.5"
          placeholder="Your confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {confirmPasswordError.length > 0 && (
          <p className="text-red-400">{confirmPasswordError}</p>
        )}
      </div>
      <div className="flex w-full gap-x-2 mt-auto">
        <button
          onClick={handleBack}
          type="button"
          className="border border-gray-300 rounded-md px-4 py-2 hover:bg-gray-100 text-sm font-medium transition-all text-gray-700"
        >
          Back
        </button>
        <button
          onClick={handleClick}
          type="submit"
          className="flex flex-1 items-center justify-center h-[44px] gap-x-3 rounded-md bg-[#121316] text-white transition-all duration-300 hover:opacity-80"
        >
          Continue {currentStep}/3
        </button>
      </div>
    </div>
  );
};
