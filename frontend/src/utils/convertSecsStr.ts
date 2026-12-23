/** Convert seconds to appropriate units depending on amount. */
export function convertSecsStr(timeSecs: number)
{
    let unit: string;
    let newValue: number;
    if (timeSecs < 60)
    {
        unit = "seconds";
        newValue = timeSecs;
    }
    else if (timeSecs < 3600)
    {
        unit = "minutes";
        newValue = timeSecs / 60;
    }
    else
    {
        unit = "hours";
        newValue = timeSecs / 3600;

    }

    return `${newValue.toFixed(2)} ${unit}`
}