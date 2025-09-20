import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { baseApi } from "../../../environment";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { PieChart } from "@mui/x-charts/PieChart";
import {
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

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

export default function AttendenceDetails() {
  const navigate = useNavigate();
  const [present, setPresent] = useState(0);
  const [absent, setAbsent] = useState(0);

  // const { studentId } = useParams().id;


  const [studentDetails,setStudentDetails] = useState(null);
  const [attendenceData, setAttendenceData] = useState([]);


  // let studentId = "";
  const fetchStudentDetails = async () => {
    try {
      const response = await axios.get(`${baseApi}/student/fetch-single`);
      // console.log("response student detaiols",response.data);
      // studentId = response.data.student;

      setStudentDetails(response.data.student)
     
    } catch (error) {
      console.log("fetching teacher details error", error);
    }
  };


  const convertDate = (dateData) => {
    const date = new Date(dateData);
    return (
      date.getDate() + "-" + (+date.getMonth() + 1) + "-" + date.getFullYear()
    );
  };

  
  const fetchAttendenceData = async (studentId) => {
    try {
    
      const res = await axios.get(`${baseApi}/attendence/${studentId}`);  
      console.log(res)
      setAttendenceData(res.data.attendence);
      
      const respData = res.data.attendence;
      if (respData) {
        let presentCount = 0;
        let absentCount = 0;

        respData.forEach((attendence) => {
          if (attendence.status === "present") {
            presentCount++;
          } else if (attendence.status === "absent") {
            absentCount++;
          }
        });
        setPresent(presentCount);
        setAbsent(absentCount)
      }
    } catch (error) {
      console.log("Error in fetching student data", error);
      
    }
  };
  useEffect(()=>{
      fetchStudentDetails();
  },[])
  useEffect(() => {

     if (!studentDetails?._id) return; // guard clause
    if(studentDetails)
    {
      console.log("student id in fronted",studentDetails._id)
      fetchAttendenceData(studentDetails._id);
    }
    
  }, [studentDetails]);

  return (
    <>
      <h1>Attendence Details</h1>
      <Grid container spacing={2}>
        <Grid size={6} sx={{marginTop:"40px"}}>
          <Item>
            <PieChart
              series={[
                {
                  data: [
                    { id: 0, value: present, label: "Present" },
                    { id: 1, value: absent, label: "Absent" },
                  ],
                },
              ]}
              width={200}
              height={200}
              
            />
          </Item>
        </Grid>
        <Grid size={6} sx={{marginTop:"40px"}}>
          <Item>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell align="right">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {attendenceData.map((attendence) => (
                    <TableRow
                      key={attendence._id}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {convertDate(attendence.date)}
                      </TableCell>
                      <TableCell align="right">{attendence.status}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Item>
        </Grid>
      </Grid>
    </>
  );
}
