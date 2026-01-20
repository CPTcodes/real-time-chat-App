import { request } from "express";

const profile = (req,res)=>{
  res.json({
    message:"channel verified",
    userId:req.user,
  })
}

export default profile