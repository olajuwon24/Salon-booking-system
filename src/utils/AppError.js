class AppError extends Error{
    constructor(status, message){
        
        super(message)

        this.status = message
    }
}

module.exports = AppError