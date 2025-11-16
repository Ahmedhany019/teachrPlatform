import express from "express";
import { register, login,getUser,updateUser,getAllUsers,deleteUser,addUser } from "../controllers/user.js";
import authUser from "../middleware/authUser.js";
import upload from "../middleware/multer.js";
import authAdmin from "../middleware/authAdmin.js";
export const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authUser,getUser);
router.put("/updateUser", authUser,upload.single("avatar"),updateUser);
router.get("/allUsers", authAdmin,getAllUsers);
router.delete("/deleteUser/:id", authAdmin,deleteUser);
router.post("/addUser", authAdmin,addUser);
// router.put("/editUser/:id", authAdmin,editUser);
export default router;
