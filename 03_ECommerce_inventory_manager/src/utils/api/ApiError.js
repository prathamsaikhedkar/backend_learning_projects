class ApiError extends Error {
    constructor(status,message,isZodError) {
        if (isZodError) {
            super(JSON.stringify(message))
        } else {
            super(message)
        }

        this.status = status
        this.isOperational = true
        this.isZodError= isZodError ?? false
        this.message = isZodError ? JSON.stringify(message) : message
        Error.captureStackTrace(this,this.constructor)
    }
}

export default ApiError