import { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box,  FormControl, InputLabel, MenuItem, Select } from "@mui/material";

import axios from "axios";
import { baseApi } from "../../../environment";


export default function Examination() {
  const [examinations, setExaminations] = useState([]);

  const [classes, setClasses] = useState([])
  const [selectedClass,setSelectedClass] = useState("")



  
  
 

  const dateFormat=()=>{
    const date = new Date()

    return date.getDate()+"-"+(1+date.getMonth())+"-"+date.getFullYear()

  } 

  

;
  const fetchSubjectAll = async()=>{
    try {
      const response = await axios.get(`${baseApi}/subject/all`)
  
    console.log(response)
    } catch (error) {
      console.log(error)
    }
  }
  const fetchExamination = async()=>{
    try {
 
      if(selectedClass)
      {
        const res = await axios.get(`${baseApi}/examination/class/${selectedClass}`)
        setExaminations(res.data.examinations)
        // res.status(200).json({success: true, message: "Exam fetched successfully"})
        console.log(res)
      }
      
    } catch (error) {
      console.log(error)
      // res.status(500).json({success: false,message: "error occured in exam fetching"})
    }
    
  }

  const fetchAllClasses = async()=>{
    try {
      const response = await axios.get(`${baseApi}/class/all`)
      console.log(response)
      setClasses(response.data.data)
      setSelectedClass(response.data.data[0]._id)
    // console.log(response)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    fetchAllClasses()
  },[])

  useEffect(()=>{
    fetchExamination();
    fetchSubjectAll(); 
  },[selectedClass])

  return (
    <>
    
    <Paper>
      <Box>
         <FormControl  sx={{ marginTop: "10px",minWidth: "210px" }} >
        <InputLabel id="demo-simple-select-label">Class</InputLabel>
        <Select
      
            fullWidth
            value={selectedClass}
            label="Class"
            onChange={(e)=>{setSelectedClass(e.target.value)}}
            
        >
          {classes && classes.map((x)=>{
            return(
              <MenuItem key={x._id} value={x._id}>{x.class_num}</MenuItem>
            )
          })} 
        </Select>
      </FormControl>
      </Box>
    </Paper>
      <Paper>
       
      </Paper>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="right">Exam Date</TableCell>
              <TableCell align="right">Subject</TableCell>
              <TableCell align="right">Exam Type</TableCell>
              
            </TableRow>
          </TableHead>
          <TableBody>
            {examinations.map((examination) => (
              <TableRow
                key={examination._id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell align="right" component="th" scope="row">
                  {dateFormat(examination.examDate)}
                </TableCell>
                <TableCell align="right">{examination.subject?examination.subject.subject_name  :""}</TableCell>
                <TableCell align="right">{examination.examType}</TableCell>
              
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    
    </>
  );
}
