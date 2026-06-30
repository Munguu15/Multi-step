"use client";

import { useState } from "react";

import Image from "next/image";

export const StepThree = ({ handleBack, handleNext, currentStep }) => {
  const [date, setDate] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [fileError, setFileError] = useState("");
  const [dateError, setDateError] = useState("");

  const handleImgUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImgUrl(URL.createObjectURL(file));
    setFileError("");
  };

  const validateInput = () => {
    if (imgUrl.length == 0) {
      setFileError("Профайл зураг аа оруулна уу ?");
      return false;
    }
    setFileError("");

    if (date.length == 0) {
      setDateError("Төрсөн өдрөө оруулна уу ?");
      return false;
    }
    setDateError("");
    return true;
  };

  const handleButtonClick = () => {
    if (validateInput()) {
      handleNext();
    }
  };
  const handleRemoveImage = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setImgUrl("");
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
      <div className="flex flex-row justify-between ">
        <label
          htmlFor="FirstName"
          className="block text-sm font-semibold text-black"
        >
          Date of birth <span className="text-red-500">*</span>
        </label>
      </div>
      <div className="flex border-2 border-gray-300 rounded-lg pl-2 mt-2 mb-2 mr-0 ml-0 py-1.5 w-full ">
        <input
          type="date"
          name="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="inputContainer dateInput px-2 w-full"
        />
      </div>
      {dateError.length > 0 && <p className="text-red-400">{dateError}</p>}
      <div className="mb-2 mt-2">
        <span className="label block text-sm font-semibold text-black">
          Profile image <span className="text-red-500">*</span>{" "}
        </span>
        <div className="absolute top-4 right-4 flex items-center justify-center w-6 h-6 rounded-full cursor-pointer">
          🅧
        </div>
      </div>
      <label
        htmlFor="profile-upload"
        className="flex flex-col items-center justify-center gap-y-7 cursor-pointer bg-gray-100 h-[180px] border rounded-md border-solid border-2 border-gray-200"
      >
        <input
          id="profile-upload"
          className="hidden"
          type="file"
          accept="image/*"
          onChange={handleImgUpload}
        />
        {!imgUrl && <span>Choose File No file chosen</span>}

        {imgUrl && (
          <div className="relative w-full">
            <img
              src={imgUrl}
              className="UploadImage w-416 h-40"
              alt="preview"
            />
            <button
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 bg-gray-800 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-black transition-colors"
            >
              X
            </button>
          </div>
        )}
      </label>{" "}
      {fileError.length > 0 && <p className="text-red-400">{fileError}</p>}
      <div className="mt-4 flex flex-col gap-3 ">
        <div className="flex w-full gap-x-2 mt-20">
          <button
            onClick={handleBack}
            type="button"
            className="border border-gray-400 rounded-md px-4 py-2 hover:bg-gray-200 text-sm font-medium transition-all text-gray-700"
          >
            Back
          </button>
          <button
            onClick={handleButtonClick}
            type="submit"
            className="flex flex-1 items-center justify-center h-[44px] gap-x-3 rounded-md bg-[#121316] text-white transition-all duration-300 hover:opacity-80"
          >
            Continue {currentStep}/3
          </button>
        </div>
      </div>
    </div>
  );
};
