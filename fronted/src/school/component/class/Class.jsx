import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import { classSchema } from "../../../yupSchema/classSchema";
import axios from 'axios'
import { baseApi } from "../../../environment";
import { useState } from "react";
import {useEffect} from 'react'

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";


const Class = () => {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const handleMessageClose = () =>{
    setMessage('')
     }
  const [classes,setClasses] = useState()
  const [edit,setEdit] = useState(false)
  const [editId,setEditId] = useState(null)
  const handleEdit = (id,class_text,class_num ) =>{
    console.log(id);
    setEdit(true);
    setEditId(id)
    formik.setFieldValue("class_text",class_text)
    formik.setFieldValue("class_num",class_num)
  }
  const cancelEdit = () =>{
    setEdit(false)
    setEditId(null)
    formik.resetForm()

  }
  const handleDelete = async(id) =>{
    
    await axios.delete(`${baseApi}/class/delete/${id}`).then(res=>{
      setMessage(res.data.message);
      setMessageType("Success");
    }).catch(e=>{
      console.log(e);
      setMessage("Error");
      setMessageType("Error in deleting class")
    })
 
  }
  const formik = useFormik({
    initialValues: {class_text:"", class_num:""},
    validationSchema: classSchema,
    onSubmit:(values)=>
    {
      console.log(values)
      if(edit)
      {
        axios.patch(`${baseApi}/class/update/${editId}`,{...values}).then((res)=>{
          console.log(res)
          setMessage(res.data.message)
          setMessageType("success")
          cancelEdit()
        }).catch((e)=>{
          console.log(e)
          setMessage("Error in deleting class")
          setMessageType("Error")
        })
      }
      else{
      axios.post(`${baseApi}/class/create`,{...values}).then((res)=>{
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


const fetchAllClasses = ()=>{
    axios.get(`${baseApi}/class/all`).then((res)=>{
      setClasses(res.data.data)
      console.log(res)
    }).catch(e=>{
      console.log(e)
    })
  }

  useEffect(()=>{
    fetchAllClasses()
  },[message])
  return (
    <>
    {message && 
          <MessageSnackbar message={message} type={messageType} handleClose={handleMessageClose} /> }
      <h1>Class</h1>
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
          // height: "40vh",
          // minHeight: '80vh',

          // padding: "40px",
          // borderRadius: "10px",
          // gap: "5px",
          // marginBottom: "350px",
        }}
        noValidate
        autoComplete="off"
        onSubmit={formik.handleSubmit}
      >
        {edit ? <Typography variant="h3" sx={{ textAlign: "center" ,fontWeight:700}}>
          Edit Class
        </Typography>:
        <Typography variant="h3" sx={{ textAlign: "center" ,fontWeight:700}}>
        Add  New Class
      </Typography>}
        

        <TextField
          name="class_text"
          label="Class Text"
          value={formik.values.class_text}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.class_text && formik.errors.class_text && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.class_text}
          </p>
        )}

        <TextField
          name="class_num"
          label="Class Number"
          value={formik.values.class_num}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.class_num && formik.errors.class_num && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.class_num}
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
        {classes && classes.map(x=>{
          return <Paper key={x._id} sx={{m:2,p:2}}>
            <Box component={'div'}> <Typography variant="h5">Class: {x.class_text} [{x.class_num}]</Typography></Box>
            <Box component={'div'}>
              <Button onClick={()=>{handleEdit(x._id,x.class_text,x.class_num)}}><EditIcon/></Button>
              <Button onClick={()=>{handleDelete(x._id)}} sx={{color:'red'}}><DeleteIcon/></Button>
                </Box>
          </Paper>
        })}
      </Box>
    </>
  );
};

export default Class;
