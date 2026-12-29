import { useEffect, useState } from "react";
import { useNoteStore, type NoteStatus } from "../../utils/NotificationsStore";

/** Notification component to display an icon and status. */
export function Note({name, noteStatus}: {name: string, noteStatus: NoteStatus})
{
  const [hidden, setHidden] = useState<boolean>(false);
  const deleteNote = useNoteStore(state => state.deleteNote);

  /* Make notification automatically fade after N seconds and remove it 
    from note store. */
  useEffect(() => {
    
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
  }, []);

  return (
    <div className={`flex gap-2 justify-center items-center w-fit h-9 bg-white p-2 duration-500
    rounded-3xl ring-2 ring-black/10 ${hidden && "opacity-0"}`}>
      {noteStatus.icon}
      <p>{noteStatus.message}</p>
    </div>
  )
}