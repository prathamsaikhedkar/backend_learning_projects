class ApiError extends Error {
    constructor(status,message,isZodError) {
        if (isZodError) {
            message = JSON.stringify(message)
        }
        super(message)
        this.status = status
        this.message = message
        this.isZodError = isZodError ?? false
        this.isOperational = true
        Error.captureStackTrace(this,this.constructor)
    }
}

export default ApiError