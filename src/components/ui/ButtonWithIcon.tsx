import { Button } from "../ui/button";
import { ArrowUpRight } from "lucide-react";

const EarlyBirdTicketButton = () => {
  return (
    <Button
      className="relative cursor-pointer bg-[#ed0028] hover:bg-[#c7001f] text-white font-medium rounded-full h-11 px-7 group overflow-hidden shadow-lg transition-all duration-400 hover:shadow-xl"
      asChild
    >
      <a href="https://tedxadmin.vercel.app/" target="_blank" rel="noopener noreferrer">
        <span className="relative z-10 flex items-center gap-2">
          Early Bird Live Now — Get Tickets
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </span>

        {/* Optional subtle pulse background */}
        <div className="absolute inset-0 bg-white/10 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </a>
    </Button>
  );
};

export default EarlyBirdTicketButton;