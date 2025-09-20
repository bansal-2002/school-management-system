const express = require("express");

const authMiddleware = require("../auth/auth");
const {getAllNotice,createNotice,updateNoticeWithId,deleteNoticeWithId,getSingleNotice,getStudentNotice,getTeacherNotice} = require("../controllers/notice.controller")

const router = express.Router();

router.post("/create",authMiddleware(["SCHOOL"]),createNotice)
router.patch("/update/:id",authMiddleware(["SCHOOL"]),updateNoticeWithId)
router.get("/teacher",authMiddleware(["TEACHER"]),getTeacherNotice)
router.get("/student",authMiddleware(["STUDENT"]),getStudentNotice)
router.delete("/delete/:id",authMiddleware(["SCHOOL"]),deleteNoticeWithId)
router.get("/all",authMiddleware(["SCHOOL","TEACHER"]),getAllNotice) 

module.exports = router 