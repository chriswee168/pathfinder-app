import { useEffect, useRef, useState } from "react";
import { useNoteStore, type NoteStatus } from "../../utils/NotificationsStore";

/** Notification component to display an icon and status. */
export function Note({name, noteStatus}: {name: string, noteStatus: NoteStatus})
{
  const [hidden, setHidden] = useState<boolean>(false);
  const deleteNote = useNoteStore(state => state.deleteNote);
  const countdownTriggers = useNoteStore(state => state.countdownTriggers);

  const firstRun = useRef(true);

  /* Make notification automatically fade after N seconds and remove it 
    from note store. */
  useEffect(() => {
    // Ignore first run.
    if (firstRun.current)
    {
      firstRun.current = false;
      return;
    }

    // Only if specific countdown trigger for this note is set to true.
    if (countdownTriggers[name])
    {
      // Make note fade after N seconds.
      const timeoutID1 = setTimeout(
        () => {
          setHidden(true);
        }, 3000
      );

      // Remove note M seconds later where M = N + transition duration.
      const timeoutID2 = setTimeout(
        () => {
          deleteNote(name);
        }, 3500
      )

      // Cancel timeouts.
      return () => {
        clearTimeout(timeoutID1);
        clearTimeout(timeoutID2);
      }
    }
  
  // Check if specific countdown trigger is changed.
  }, [countdownTriggers[name]]);

  return (
    <div className={`flex gap-2 text-gray-700 justify-center items-center w-fit h-9 bg-white p-2 duration-500
    rounded-3xl ring-2 ring-black/10 ${hidden && "opacity-0"}`}>
      {noteStatus.icon}
      <p>{noteStatus.message}</p>
    </div>
  )
}