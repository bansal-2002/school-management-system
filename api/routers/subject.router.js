const express = require("express");
const { registerSchool, getAllSchools, loginSchool,getSchoolOwnData, updateSchool } = require("../controllers/school.controller");
const authMiddleware = require("../auth/auth");
const { createSubject, updateSubjectWithId, deleteSubjectWithId, getAllSubjects } = require("../controllers/subject.controller");


const router = express.Router();

router.post("/create",authMiddleware(["SCHOOL"]),createSubject)
router.patch("/update/:id",authMiddleware(["SCHOOL"]),updateSubjectWithId)  
router.delete("/delete/:id",authMiddleware(["SCHOOL"]),deleteSubjectWithId)
router.get("/all",authMiddleware(["SCHOOL","TEACHER"]),getAllSubjects) 
module.exports = router