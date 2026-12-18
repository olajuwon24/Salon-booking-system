const jwt = require('jsonwebtoken');


const userAuth = (req, res, next)=>{

    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({message: 'Login required'})
    }

    try {
        const token = header.split(' ')[1];
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        return res.status(401).json({message: error.message})
    }

}

const roleAuth = (...roles)=>{
    return(req, res, next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({message: 'Not allowed'})
        }
        next()
    }
}

module.exports = {userAuth, roleAuth}