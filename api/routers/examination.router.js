const express = require('express');

const authMiddleware = require("../auth/auth")
const {createExaminationSchedule, updateExaminationSchedule, deleteExaminationSchedule, getAllExamination, getExaminationByClass} = require("../controllers/examination.controller")

const router = express.Router();
router.post("/create",authMiddleware(['SCHOOL']),createExaminationSchedule)
router.put("/update/:id",authMiddleware(['SCHOOL']),updateExaminationSchedule)
router.delete("/delete/:id",authMiddleware(['SCHOOL']),deleteExaminationSchedule)
router.get("/all",authMiddleware(['SCHOOL','TEACHER']),getAllExamination)
router.get("/class/:classId",authMiddleware(['SCHOOL','TEACHER','STUDENT']),getExaminationByClass)

module.exports = router