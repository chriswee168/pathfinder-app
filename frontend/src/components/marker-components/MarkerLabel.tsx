/** Used to display the source and destination names on route markers. */
export function MarkerLabel(
  {text, textColour, bgColour}: {text: string, textColour: string, bgColour: string}
)
{
  return (
    <div className={`font-bold min-w-[10ch] max-w-30 ${textColour} ${bgColour} 
    rounded-2xl p-1 ring-2 ring-black/10`}>
      {text}
    </div>
  )
}