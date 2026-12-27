/** Convert metres to appropriate units depending on length. */
export function convertMetresStr(distanceM: number)
{
    let unit: string;
    let newValue: number;
    if (distanceM < 1000)
    {
        unit = "m";
        newValue = distanceM;
    }
    else
    {
        unit = "km";
        newValue = distanceM / 1000;
    }

    return `${newValue.toFixed(2)} ${unit}`
}