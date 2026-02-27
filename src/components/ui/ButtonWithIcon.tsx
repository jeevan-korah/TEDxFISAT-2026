import { Button } from "../ui/button";
import { ArrowUpRight, Loader, X } from "lucide-react";

const ButtonWithIconDemo = () => {
  return (
    <Button
      // onClick={() => window.open("https://tedxadmin.vercel.app/")}
      className="relative cursor-pointer bg-[#ed0028] hover:bg-[#df0126] active:bg-[#df0126] text-sm font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 active:ps-14 active:pe-6 w-fit overflow-hidden"
    >
      <span className="relative z-10 transition-all duration-500">
        {/* Register for <span className=" font-bold">TEDxFISAT</span> */}
        <span className="font-normal">Coming Soon</span>
      </span>
      <div className="absolute right-1 w-10 h-10 bg-white  text-black rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45 group-active:right-[calc(100%-44px)] group-active:rotate-45 ">
        {" "}
        {/* <ArrowUpRight className="w-4 h-4" />{" "} */}
        <Loader className="w-4 h-4" />{" "}
      </div>
    </Button>
  );
};

export default ButtonWithIconDemo;
