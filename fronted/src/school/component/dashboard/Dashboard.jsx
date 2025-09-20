import React, { useEffect,  useState } from 'react'
import axios from 'axios'
import { baseApi } from '../../../environment'
import {Box,Button,CardMedia,TextField,Typography} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit';


export default function Dashboard(){
  const [school,setSchool] = useState(null)
  const [edit,setEdit] = useState(false)
  //IMAGE HANDLING
  const [file, setFile] = useState(null);
  const [schoolName,setSchoolName] = useState(null)
  const [imageUrl, setImageUrl] = useState(null);
  
  const addImage = (event) => {
      const file = event.target.files[0];
      setImageUrl(URL.createObjectURL(file));
      setFile(file);
    };
    const fileInputRef = React.useRef(null);
    const handelClearFile = () => {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setFile(null);
      setImageUrl(null)
    };
  const handleEditSubmit = () =>{
    const fd = new FormData()
    fd.append("school_name",schoolName);
    if(file)
    {
      fd.append("image",file,file.name);
    }
    axios.patch(`${baseApi}/school/update`,fd).then(res=>{
      console.log("school edit",res)
      setEdit(false)
      fetchSchool();
      setImageUrl(null);
    }).catch(e=>{console.log(e)})
    // handelClearFile();
}
const cancelEdit = () =>{
  setEdit(false);
  handelClearFile()
}
const fetchSchool = () =>{
     axios.get(`${baseApi}/school/fetch-single`,{
     
     }).then(res=>{

        console.log(res)
        setSchool(res.data.school)
        setSchoolName(res.data.school.school_name);
        
      }).catch(e=>{
        console.log(e)
      })
    
  
  }

useEffect(()=>{
fetchSchool()
},[])
  return(
    <>
    <h1>Dashboard</h1>
    {edit && <><Box
        component="form"
        sx={{
          "& > :not(style)": { m: 1 },
          display: "flex",
          flexDirection: "column",
          width: "40vw",
          minWidth: "400px",
          margin: "auto",
          background: "#fff",
          height:'30%',
          minHeight: '30%',
          padding:'40px',
          borderRadius: '10px'
        }}
        noValidate
        autoComplete="off"
       
      >
        <Typography variant="h2" sx={{textAlign: "center",marginTop: "20px"}}>Register</Typography>
        <Typography>Add School Image</Typography>
        <TextField
          type="file"
          inputRef={fileInputRef}
          onChange={(event) => {
            addImage(event);
          }}
        />
        {imageUrl && (
          <Box>
            <CardMedia component={"img"} height={"100px"} image={imageUrl} />
          </Box>
        )}

        <TextField
          
          label="School Name"
          value={schoolName}
          onChange={(e)=>{
          setSchoolName(e.target.value)
          }}
        />
        <Button variant='contained' onClick={handleEditSubmit}>Submit Edit</Button>
        <Button variant='outlined'  onClick={cancelEdit}>Cancel Edit</Button>
        </Box></>}
    {school && 
    <Box sx={{height: '1200px',width: '100%',
      position: 'relative',
      background: `url(/images/uploaded/school/${school.school_image})`,
      backgroundSize: 'cover',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Typography variant='h2'>{school.school_name}</Typography>
      <Box component={'div'} sx={{ position: 'absolute', right: '10px',bottom: '10px'}}>
          <Button variant='outlined' sx={{borderRadius: '50%',color: 'black',background: '#fff',height: '60px'}} onClick={()=>{
            setEdit(true)
          }}><EditIcon/></Button>
      </Box>
    </Box>    
   
    }
    </>
  )
}
