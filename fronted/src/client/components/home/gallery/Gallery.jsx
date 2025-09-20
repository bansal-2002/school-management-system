import * as React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import { Box } from '@mui/material';

import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import axios from 'axios'

export default function Gallery() {
  const [open, setOpen] = React.useState(false);
  const [schools,setSchools] = React.useState([])
  const [selectedSchool,setSelectedSchool] = React.useState(null)
  const handleOpen = (school) =>{
    setOpen(true)
    setSelectedSchool(school)
  }

  const handleClose =()=>{
    setOpen(false);
    setSelectedSchool(null);
  }
  

  React.useEffect(()=>{
    axios
    .get("http://localhost:5001/api/school/all", )
    .then((res) => {
     console.log(res.data )
      setSchools(res.data.schools)
      // setMessage(res.data.message)
      // setMessageType('success')
      // formik.resetForm();
     
    })  
    .catch((err) => {
      // setMessage("Email is already registered")
      // setMessageType('error')
      console.log("server error",err);
    });
  },[])
  return (
    <Box>
      <Typography variant='h3' sx={{marginTop: '40px', textAlign: 'center '}}>Registered School</Typography>
    <ImageList sx={{ width: "100%", height: "auto", marginTop: '20px '}}>
      {schools.map((school) => (
        <ImageListItem key={school.school_image}>
          <img
            srcSet={`./images/uploaded/school/${school.school_image}?w=248&fit=crop&auto=format&dpr=2 2x`}
            src={`./images/uploaded/school/${school.school_image}?w=248&fit=crop&auto=format`}
            alt={school.title}
            loading="lazy"
            onClick={()=>{handleOpen(school)}}
          />
          <ImageListItemBar
            title={school.school_name}
            
            position="below"
          />
        </ImageListItem>
      ))}
    </ImageList>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
     
      >
        <Box component={'div'}  sx={{position:'absolute',top:'50%',left: '50%',transform: 'translate(-50%,-50%)',background:'#fff',height:'68%',width: 'auto ',border: 'none',outline: 'none'}}>
        
          <Typography id="modal-modal-description" sx={{ mt: 2,marginTop: '20px' }}>
            {selectedSchool && selectedSchool.school_name} 

          </Typography>
          <img
            // srcSet={`./images/uploaded/school/${selectedSchool && selectedSchool.img}?w=248&fit=crop&auto=format&dpr=2 2x`}
            src={selectedSchool && `./images/uploaded/school/${selectedSchool.school_image}`}
            style={{height: '90%',marginTop: '20px'}}
            alt={"alt"}
            
          />
        </Box>
      </Modal>
    </Box>
  );
}


