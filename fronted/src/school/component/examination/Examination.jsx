import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useFormik } from "formik";
import { examinationSchema } from "../../../yupSchema/examinationSchema";
import { printValue } from "yup";
import dayjs from "dayjs";
import axios from "axios";
import { baseApi } from "../../../environment";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";

export default function Examination() {
  const [examinations, setExaminations] = useState([]);
  const [subjects,setSubjects] = useState([]);
  const [classes, setClasses] = useState([])
  const [selectedClass,setSelectedClass] = useState("")

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  
  const handleMessageClose = () => {
    setMessage("");
  };
    const handleNewMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
  };
  const handleDelete = async(id) =>{
    const confirm = window.confirm('Are you sure you want to delete exmaination')
      if(confirm)
      {
       try {
         const res = await axios.delete(`${baseApi}/examination/delete/${id}`)
         console.log(res)
         setMessage(res.data.message)
         setMessageType("success");
       } catch (error) {
        console.log(error)
       
        setMessage("Error in deleting examination")
        setMessageType("error")
       }
         
      } 
  }
  const [editId,setEditId] = useState(null);
  const handleEdit = async(id) =>{
    try {
      // const res = await axios.post(`${baseApi}/examination/update/${id}`)
      setEditId(id)
      const selectedExamination = examinations.filter(x=>x._id===id)
      // console.log(selectedExamination)
      formik.setFieldValue("date",selectedExamination[0].examDate)
      formik.setFieldValue("subject",selectedExamination[0].subject._id)
      formik.setFieldValue("examType",selectedExamination[0].examType)
      

    } catch (error) {
      console.log(error)
    }
    
  }
  const handleEditCancel = () =>{
    setEditId(null)
    formik.resetForm()
  }
  const dateFormat=()=>{
    const date = new Date()
    // const dateHours = date.getHours();
    // const dateMinutes = date.getMinutes();
    return date.getDate()+"-"+(1+date.getMonth())+"-"+date.getFullYear()

  } 

   const initialValues = {
    date: "",
    subject: "",
    examType: "",
  };

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: examinationSchema,
    onSubmit: async(value) => {
      try {
        let URL = `${baseApi}/examination/create`
        let method = axios.post
        if(editId)
        {
          URL = `${baseApi}/examination/update/${editId}`
          method = axios.put
        }
        console.log(value);
        const response = await  method(URL,{date: value.date,subjectId:value.subject,classId: selectedClass,examType: value.examType})
        console.log(response) 
        setMessage(response.data.message)
        setMessageType("success")
        formik.resetForm()
        
      } catch (error) {
        console.log(error)
        setMessage("Error in saving new Examination")
        setMessageType("error")
      }
    },
  });
  const fetchSubjectAll = async()=>{
    try {
      const response = await axios.get(`${baseApi}/subject/all`)
      setSubjects(response.data.data)
    console.log(response)
    } catch (error) {
      console.log(error)
    }
  }
  const fetchExamination = async()=>{
    try {
      // const classId = "68556ee6b9aecb0eb8933a94";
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
  },[message,selectedClass])

  return (
    <>
     {message && (<MessageSnackbar
              message={message}
              type={messageType}
              handleClose={handleMessageClose}
            />
          )}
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
        <Box
          component="form"
          onSubmit={formik.handleSubmit}
          noValidate
          autoComplete="off"
          sx={{ width: "24vw", minWidth: "310px", margin: "auto" }}
        >
          {editId?<Typography variant="h4">update Exam</Typography>: <Typography variant="h4">Add new Exam</Typography>}
          
          <LocalizationProvider dateAdapter={AdapterDayjs} fullWidth>
            <DemoContainer components={["DatePicker"]} fullWidth>
              <DatePicker
                fullWidth
                label="Basic date picker"
                value={formik.values.date ? dayjs(formik.values.date) : null}
                onChange={(newValue) => {
                  formik.setFieldValue("date", newValue);
                }}
              />
            </DemoContainer>
          </LocalizationProvider>
         
          <FormControl  sx={{ marginTop: "10px" }} fullWidth>
        <InputLabel id="demo-simple-select-label">Subject</InputLabel>
        <Select
          name="subject"
            fullWidth
            value={formik.values.subject}
            label="Subject"
           
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="filled"
        >
          {subjects && subjects.map((x)=>{
            return(
              <MenuItem key={x._id} value={x._id}>{x.subject_name}</MenuItem>
            )
          })}
        </Select>
      </FormControl>
          {formik.touched.subject && formik.errors.subject && (
            <p style={{ color: "red", textTransform: "capitalize" }}>
              {formik.errors.subject}
            </p>
          )}
          <TextField
            name="examType"
            fullWidth
            value={formik.values.examType}
            sx={{ marginTop: "20px" }}
            onChange={formik.handleChange}
            onBlur={formik.handleChange}
            label="Exam Type"
            variant="filled"
          />
          {formik.touched.examType && formik.errors.examType && (
            <p style={{ color: "red", textTransform: "capitalize" }}>
              {formik.errors.examType}
            </p>
          )}
          
          <Button variant="contained" sx={{ marginTop: "20px" }} type="submit">
            Submit
          </Button>
          {editId && <Button variant="outlined" sx={{ marginTop: "20px" }} type="button" onClick={handleEditCancel}>
            Cancel
          </Button>}
        </Box>
      </Paper>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="right">Exam Date</TableCell>
              <TableCell align="right">Subject</TableCell>
              <TableCell align="right">Exam Type</TableCell>
              <TableCell align="right">Actions</TableCell>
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
                <TableCell align="right">
                <Button variant="contained" sx={{background:"tomato"}} onClick={()=>handleEdit(examination._id)}>Edit</Button>
                <Button variant="contained" sx={{background: "red"}} onClick={()=>handleDelete(examination._id)} >Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Button >Add New Exam</Button>
    </>
  );
}
