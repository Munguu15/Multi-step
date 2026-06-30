"use client";
import Image from "next/image";
import { useState } from "react";

export const StepOne = ({ currentStep, handleNext }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");

  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [userNameError, setUserNameError] = useState("");

  const validateInput = () => {
    const onlyLetters = /^[\p{L}\s'-]+$/u;
    let isValid = true;

    if (firstName.length == 0) {
      setFirstNameError("Нэрээ оруулна уу ?");
      isValid = false;
    } else if (onlyLetters.test(firstName) == false) {
      setFirstNameError("Нэр зөвхөн үсгээр байх ёстой");
      isValid = false;
    } else {
      setFirstNameError("");
    }

    if (lastName.length == 0) {
      setLastNameError("Овгоо оруулна уу?");
      isValid = false;
    } else if (onlyLetters.test(lastName) == false) {
      setLastNameError("Нэр зөвхөн үсгээр байх ёстой");
      isValid = false;
    } else {
      setLastNameError("");
    }

    if (userName.length == 0) {
      setUserNameError("Хэрэглэгч нэрээ оруулна уу ?");
      isValid = false;
    } else if (onlyLetters.test(userName) == false) {
      setUserNameError("Нэр зөвхөн үсгээр байх ёстой");
      isValid = false;
    } else {
      setUserNameError("");
    }
    return isValid;
  };

  const handleClick = () => {
    const valid = validateInput();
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
          htmlFor="FirstName"
          className="block text-sm font-semibold text-black"
        >
          First name <span className="text-red-500">*</span>
        </label>
        <input
          id="firstName"
          type="text"
          className="border rounded-lg w-full pl-2 mt-2 py-1.5"
          placeholder="Your first name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        {firstNameError.length > 0 && (
          <p className="text-red-400">{firstNameError}</p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="LastName"
          className="block text-sm font-semibold text-black"
        >
          Last name <span className="text-red-500">*</span>
        </label>
        <input
          id="LastName"
          type="text"
          className="border rounded-lg w-full pl-2 mt-2 py-1.5"
          placeholder="Your last name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        {lastNameError.length > 0 && (
          <p className="text-red-400">{lastNameError}</p>
        )}
      </div>

      <div className="mt-4">
        <label
          htmlFor="UserName"
          className="block text-sm font-semibold text-black"
        >
          Username <span className="text-red-500">*</span>
        </label>
        <input
          id="UserName"
          type="text"
          className="border rounded-lg w-full pl-2 mt-2 py-1.5"
          placeholder="Your username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        {userNameError.length > 0 && (
          <p className="text-red-400">{userNameError}</p>
        )}
      </div>
      <div className="flex w-full gap-x-2 mt-auto">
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
