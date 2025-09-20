import axios from "axios";
import { useEffect, useState } from "react";
import { baseApi } from "../../../environment";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

export default function Attende({ classId,handleMessage,message }) {
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const fetchTeacher = async() => {
   await axios.get(`${baseApi}/teacher/fetch-with-query`, { params: {} })
      .then((res) => {
        setTeachers(res.data.teachers);
        console.log(res);
      })
      .catch((e) => {
        console.log(e);
      });
  };
  const handleSubmit = async () => {
    try {
      if(selectedTeacher){
        const res = await axios.patch(`${baseApi}/class/update/${classId}`, {
        attende: selectedTeacher,
      });
      console.log(res);
      handleMessage("Successfully save the Attendee","success")
      }
      else{
        alert("Please select a teacher first.")
      }
      
    } catch (error) {
      console.log(error);
    }
  };
  const [attende, setAttende] = useState(null)
  const fetchClassDetail = async () => {
    if (classId) {
      // console.log(selectedClass);
      try {
        const response = await axios.get(`${baseApi}/class/single/${classId}`);
        console.log(response);
        setAttende(response.data.data.attende?response.data.data.attende: null)
      } catch (error) {
        console.log(error);
      }
    }
  };
  useEffect(() => {
    console.log(classId, typeof classId);
    fetchClassDetail();
    fetchTeacher();
  }, [classId,message]);
  return (
    <>
      <h1>Attendee</h1>
      {attende && <Box sx={{display:'flex',flexDirection:'row',justifyContent: 'center'}}>
        <Typography variant="h5">Attende Teacher: </Typography>
        <Typography variant="h5">{attende.name}</Typography>
      </Box>}
      
      <Box>
        <FormControl
          sx={{ width: "150px", marginBottom: "80px", marginLeft: "5px" }}
        >
          <InputLabel id="demo-simple-select-label">Select Teacher</InputLabel>
          <Select
            value={selectedTeacher}
            label="Select Teacher"
            onChange={(e) => {
              setSelectedTeacher(e.target.value);
            }}
          >
            <MenuItem value="">Select Teacher</MenuItem>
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
        <Button onClick={handleSubmit}>{attende?"Change Attendee":"Select Attendee"}</Button>
        
      </Box>
    </>
  );
}
