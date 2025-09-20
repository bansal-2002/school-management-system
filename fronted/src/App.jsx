import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import School from "./school/School";
import Dashboard from "./school/component/dashboard/Dashboard";
import Examination from "./school/component/examination/Examination";
import Class from "./school/component/class/Class";
import Notice from "./school/component/notice/Notice";
import Schedule from "./school/component/schedule/Schedule";
import Students from "./school/component/students/Students";

import Subjects from "./school/component/subjects/Subjects";
import Client from "./client/Client";
import Home from "./client/components/home/Home";

import Login from "./client/components/login/Login";
import Register from "./client/components/register/Register";
import Teachers from "./school/component/teacher/Teachers";
import Teacher from "./teacher/Teacher";
import AttendenceTeacher from "./teacher/component/attendence/AttendenceTeacher";
import ExaminationTeacher from "./teacher/component/examination/ExaminationsTeacher";
import NoticeTeacher from "./teacher/component/notice/NoticeTeacher";
import ScheduleTeacher from "./teacher/component/schedule/ScheduleTeacher";
import TeacherDetails from "./teacher/component/teacherDetails/TeacherDetails";
import AttendenceStudent from "./student/component/attendence/AttendenceStudent";
import StudentDeatils from "./student/component/student details/StudentDeatils";
import ExaminationStudent from "./student/component/examination/ExaminationStudent";
import NoticeStudent from "./student/component/notice/NoticeStudent";
import ScheduleStudent from "./student/component/schedule/ScheduleStudent";
import Student from "./student/Student";
import ProtectRoute from "./gaurd/ProtectedRoute";
import { AuthProvider } from "./context/authContext";
import AttendenceStudentList from "./school/component/attendence/AttendenceStudentList";
import AttendenceDetails from "./school/component/attendence/AttendenceDetails";
import Logout from "./client/components/logout/Logout";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/*default route */}
          <Route path="/" element={<Navigate to="/school" replace />} />
          {/* School Route */}
          <Route path="school" element={<ProtectRoute allowedRoles={['SCHOOL']}><School /></ProtectRoute>}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="attendence" element={<AttendenceStudentList />} />
            <Route path="attendence/:id" element={<AttendenceDetails/>}/>
            <Route path="class" element={<Class />} />
            <Route path="examination" element={<Examination />} />
            <Route path="notice" element={<Notice />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="student" element={<Students />} />
            <Route path="teachers" element={<Teachers/>}/>
            <Route path="subject" element={<Subjects />} />
          </Route>
          {/* Teacher Route */}
          <Route path="teacher" element={<ProtectRoute allowedRoles={['TEACHER']}><Teacher/></ProtectRoute>}>
            <Route path="attendence" element={<AttendenceTeacher/>}/>
            <Route path="examination" element={<ExaminationTeacher/>}/>
            <Route path="notice" element={<NoticeTeacher/>}/>
            <Route path="schedule" element={<ScheduleTeacher/>}/>
            <Route index element={<TeacherDetails/>}/>
          
          </Route>
          {/* Student Route */}
          <Route path="student" element={<ProtectRoute allowedRoles={['STUDENT']}><Student/></ProtectRoute>}>
            <Route index element={<StudentDeatils/>}/>
            <Route path="attendence" element={<AttendenceStudent/>}/>
        
            <Route path="examination" element={<ExaminationStudent/>}/>
            <Route path="notice" element={<NoticeStudent/>}/>
            <Route path="schedule" element={<ScheduleStudent/>}/>
           


          </Route>
          {/* Client Route */}
          <Route path="/" element={<Client />}>
            <Route index element={<Home/>}/>
            <Route path="login" element={<Login/>}/>
            <Route path="register" element={<Register/>}/>
            <Route path="logout" element={<Logout/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
