/** Convert seconds to appropriate units depending on amount. */
export function convertSecsStr(timeSecs: number)
{
    let unit: string;
    let newValue: number;
    if (timeSecs < 60)
    {
        unit = "secs";
        newValue = timeSecs;
    }
    else if (timeSecs < 3600)
    {
        unit = "mins";
        newValue = timeSecs / 60;
    }
    else
    {
        unit = "hrs";
        newValue = timeSecs / 3600;

    }

    return `${newValue.toFixed(2)} ${unit}`
}