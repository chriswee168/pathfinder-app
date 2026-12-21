// Create a Record of form data values as string.
export function createStrFormData(formData: FormData)
{
    let formDataStr: Record<string, string> = {};
    for (const [name, value] of formData.entries())
    {
      const valueStr: string = typeof value === "string" ? value : "";
      formDataStr[name] = valueStr;
    }
    return formDataStr;
}