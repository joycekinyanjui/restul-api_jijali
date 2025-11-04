import express from "express";
import { createUser, getAllUsers,getUserById, updateUser, deleteUserById } from "../contollers/userController.js";
const router= express.Router();

router.post("/user", createUser);
router.get("/user", getAllUsers);
router.get("/user/:id", getUserById);
router.put("/user/:id", updateUser);
router.delete("/user/:id", deleteUserById);


export default router;

