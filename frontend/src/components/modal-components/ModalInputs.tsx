import type { ChangeEvent, Dispatch, SetStateAction } from "react";

type ModalNumberInputType = {
  /** Default number value. */
  numValue: number;
  /** Needed for form data extraction. */
  name: string;
  width?: string;
  onChangeFn?: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
  /** Contains lowest and highest possible number values inclusive. [low, highest] */
  numRange: [number, number];
}

type ModalStringInputType = {
  /** Indicate if input is valid or not (invalid if empty). */
  valid: boolean;
  setValid: Dispatch<SetStateAction<boolean>>;
  /** Needed for form data extraction. */
  name: string;
  /** Default placeholder string. */
  placeholder: string;
}

/**
 * Custom component for numerical inputs (RGB inputs and geo coordinates).
 */
export function ModalNumberInput(
  params: ModalNumberInputType
)
{
  return (
    <input type="number" name={params.name} defaultValue={params.numValue}
    className={`[appearance:textfield] 
    [&::-webkit-outer-spin-button]:appearance-none 
    [&::-webkit-inner-spin-button]:appearance-none
    h-full ${params.width === undefined ? "w-full" : params.width} text-gray-700 
    p-2 rounded-[15px] bg-gray-50 outline-2 outline-black/10 focus:outline-black/30`}
    step="any" onWheel={e => e.currentTarget.blur()} 
    onChange={params.onChangeFn}
    onBlur={e => {
      const numValue: number = Number(e.currentTarget.value);
      // Set value to zero if user didn't give a numerical input.
      if (e.currentTarget.value == "")
      {
        e.currentTarget.value = "0";
      }
      // Ensure user input value is between low and high range inclusively.
      else if (numValue < params.numRange[0])
      {
        e.currentTarget.value = String(params.numRange[0]);
      }
      else if (numValue > params.numRange[1])
      {
        e.currentTarget.value = String(params.numRange[1]);
      }
    }}
    />
  )
}

/**
 * Custom component for source and destination inputs in modal.
 */
export function ModalStringInput(params: ModalStringInputType)
{
  return (
    <input name={params.name} type="string" 
      placeholder={params.valid ? params.placeholder : params.placeholder + " Required"}
      className={`flex w-full h-full rounded-[15px] pl-2 pr-2 bg-gray-50 text-gray-700 outline-2
      ${params.valid ? "outline-black/10" : "outline-red-300" }
      ${params.valid ? "focus:outline-black/30" : "focus:outline-red-500"} 
      ${params.valid ? "placeholder:text-black/30" : "placeholder:text-red-500"}`}
      onChange={() => params.setValid(true)}/>
  )
}