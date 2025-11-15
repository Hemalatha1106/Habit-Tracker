import express from "express";
import { addHabit, getHabits, toggleHabit, deleteHabit } from "../controllers/habitControllers.js";

const router = express.Router();

router.post("/", addHabit);
router.get("/", getHabits);
router.put("/:id/toggle", toggleHabit);
router.delete("/:id", deleteHabit);
router.get("/test", (req,res)=>{
    res.send("API IS WORKING DI")
});

export default router;
