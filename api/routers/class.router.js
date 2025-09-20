const express = require("express");

const authMiddleware = require("../auth/auth");
const { createClass, updateClassWithId, deleteClassWithId, getAllClass, getSingleClass, getAttendeClass } = require("../controllers/class.controller");

const router = express.Router();

router.post("/create",authMiddleware(["SCHOOL"]),createClass)
router.patch("/update/:id",authMiddleware(["SCHOOL"]),updateClassWithId)
router.delete("/delete/:id",authMiddleware(["SCHOOL"]),deleteClassWithId)
router.get("/all",authMiddleware(["SCHOOL","TEACHER"]),getAllClass) 
router.get("/attende",authMiddleware(["TEACHER"]),getAttendeClass)
router.get("/single/:id",authMiddleware(["SCHOOL"]),getSingleClass) 
module.exports = router 