import express from 'express' 
import User from '../mudols/user.model.js'

//save user
const saveUser= async (req ,rep)=>{
  try {
    const newUser =await User.create(req.body)
    rep.status(200).json({newUser})
  } catch (error) {
    rep.status(500).json({message :error.message})
  }
}


//find all user
const findAll =async (req ,rep)=>{
  try {
    const allUser =await User.find({})
    rep.status(200).json({allUser})
  
  } catch (error) {
    rep.status(500).json({message :error.message})
  }
}

//find  user
const finduser= async (req ,rep)=>{
  try {
    const {id}=req.params; 
    const UserFind =await User.findById(id);
    
    if(! UserFind){
      return rep.status(404).json({message :"user note find"})
    }
    rep.status(200).json({UserFind})
  
  } catch (error) {
    rep.status(500).json({message :error.message})
  }
}

//update user
const updateUser =async(req ,rep)=>{
  try {
    const {id} = req.params;
    const userUpdat= await User.findByIdAndUpdate(id ,req.body);

    if(!userUpdat){
      rep.status(401).json({message :"user nor find"})
    }

      const userUpdatFinal= await User.findById(id );
    return rep.status(200).json(userUpdatFinal)

  } catch (error) {
    rep.status(500).json({message :error.message})
  }
}

//delete user
const deleteUser =async (req ,rep )=>{
  try {
    const {id} =req.params ;
    const userDelete= await User.findByIdAndDelete(id)

    if(!userDelete){
      return rep.status(404).json({message :"user not find"})
    }

    return rep.status(200).json({message :"user delete secsefly"})

  } catch (error) {
    rep.status(500).json({message :error.message})
  }
}


export {saveUser  ,findAll ,finduser ,updateUser ,deleteUser}  