import Image from "next/image";

export const StepTFour = ({}) => {
  return (
    <div className="flex flex-col w-[480px] min-h-[155px] p-8 bg-white rounded-lg">
      <Image
        className="border-solid rounded-lg"
        src="/main-1.svg"
        alt="Main Image"
        width={60}
        height={60}
      />

      <h1 className="text-black text-[26px] text-foreground font-semibold ">
        You're All set🔥
      </h1>
      <p className="text-[#8e8e8e] text-[18px] whitespace-nowrap w-[400] mb-7">
        We have received your submission. Thank you!
      </p>
    </div>
  );
};
