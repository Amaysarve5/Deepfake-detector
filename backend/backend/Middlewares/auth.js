const ensureAuthticated = (req, res, next)=>{
    const auth = req.headers['authorization'];
    if(!auth){
        return res.status(403)
        .json({message: "unauthorized"})
    }
    try {
        const decoded = JsonWebTokenError.verify(auth, priocess.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
         return res.status(403)
        .json({message: "unauthorized"})
    }
}


module.exports = ensureAuthticated;