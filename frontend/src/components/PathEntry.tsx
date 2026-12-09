import { useState } from "react";

/**
 * Contains all the 
 */
export function PathEntry()
{
  const [showDetails, setShowDetails] = useState<boolean>(false);
  return (
    <div className={`relative w-full bg-gray-200 hover:bg-gray-300 rounded-[15px] 
    pt-1.5 pl-2 duration-500 overflow-scroll scrollbar-none
    ${showDetails ? "h-fit" : "h-10"}`} 
    onClick={(e) => {
      e.stopPropagation();
      setShowDetails(!showDetails)
    }}>
      <span>Street name 123</span>
      <div className="mt-2 mb-1">
        
      </div>
    </div>
  )
}