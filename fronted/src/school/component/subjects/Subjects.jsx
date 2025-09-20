import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import {subjectSchema} from "../../../yupSchema/subjectSchema.js"
import axios from 'axios'
import { baseApi } from "../../../environment";
import { useState } from "react";
import {useEffect} from 'react'



import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";


const Subject = () => {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const handleMessageClose = () =>{
    setMessage('')
     }
  const [subjects,setSubjects] = useState([])
  const [edit,setEdit] = useState(false)
  const [editId,setEditId] = useState(null)
  const handleEdit = (id,subject_name,subject_codename ) =>{
    console.log(id);
    setEdit(true);
    setEditId(id)
    formik.setFieldValue("subject_name",subject_name)
    formik.setFieldValue("subject_codename",subject_codename)
  }
  const cancelEdit = () =>{
    setEdit(false)
    setEditId(null)
    formik.resetForm()

  }
  const handleDelete = async(id) =>{
    
    await axios.delete(`${baseApi}/subject/delete/${id}`).then(res=>{

      setMessage(res.data.message);
      setMessageType("Success");
    }).catch(e=>{
      console.log(e);
      setMessage("Error");
      setMessageType("Error in deleting subject")
    })
 
  }
  const formik = useFormik({
    initialValues: {subject_name:"", subject_codename:""},
    validationSchema: subjectSchema,
    onSubmit:(values)=>
    {
      console.log(values)
      if(edit)
      {
        axios.patch(`${baseApi}/subject/update/${editId}`,{...values}).then((res)=>{
          console.log(`${baseApi}/subject/update/${editId}`)
          console.log(res)
          setMessage(res.data.message)
          setMessageType("success")
          cancelEdit()
        }).catch((e)=>{
          console.log(e)
          setMessage("Error in deleting subject")
          setMessageType("Error")
        })
      }
      else{
      axios.post(`${baseApi}/subject/create`,{...values}).then((res)=>{
        console.log(res)
        setMessage(res.data.message)
        setMessageType("success")
        
      }).catch((e)=>{
        console.log(e)
        setMessage("Error in saving")
        setMessageType("Error")
      })
      formik.resetForm()
    }
    }

  })


const fetchAllSubjectes = ()=>{
    axios.get(`${baseApi}/subject/all`).then((res)=>{
      setSubjects(res.data.data)
      console.log(res)
    }).catch(e=>{
      console.log(e)
    })
  }

  useEffect(()=>{
    fetchAllSubjectes()
  },[message])
  return (
    <>
    {message && 
          <MessageSnackbar message={message} type={messageType} handleClose={handleMessageClose} /> }
      <Typography variant="h2" sx={{textAlign: 'center',fontWeight:700}}>Subject</Typography>
      <Box
        component="form"
        sx={{
          "& > :not(style)": { m: 1 },
          display: "flex",
          flexDirection: "column",
          width: "30vw",
          minWidth: "230px",
          margin: "auto",
          background: "#fff",
          
        }}
        noValidate
        autoComplete="off"
        onSubmit={formik.handleSubmit}
      >
        {edit ? <Typography variant="h3" sx={{ textAlign: "center" ,fontWeight:700}}>
          Edit Subject
        </Typography>:
        <Typography variant="h3" sx={{ textAlign: "center" ,fontWeight:700}}>
        Add  New Subject
      </Typography>}
        

        <TextField
          name="subject_name"
          label="Subject Text"
          value={formik.values.subject_name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.subject_name && formik.errors.subject_name && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.subject_name}
          </p>
        )}

        <TextField
          name="subject_codename"
          label="Subject Number"
          value={formik.values.subject_codename}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.subject_codename && formik.errors.subject_codename && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.subject_codename}
          </p>
        )}
        <Button variant="contained" type="submit">
          Submit
        </Button> 
        {edit && <Button onClick={()=>{cancelEdit()}} variant="contained" type="button">
          Cancel
        </Button> }
        
      </Box>
      <Box component={'div'} sx={{display: 'flex',flexDirection:'row',flexWrap: 'wrap'}}>
        {subjects && subjects.map(x=>{
          return <Paper key={x._id} sx={{m:2,p:2}}>
            <Box component={'div'}> <Typography variant="h5">Subject: {x.subject_name} [{x.subject_codename}]</Typography></Box>
            <Box component={'div'}>
              <Button onClick={()=>{handleEdit(x._id,x.subject_name,x.subject_codename)}}><EditIcon/></Button>
              <Button onClick={()=>{handleDelete(x._id)}} sx={{color:'red'}}><DeleteIcon/></Button>
                </Box>
            
          </Paper>
        })}
      </Box>
    </>
  );
};

export default Subject;
