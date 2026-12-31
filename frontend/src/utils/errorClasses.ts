/** Custom error class for handling HTTP codes other than 200 OK. */
export class HttpError extends Error
{
    public readonly errorCode: number;
    
    constructor(errorCode: number, message: string)
    {
        super(message);
        this.name = "HttpError";
        this.errorCode = errorCode;
        this.message = message;
    }
}