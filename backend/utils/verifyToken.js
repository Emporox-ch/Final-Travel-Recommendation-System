
import jwt from 'jsonwebtoken';
import express from 'express';

export const verifyToken = (req,res,next)=> {
    const authHeader = req.headers?.authorization;
    const token = req.cookies?.accessToken || (authHeader && authHeader.split(" ")[1]);
    
    if (!token) {
        return res.status(401).json({success:false,message:"You're not authorize"})
    }

    //if token is exist then verify the token 
    jwt.verify(token,'hellohowareyou',(err, user)=>{
        if(err){
            return res.status(401).json({success:false,message:"token is invalid"})
        }
        req.user = user
        next(); //next is compulsary

    })
}

// Middleware to allow only the user themselves or an admin
export const verifyUser = (req, res, next) => {
    console.log("Param =="+req.params.id)
    console.log("Param =="+req.user.id)
    verifyToken(req, res, () => {
        if (req.user.id === req.params.id || req.user.role === 'admin') {

            next();
        } else {
            return res.status(403).json({ success: false, message: "You're not authenticated" });
        }
    });
};

// Middleware to allow only admin users
export const verifyAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user.role === 'admin') {
            next();
        } else {
            return res.status(403).json({ success: false, message: "You're not authorized" });
        }
    });
};