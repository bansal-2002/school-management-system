/* eslint-disable react/prop-types */
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import { periodSchema } from "../../../yupSchema/periodSchema";
import { useEffect, useState } from "react";
import axios from "axios";
import { baseApi } from "../../../environment";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

export default function ScheduleEvent({ selectedClass,handleCloseEvent,handleNewMessage,selectedId,edit }) {
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);


  const period = [
    {
      id: 1,
      label: "Period 1(9:00-10:00 )",
      startTime: "9:00",
      endTime: "10:00",
    },
    {
      id: 2,
      label: "Period 1(10:00-11:00)",
      startTime: "10:00",
      endTime: "11:00",
    },
    {
      id: 3,
      label: "Period 1(11:00- 12:00)",
      startTime: "11:00",
      endTime: "12:00", 
    },
    {
      id: 4,
      label: "Period 1(12:00-13:00)",
      startTime: "12:00",
      endTime: "13:00",
    },

    // {id: 5,label: 'Lunch Break (10:00 AM - 11: 0 AM)',startTime: '01:0 AM',endTime: '02:0 PM'},

    // {id: 6, label: 'Period 1(10:00 AM - 11: 0 AM)',startTime: '02:0 AM',endTime: '03:0 PM'},
    // {id: 7,label: 'Period 1(10:00 AM - 11: 0 AM)',startTime: '03:0 AM',endTime: '04:0 PM'},
    // {id: 8,label: 'Period 1(10:00 AM - 11: 0 AM)',startTime: '10:0 AM',endTime: '11:0 PM'},
    // {id: 9,label: 'Period 1(10:00 AM - 11: 0 AM)',startTime: '10:0 AM',endTime: '11:0 PM'}
  ];
  

  const initialValues = {
    teacher: "",
    subject: "",
    period: "",
    date: new Date(),
  };
  const formik = useFormik({
    initialValues,
    validationSchema: periodSchema,

    onSubmit: (values) => {
      console.log(values);
      // console.log(Date())
      let date = new Date(values.date);
      let startTime = values.period.split(",")[0];
      let endTime = values.period.split(",")[1];
      let BACKEND_URL = `${baseApi}/schedule/create`
      if(edit)
      {
        BACKEND_URL = `${baseApi}/schedule/update/${selectedId}`
      }

      axios
        .post(BACKEND_URL, {
          ...values,
          selectedClass,
          startTime: new Date(date.setHours(startTime.split(":")[0],startTime.split(":")[1])),
          endTime: new Date(date.setHours(endTime.split(":")[0],endTime.split(":")[1]))
        })
        .then((res) => {
          console.log(res);
      
          handleNewMessage(res.data.message,"Success")
      
           formik.resetForm()
           handleCloseEvent()
        })
        .catch((e) => {
          console.log(e);
          handleNewMessage("Error in creaatiing new schedule","error")
        });
       
    },








    // onSubmit: (values) => {
    //   const [startHour, startMinute] = values.period.split(",")[0].trim().split(":").map(Number);
    //   const [endHour, endMinute] = values.period.split(",")[1].trim().split(":").map(Number);
    
    //   const selectedDate = new Date(values.date); // This should come from the DatePicker and be a real Date
    //   const startTime = new Date(selectedDate);
    //   startTime.setHours(startHour, startMinute, 0, 0); // DON'T mutate the original date
    
    //   const endTime = new Date(selectedDate);
    //   endTime.setHours(endHour, endMinute, 0, 0);
    
    //   axios.post(`${baseApi}/schedule/create`, {
    //     ...values,
    //     selectedClass,
    //     startTime,
    //     endTime
    //   })
    //   .then((res) => {
    //     handleNewMessage(res.data.message, "success");
    //     formik.resetForm();
    //     handleCloseEvent();
    //   })
    //   .catch((e) => {
    //     console.error("Schedule create error:", e);
    //     handleNewMessage("Error in creating new schedule", "error");
    //   });
    // }
    





  });
  const handleDelete = () =>{
    if(confirm("Are you sure you want to delete this period"))
    {
      axios.delete(`${baseApi}/schedule/delete/${selectedId}`).then(res=>{
        console.log(res)
        handleNewMessage(res.data.message,"Success")
        formik.resetForm()
        handleCloseEvent()
        
      }).catch(e=>{
        console.log(e)
        handleNewMessage("Error in delete new schedule", "error");
      })
    }
    
  }
  const handleCancel =()=>{
    formik.resetForm();
    handleCloseEvent()
    
  }

  const fetchData = async () => {
    const teacherResponse = await axios.get(
      `${baseApi}/teacher/fetch-with-query`,
      { params: {} }
    );
    const subjectResponse = await axios.get(`${baseApi}/subject/all`);
    // console.log(subjectResponse.data.data)
    setTeachers(teacherResponse.data.teachers);
    setSubjects(subjectResponse.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);
  const dateFormat=(date)=>{
    const dateHours = date.getHours();
    const dateMinutes = date.getMinutes();
    return `${dateHours}:${dateMinutes<10?'0':''}${dateMinutes}`

  }
  useEffect(()=>{
    if(selectedId)
    {
      axios.get(`${baseApi}/schedule/fetch/${selectedId}`).then(res=>{
        const start = new Date(res.data.data.startTime)
        const end = new Date(res.data.data.endTime)
        formik.setFieldValue("teacher",res.data.data.teacher)
        formik.setFieldValue("subject",res.data.data.subject)

        formik.setFieldValue("date",start)
        const finalFormattedTime = dateFormat(start)+', '+dateFormat(end)
        formik.setFieldValue("period",`${finalFormattedTime}`)
        console.log(finalFormattedTime)
        console.log(res)
      }).catch(e=>{
        console.log(e)
      })
    }
  },[selectedId])

  return (
    <>
      
      <Box
        component="form"
        sx={{
          "& > :not(style)": { m: 1 },
          display: "flex",
          flexDirection: "column",
          width: "40vw",
          minWidth: "500px",
          margin: "auto",
          background: "#fff",
          height: "100%",
          minHeight: "60%",
          padding: "40px",
          borderRadius: "10px",
          overflowY:'hidden',
          
        }}
        noValidate
        autoComplete="off"
        onSubmit={formik.handleSubmit}
      >
        {edit ?<Typography variant="h4">Edit Period</Typography>: <Typography variant="h4">Add new Period</Typography>}
       

        <FormControl sx={{maxWidth: '500px'}} >
          <InputLabel id="demo-simple-select-label">Teacher</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={formik.values.teacher}
            label="Teacher Name"
            name="teacher"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
          >
            {teachers &&
              teachers.map((x) => {
                return (
                  <MenuItem key={x._id} value={x._id}>
                    {x.name}
                  </MenuItem>
                );
              })}
          </Select>
        </FormControl>

        {formik.touched.teacher && formik.errors.teacher && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.teacher}
          </p>
        )}

        <FormControl sx={{maxWidth: '500px'}}  >
          <InputLabel id="demo-simple-select-label">Subject</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={formik.values.subject}
            label="Subject Name"
            name="subject"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
          >
            {subjects &&
              subjects.map((x) => {
                return (
                  <MenuItem key={x._id} value={x._id}>
                    {x.subject_name}
                  </MenuItem>
                );
              })}
          </Select>
        </FormControl>

        {formik.touched.subject && formik.errors.subject && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.subject}
          </p>
        )}

        <FormControl sx={{maxWidth: '500px'}}  >
          <InputLabel id="demo-simple-select-label">Periods</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={formik.values.period}
            label="Period"
            name="period"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
          >
            {period &&
              period.map((x) => {
                return (
                  <MenuItem key={x.id} value={`${x.startTime}, ${x.endTime}`}>
                    {x.label}
                  </MenuItem>
                );
              })}
          </Select>
        </FormControl>

        {formik.touched.period && formik.errors.period && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.period}
          </p>
        )}
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={["DatePicker"]}>
            <DatePicker
              label="Basic date picker"
              value={formik.values.date?dayjs(formik.values.date):null}
              onChange={(newValue)=>{
                formik.setFieldValue("date",newValue)
              }}
            />
          </DemoContainer>
        </LocalizationProvider>
        <Button type="submit" variant="contained" sx={{maxWidth: '500px'}}>
          Submit
        </Button>
        <Button type="button" variant="conatained" sx={{maxWidth: '500px',background:'red'}} onClick={handleDelete}>
          Delete
        </Button>
        <Button type="button" variant="outlined" sx={{maxWidth: '500px'}} onClick={handleCancel}>
          Cancel
        </Button>
      </Box>
    </>
  );
}
