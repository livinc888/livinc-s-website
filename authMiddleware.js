import jwt from 'jsonwebtoken'
import company from '../models/company.js'

export const protectcompany =async(req,res,next)=>{
    const token =req.headers.token


    if(!token){
        return res.json({success:false,message:'Not Authorised,login Again'})
    }
try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)

req.company =await company.findById(decoded.id).select('-password')

next()

}
catch(error){
res.json({success:false,message:error.message})   
     
}


}


