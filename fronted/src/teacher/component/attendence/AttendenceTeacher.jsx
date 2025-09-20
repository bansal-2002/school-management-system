import React, { useEffect, useState } from "react";
import axios from "axios";
import { baseApi } from "../../../environment";
import {
  Alert,
  Box,
  Button,
  FormControl,
  Grid,
  Input,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import CheckIcon from "@mui/icons-material/Check";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";


const AttendenceTeacher = () => {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);

  const [attendenceStatus, setAttendenceStatus] = useState({});

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [fromDate, setFromdate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [selectedDate, setSelectedDate] = React.useState(dayjs());
  const [attendenceData, setAttendenceData] = useState([]);

  
  const handleMessageClose = () => {
    setMessage("");
  };
  const fetchAttendeClass = async () => {
    try {
      const response = await axios.get(`${baseApi}/class/attende`);
      setClasses(response.data.data);
      if (response.data.data.length > 0) {
        setSelectedClass(response.data.data[0]._id);
      }
      console.log(response);
    } catch (error) {
      console.log("fetching attende class error", error);
    }
  };

  const [attendenceChecked, setAttendenceChecked] = useState(false);


 


  const checkAttendenceAndFetchStudents = async () => {
    try {
      if (selectedClass) {
        const responseStudent = await axios.get(
          `${baseApi}/student/fetch-with-query`,
          { params: { student_class: selectedClass } }
        );
        const responseCheck = await axios.get(
          `${baseApi}/attendence/check/${selectedClass}`
        );
        setStudents(responseStudent.data.students);


        if (!responseCheck.data.attendenceTaken) {
          responseStudent.data.students.forEach((student) => {
            handleAttendence(student._id, "absent");
          });
        } else {
          setAttendenceChecked(true);
        }
      }
    } catch (error) {
      console.log("checking attendence error", error);
    }
  };
  useEffect(() => {
    fetchAttendeClass();
    // checkAttendenceAndFetchStudents()
  }, []);

  const handleAttendence = (studentId, status) => {
    setAttendenceStatus((prevStatus) => ({
      ...prevStatus,
      [studentId]: status,
    }));
  };

  const singleStudentAttendence = async (studentId, status) => {
    try {
      const res = await axios.get(`${baseApi}/teacher/fetch-single`);
      console.log(res);
      const schoolId = res.data.teacher.school;
      console.log("schoolId: ", res.data.teacher.school);
      const response = await axios.post(`${baseApi}/attendence/mark`, {
        studentId,
        date: new Date(),
        status,
        classId: selectedClass,
        schoolId,
      });
      // console.log("selected class ",selectedClass)
      console.log(response);
    } catch (error) {
      console.log("marking single student attendence error", error);
    }
  };






  const [students, setStudents] = React.useState([]);

  const studentAttendence = students.map((student)=>({
    ...student,
    attendenceData:attendenceData.filter(a=>a.student===student._id)
  }))



  const submitAttendence = async () => {
    try {
      await Promise.all(
        students.map((student) => {
          singleStudentAttendence(student._id, attendenceStatus[student._id]);
          setMessage("Attendence submitted successfully");
          setMessageType("success");
        })
      );
    } catch (error) {
      setMessage("Attendence is not submitted");
      setMessageType("error");
      console.log("error in submit attendence ", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault()
   
  };
  const fetchStudents = () => {
    axios
      .get(`${baseApi}/student/fetch-with-query`, {
        params: { student_class: selectedClass },
      })
      .then((res) => {
        console.log("student data: ", res.data);
        setStudents(res.data.students);
        res.data.students.forEach((student) => {
          handleAttendence(student._id, "absent");
        });
      })
      .catch((e) => {
        console.log(e);
      });
  };
    const generateDatesBetween = (fromDate,toDate) =>{
      let dates = [];
      if(!fromDate && !toDate)
      {
        return dates;
      }
      let currentDate = dayjs(fromDate)
      const endDate = dayjs(toDate);
      while(currentDate.isBefore(endDate) || currentDate.isSame(endDate))
      {
        dates.push(currentDate.format("DD-MM-YYYY"));
        currentDate = currentDate.add(1,'day');
      }
      return dates
      // console.log("surrent date",currentDate)
       
  }
   const checkAttendenceForPresent = async()=>{
    try {
      const responseCheck = await axios.get(`${baseApi}/attendence/getattendence/${selectedClass}`);
      const data = responseCheck.data.classAttendence
     
      setAttendenceData(data)
      console.log(responseCheck)
      console.log("attendnece data",attendenceData)

    } catch (error) {
      console.log(error)
    }
    
  }
  useEffect(()=>{
    console.log("attendence data",attendenceData)
  },[attendenceData])
 
  const [date,setDate] = useState([])
  const checkAttendence = () =>{
      const generateDates = generateDatesBetween(fromDate,toDate)
      setDate(generateDates)
      checkAttendenceForPresent();

      
  }

  // const date = generateDatesBetween(fromDate,toDate)
  // console.log("date",date)
  useEffect(() => {
    fetchStudents();
    checkAttendenceAndFetchStudents();
    
    
  }, [selectedClass, message]);

  return (
    < >
      <h1>Attendence for teachers</h1>
      {message && (
        <MessageSnackbar
          message={message}
          type={messageType}
          handleClose={handleMessageClose}
        />
      )}
      {classes.length > 0 ? (
        <Paper>
          <Box>
            <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
              You are attende of {classes.length} class.
            </Alert>
            <FormControl sx={{ marginTop: "10px", minWidth: "210px" }}>
              <InputLabel id="demo-simple-select-label">Class</InputLabel>
              <Select
                fullWidth
                value={selectedClass}
                label="Class"
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setAttendenceChecked(false);
                }}
              >
                <MenuItem value={""} >Select Class</MenuItem>
                {classes &&
                  classes.map((x) => {
                    return (
                      <MenuItem key={x._id} value={x._id}>
                        {x.class_num}
                      </MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
          </Box>
        </Paper>
      ) : (
        <Alert icon={<CheckIcon fontSize="inherit" />} severity="error">
          You are not attende of any class.
        </Alert>
      )}

      {students.length > 0 && !attendenceChecked ? (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => (
                <TableRow
                  key={student._id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell>{student ? student.name : ""}</TableCell>
                  <TableCell align="right">
                    <FormControl sx={{ marginTop: "10px", minWidth: "210px" }}>
                      <InputLabel>Attendence</InputLabel>
                      <Select
                        value={attendenceStatus[student._id]}
                        label="Attendence"
                        onChange={(e) => {
                          handleAttendence(student._id, e.target.value);
                        }}
                      >
                        <MenuItem value={"present"}>Present</MenuItem>
                        <MenuItem value={"absent"}>Absent</MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Button variant="contained" onClick={submitAttendence}>
            Take Attendence
          </Button>
        </TableContainer>
      ) : (
        <>
          <Alert icon={<CheckIcon fontSize="inherit" />} severity="error">
            {attendenceChecked
              ? "Attendence is already taken"
              : "There is no student in this class"}
          </Alert>
        </>
      )}
      <Box component="div" sx={{overflow:'hidden'}}>
        <h1>Attendence form to </h1>
        <Box component="div" sx={{  gap: 2, marginTop: 5 }}>
          <form onSubmit={handleSubmit} style={{ gap: 6 }}>
            <Box sx={{display:'flex',gap:3}}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Select Date"
                  value={selectedDate}
                  onChange={(newValue) => setFromdate(newValue)}
                  renderInput={(params) => 
                  <TextField {...params} fullWidth />}
                />
              </LocalizationProvider>
              <Box component="h2">From</Box>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Select Date"
                  value={selectedDate}
                  onChange={(newValue) => setToDate(newValue)}
                  renderInput={(params) => 
                  <TextField {...params} fullWidth />}
                />
              </LocalizationProvider>

              <Box component="h2">To</Box>
            </Box>

            <Box sx={{ width: "100%", mt: 2 }}>
              <Button type="submit" variant="contained" sx={{ width: 250,height:60 }} onClick={checkAttendence}>
                Check Attendence
              </Button>
            </Box>
          </form>
        </Box>

        <Grid container spacing={2} >
          <Grid size={6}>
            <TableContainer component={Paper} sx={{ marginTop: 10,maxWidth:"100%" }}>
              <Table sx={{ minWidth: 650,overflowX:'scroll' }} aria-label="simple table">
                <TableHead>
                  <TableRow sx={{overflowX:"scroll"}}>
                    <TableCell>Name</TableCell>
                    {checkAttendence && date.map((d,index)=>(
                      // console.log(d)
                     <TableCell key={index} align="center">{d}</TableCell>
                    ))}  
                  </TableRow>
                </TableHead>
                <TableBody>
                  {studentAttendence.map((student) => (
                    <TableRow key={student._id}>
                      <TableCell>{student.name}</TableCell>
                      {date.map((dateStr) => {
                        const attendanceForDate = student.attendenceData.find(a =>
                          dayjs(a.date).format("DD-MM-YYYY") === dateStr
                        );
                        return (
                          <TableCell key={dateStr} align="center">
                            {attendanceForDate ? attendanceForDate.status : "-"}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>

              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AttendenceTeacher;
