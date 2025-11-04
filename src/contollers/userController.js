import { createUserService, deleteUserService, getAllUserByIdService, getAllUsersService, updateUserService } from "../models/userModel.js";

// standadized response function
const handleResponse= (res, status, message, data=null)=>{
res.status(status).json({
    status,
    message,
    data,
});
};

 export const createUser = async (req, res, next)=>{
    const {name, email}= req.body;
    try{
       const newUser= await createUserService(name, email);
       handleResponse(res,201,"user created successfully", newUser );
    }catch(err){
        next(err);
    }
 };

 export const getAllUsers= async(req, res, next)=>{
    try {
        const users = await getAllUsersService();
        handleResponse(res, 200, " Users fetched Successully", users)  
    } catch (err) {
        next(err);
    }
 };

 export const getUserById = async(req, res, next)=>{
    try {
        const user = await getAllUserByIdService(req.params.id);
        if(!user) {
            return handleResponse(res, 404, "user not found");
        }
        
        handleResponse(res, 200, "User fetched Successfully", user);
    } catch (err) {
        next(err);
    }
 };
export const updateUser = async(req, res, next)=>{
    const{name, email}= req.body
    try {
        const updatedUser = await updateUserService(req.params.id, name, email);
        if(!updatedUser) {
            return handleResponse(res, 404, "user not found");
        }
        
        handleResponse(res, 200, "User fetched Successfully", updatedUser);
    } catch (err) {
        next(err);
    }
 };
export const deleteUserById = async(req, res, next)=>{
    try {
        const deletedUser = await deleteUserService(req.params.id);
        if(!deletedUser) {
            return handleResponse(res, 404, "user not found");
        }
        
        handleResponse(res, 200, "User fetched Successfully", deletedUser);
    } catch (err) {
        next(err);
    }
 };