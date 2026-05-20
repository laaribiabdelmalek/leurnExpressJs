import express from 'express'


import {saveUser ,findAll ,finduser ,updateUser ,deleteUser} from "../controlers/user.comtrolers.js"

const router =express.Router() ;

//save user 
router.post('/post',saveUser)

//find all user
router.get('/findAll' , findAll)

//find  user
router.get('/find/:id' ,finduser )

//update user
router.put('/update/:id' , updateUser)

//delete user
router.delete('/delete/:id' ,deleteUser)


export default router