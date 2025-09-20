require('dotenv').config()
const mongoose = require('mongoose')
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const app = express()

const schoolRouter = require('./routers/school.router')
const classRouter = require('./routers/class.router')
const subjectRouter = require('./routers/subject.router')
const studentRouter = require('./routers/student.router')
const teacherRouter = require('./routers/teacher.router')
const scheduleRouter = require('./routers/schedule.router')
const attendenceRouter = require('./routers/attendence.router')
const ExamRouter = require('./routers/examination.router')
const noticeRouter = require('./routers/notice.router')

app.use(express.json());
app.use(express.urlencoded({extended:true}));
const corsOption = {exposedHeaders: "Authorization"}
app.use(cors(corsOption ));
app.use(cookieParser());


const PORT = process.env.PORT;
app.get("/test",(req,res)=>{
    res.send("welcome")
})



app.use("/api/school",schoolRouter)
app.use("/api/class",classRouter)
app.use("/api/subject",subjectRouter)
app.use("/api/student",studentRouter)
app.use("/api/teacher",teacherRouter)
app.use("/api/schedule",scheduleRouter)
app.use("/api/attendence",attendenceRouter)
app.use("/api/examination",ExamRouter)
app.use("/api/notice",noticeRouter)

app.listen(PORT,()=>{
    console.log(`server running at port ${PORT}`);
    
})

mongoose.connect('mongodb+srv://ashutoshverma7839:Ashutosh123@cluster0.rriii.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(db=>{
    console.log("monogodb is connected");
    
})