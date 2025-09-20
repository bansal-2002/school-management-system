import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useFormik } from "formik";
import {
  FormControl,
  Grid,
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
  Typography,
} from "@mui/material";
import axios from "axios";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";
import {
  studentSchema,
  studentEditSchema,
} from "../../../yupSchema/studentSchema";
import { baseApi } from "../../../environment";
import { styled } from "@mui/material/styles";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useState } from "react";
import Attende from "./Attende";
import { Link } from "react-router-dom";
// import { updateStudent } from "../../../../../api/controllers/student.controller";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));

export default function AttendenceStudentList() {
  const [edit, setEdit] = React.useState(false);
  const [editId,setEditId] = useState(null)
  const [classes, setClasses] = React.useState([]);  

  const [message, setMessage] = React.useState("");
  const [messageType, setMessageType] = React.useState("success");
  const handleMessageClose = () => {
    setMessage("");
  };
  const handleMessage = (message,type)=>{
    setMessageType(type);
    setMessage(message)
  }
  const fetchClasses = () => {
    axios
      .get(`${baseApi}/class/all`)
      .then((res) => {
        setClasses(res.data.data);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  const [params, setParams] = React.useState({});
  const [selectedClass,setSelectedClass] = useState(null)
  const handleClass = (e) => {
    setSelectedClass(e.target.value)
    setParams((prevParams) => ({
      ...prevParams,
      student_class: e.target.value || undefined,
    }));
  };
  const handleSearch = (e) => {
    setParams((prevParams) => ({
      ...prevParams,
      search: e.target.value || undefined,
    }));
  };

  const [students, setStudents] = React.useState();

  const fetchStudents = () => {
    axios
      .get(`${baseApi}/student/fetch-with-query`, { params: params })
      .then((res) => {
        console.log(res.data);

        setStudents(res.data.students);
        fetchAttendenceForStudents(res.data.students);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  const [attendenceData, setAttendenceData] = useState({});
  const fetchAttendenceForStudents = async (studentList) => {
    const attendencePromises = studentList.map((student) =>
      fetchAttendenceForStudent(student._id)
    );
    const result = await Promise.all(attendencePromises);


    const updateAttendenceData = {};


    result.forEach(({ studentId, attendencePercentage }) => {
      updateAttendenceData[studentId] = attendencePercentage;
    });
    setAttendenceData(updateAttendenceData);
  };
  const fetchClassDetail = async() =>{
    if(selectedClass)
    {
      console.log(selectedClass)
      try {
        const response = await axios.get(`${baseApi}/class/single/${selectedClass}`);
        console.log(response)
        setSelectedClass(response.data.data)
      } catch (error) {
        console.log(error)
      }
      
    }
  }
  const fetchAttendenceForStudent = async (studentId) => {
    try {
      const response = await axios.get(`${baseApi}/attendence/${studentId}`);
      console.log("fetch attendence for students",response)
      const attendenceRecords = response.data.attendence;
      const totalClasses = attendenceRecords.length;
      console.log("attendence records",attendenceRecords)
      const presentCount = attendenceRecords.filter(
        (record) => record.status === "present"
      ).length;
      const attendencePercentage = totalClasses > 0 ? (presentCount / totalClasses) * 100 : 0;
      return { studentId, attendencePercentage };
    } catch (error) {
      console.error(
        `Error fetching attendence for student ${studentId}: `,
        error
      );
      return { studentId, attendencePercentage: 0 };
    }

    // console.log(response)
  };

  React.useEffect(() => {
    
    fetchClasses();
  }, []);
  React.useEffect(() => {
    fetchStudents();
    fetchClassDetail()
  }, [message, params]);

  return (
    <Box component={"div"}>
      {message && (
        <MessageSnackbar
          message={message}
          type={messageType}
          handleClose={handleMessageClose}
        />
      )}
      <Typography variant="h2" sx={{ textAlign: "center" }}>
        Student Attendence
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={6} md={4}>
          <Item>
            {" "}
            <Box
              component={"div"}
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                marginTop: "40px",
              }}
            >
              <TextField
                label="Search"
                value={params.search ? params.search : ""}
                onChange={(e) => {
                  handleSearch(e);
                }}
                // onBlur={formik.handleBlur}
              />
              <FormControl
                sx={{ width: "150px", marginBottom: "80px", marginLeft: "5px" }}
              >
                <InputLabel id="demo-simple-select-label">
                  Student Class
                </InputLabel>
                <Select
                  value={params.student_class ? params.student_class : ""}
                  label="Student Class"
                  onChange={(e) => {
                    handleClass(e);
                  }}
                >
                  <MenuItem value="">All</MenuItem>
                  {classes &&
                    classes.map((x) => {
                      return (
                        <MenuItem key={x._id} value={x._id}>
                          {x.class_text}({x.class_num})
                        </MenuItem>
                      );
                    })}
                </Select>
              </FormControl>
            </Box>
            <Box>{selectedClass && <Attende classId={selectedClass._id} handleMessage={handleMessage} message={message}/>}</Box>
          </Item>
        </Grid>
        <Grid item xs={6} md={8}>
          <Item>
            {" "}
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell align="right">Gender</TableCell>
                    <TableCell align="right">Guardian</TableCell>
                    <TableCell align="right">Guardian Phone</TableCell>
                    <TableCell align="right">Class</TableCell>
                    <TableCell align="right">Percentage</TableCell>
                    <TableCell align="right">View</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {students &&
                    students.map((student) => (
                      <TableRow
                        key={student._id}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell component="th" scope="row">
                          {student.name}
                        </TableCell>
                        <TableCell align="right">{student.gender}</TableCell>
                        <TableCell align="right">{student.parents}</TableCell>
                        <TableCell align="right">{student.phone_no}</TableCell>
                        <TableCell align="right">
                          {student.student_class
                            ? student.student_class.class_text
                            : "N/A"}
                        </TableCell>
                        <TableCell align="right">
                          {attendenceData[student._id] !== undefined ? `${attendenceData[student._id].toFixed(2)}%`
                            : "No Data"}
                        </TableCell>
                        <TableCell align="right"><Link to={`/school/attendence/${student._id}`}>Details</Link></TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Item>
        </Grid>
      </Grid>
    </Box>
  );
}
