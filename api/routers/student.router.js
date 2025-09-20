const express = require("express");
const { registerStudent, loginStudent,getStudentOwnData, updateStudent, getStudentWithQuery, getStudentWithId, deleteStudentWithId } = require("../controllers/student.controller");
const authMiddleware = require("../auth/auth")

const router = express.Router();

router.post("/register",authMiddleware(['SCHOOL']),registerStudent)
router.get("/fetch-with-query",authMiddleware(['SCHOOL','TEACHER']),getStudentWithQuery)
router.post("/login",loginStudent)
router.patch("/update/:id",authMiddleware(['SCHOOL']),updateStudent)
router.get("/fetch-single",authMiddleware(["STUDENT"]),getStudentOwnData)
router.get("/fetch/:id",authMiddleware(["SCHOOL","STUDENT"]),getStudentWithId) 
router.delete("/delete/:id",authMiddleware(["SCHOOL"]),deleteStudentWithId) 
module.exports = router