const express = require("express");

const authMiddleware = require("../auth/auth");
const { getAttendence, markAttendence, checkAttendence, getAttendenceByClassId } = require("../controllers/attendence.controller");



const router = express.Router();

router.post("/mark",authMiddleware(["TEACHER"]),markAttendence)
router.get("/:studentId",authMiddleware(["STUDENT","SCHOOL"]),getAttendence)
router.get("/check/:classId",authMiddleware(["TEACHER"]),checkAttendence)
router.get("/getattendence/:classId",authMiddleware(["TEACHER","SCHOOL"]),getAttendenceByClassId)
module.exports = router