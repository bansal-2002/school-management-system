import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useFormik } from "formik";
import {
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import axios from "axios";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";
import { studentSchema,studentEditSchema } from "../../../yupSchema/studentSchema";
import { baseApi } from "../../../environment";
import { useParams } from "react-router-dom";


import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';




export default function Students() {
  const [edit,setEdit] = React.useState(false)

  const [classes, setClasses] = React.useState([]);
  const [file, setFile] = React.useState(null);
  const [imageUrl, setImageUrl] = React.useState(null);
  const [editId,setEditId] = React.useState(null)
  // const schoolId = useParams().id;
  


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
  };


  const handleEdit = (id)=>{ 
    
    setEdit(true)
    setEditId(id)
    console.log(id)
    const filteredStudent = students.filter(x=>x._id===id)
    console.log(filteredStudent)

    
    formik.setFieldValue('name',filteredStudent[0].name)
    formik.setFieldValue('email',filteredStudent[0].email)
    formik.setFieldValue('student_class',filteredStudent[0].student_class?._id || "")
    formik.setFieldValue('age',filteredStudent[0].age)
    formik.setFieldValue('gender',filteredStudent[0].gender)
    formik.setFieldValue('parents',filteredStudent[0].parents)
    formik.setFieldValue('phone_no',filteredStudent[0].phone_no)

    // schoolId = filteredStudent[0].school
 
  }
  const handleDelete = async (id) =>{
    if(confirm("Are you sure you want to delete"))
    {
      await axios
      .delete(`${baseApi}/student/delete/${id}`)
      .then((res) => {
        console.log(res);
        setMessage(res.data.message);
        setMessageType("success");
        
      })
      .catch((err) => {
        setMessage("Error in Delete.");
        setMessageType("error");
        console.log(err);
      });
    }
   
  }
  const cancelEdit = () =>{
    setEdit(false)
    setEditId(null)
    formik.resetForm();
  }

  const initialValues = {
    name: "",
    email: "",
    student_class: "",
    age: "",
    gender: "",
    parents: "",
    phone_no: "",
    password: "",
    confirm_password: "",
  };
  const formik = useFormik({
    initialValues,
    validationSchema: edit?studentEditSchema:studentSchema,
    
    onSubmit: async (values) => {
      console.log(values);
      if(edit)
      {
        const fd = new FormData();
        fd.append("name", values.name);
        fd.append("email", values.email);
        fd.append("student_class", values.student_class);
        fd.append("age", values.age);
        fd.append("gender", values.gender);
        fd.append("parents", values.parents);
        fd.append("phone_no", values.phone_no);

        
        if(file)
        {
          fd.append("image", file, file.name);
        }
        if(values.password)
        {
          fd.append("password", values.password);
        }
        await axios
          .patch(`${baseApi}/student/update/${editId}`, fd)
          .then((res) => {
            console.log(res);
            setMessage(res.data.message);
            setMessageType("success");
            formik.resetForm();
            handelClearFile();
          })
          .catch((err) => {
            setMessage("Error in updating student");
            setMessageType("error");
            console.log(err);
          });
      }
    else{
      if (file) {
        const fd = new FormData();

        fd.append("image", file, file.name);
        fd.append("name", values.name);
        fd.append("email", values.email);
        fd.append("student_class", values.student_class);
        fd.append("age", values.age);
        fd.append("gender", values.gender);
        fd.append("parents", values.parents);
        fd.append("phone_no", values.phone_no);
        fd.append("password", values.password);
        

        await axios
          .post(`${baseApi}/student/register`, fd)
          .then((res) => {
            console.log(res);
            setMessage(res.data.message);
            setMessageType("success");
            formik.resetForm();
            handelClearFile();
          })
          .catch((err) => {
            setMessage("Error in creating new studnet");
            setMessageType("error");
            console.log(err);
          });
      } else {
        setMessage("Please add new student image");
        setMessageType("error");
      }
    }
    },
  });

  const [message, setMessage] = React.useState("");
  const [messageType, setMessageType] = React.useState("success");
  const handleMessageClose = () => {
    setMessage("");
  };

  const fetchClasses = () => {
    axios.get(`${baseApi}/class/all`)
      .then((res) => {
        setClasses(res.data.data);

      })
      .catch((e) => {
        console.log(e);
      });
  };


  const [params,setParams] = React.useState({})

  const handleClass = (e)=>{
    setParams((prevParams)=>({
      ...prevParams,student_class: e.target.value || undefined
    }))
  }
  const handleSearch = (e) =>{
    setParams((prevParams)=>({
      ...prevParams,
      search: e.target.value || undefined
    }))
  }

  const [students,setStudents] = React.useState()

  const fetchStudents = () => {
    axios.get(`${baseApi}/student/fetch-with-query`,{params: params})
      .then((res) => {
        console.log(res.data)
        
        setStudents(res.data.students);
      })
      .catch((e) => {
        console.log(e);
      });
  };

React.useEffect(()=>{
  fetchClasses();
},[])
  React.useEffect(() => {
    
    fetchStudents();
  }, [message,params]);


  


  return (
    <Box component={"div"}>
      {message && (
        <MessageSnackbar
          message={message}
          type={messageType}
          handleClose={handleMessageClose}
        />
      )}

      <Box
        component="form"
        sx={{
          "& > :not(style)": { m: 1 },
          display: "flex",
          flexDirection: "column",
          width: "40vw",
          minWidth: "400px",
          margin: "auto",
          background: "#fff",
          height: "100%",
          minHeight: "60%",
          padding: "40px",
          borderRadius: "10px",
        }}
        noValidate
        autoComplete="off"
        onSubmit={formik.handleSubmit}
      >
        {edit?<Typography variant="h4" sx={{textAlign: 'center',marginTop: '20px'}}>Edit Student</Typography>:<Typography variant="h2" sx={{ textAlign: "center", marginTop: "20px" }}>Add New Student</Typography> }

        
       
        <TextField
          type="file"
          inputRef={fileInputRef}
          onChange={(event) => {
            addImage(event);
          }}
        />
        {imageUrl && (
          <Box>
            <CardMedia component={"img"} image={imageUrl} />
          </Box>
        )}

        <TextField
          name="name"
          label="Name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.name && formik.errors.name && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.name}
          </p>
        )}

        <TextField
          name="email"
          label="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.email}
          </p>
        )}

        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">Student Class</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={formik.values.student_class}
            label="Student Class"
            name="student_class"
            onChange={formik.handleChange}
          >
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

        {formik.touched.student_class && formik.errors.student_class && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.student_class}
          </p>
        )}

        <TextField
          name="age"
          label="Age"
          value={formik.values.age}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.age && formik.errors.age && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.age}
          </p>
        )}

        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">Gender</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={formik.values.gender}
            label="Gender"
            name="gender"
            onChange={formik.handleChange}
           
          >
            <MenuItem value={"male"}>Male</MenuItem>
            <MenuItem value={"female"}>Female</MenuItem>
            <MenuItem value={"others"}>Others</MenuItem>
          </Select>
        </FormControl>
        {formik.touched.gender && formik.errors.gender && (
              <p
                style={{
                  color: "red",
                  textTransform: "capitalize",
                }}
              >
                {formik.errors.gender}
              </p>
            )}

        <TextField
          name="parents"
          label="Parents"
          value={formik.values.parents}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.parents && formik.errors.parents && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.parents}
          </p>
        )}

        <TextField
          name="phone_no"
          label="Phone No"
          value={formik.values.phone_no}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.phone_no && formik.errors.phone_no && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.phone_no}
          </p>
        )}

        <TextField
          type="password"
          name="password"
          label="Password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.password}
          </p>
        )}

        <TextField
          type="password"
          name="confirm_password"
          label="Confirm Password"
          value={formik.values.confirm_password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.confirm_password && formik.errors.confirm_password && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.confirm_password}
          </p>
        )}
        <Button variant="contained" type="submit">
          Submit
        </Button>
        {edit && <Button onClick={()=>{cancelEdit()}} variant="contained" type="button">
          Cancel
        </Button> }
      </Box>

      <Box component={'div'} sx={{display:'flex',flexDirection:'row',justifyContent:'center',marginTop: '40px'}}>
    
        <TextField
         
          label="Search"
          value={params.search?params.search:""}
          onChange={(e)=>{
            handleSearch(e)
          }}
          // onBlur={formik.handleBlur}
        />
        <FormControl sx={{width: '150px', marginBottom: '80px',marginLeft:'5px'}}>
          <InputLabel id="demo-simple-select-label">Student Class</InputLabel>
          <Select
           
            value={params.student_class?params.student_class:""}
            label="Student Class"
            
            onChange={(e)=>{
              handleClass(e)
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
      <Box component={'div'} sx={{display:'flex',flexDirection:'row',justifyContent:'center',marginTop: '40px'}}>

        {students && students.map(student=>{

          return (
            <Card key={student._id} sx={{ maxWidth: 345,marginRight: '10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="340"
          image={`/images/uploaded/student/${student.student_img}`}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
           <span style={{fontWeight: 700}}>Name: </span> {student.name}
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
          <span style={{fontWeight: 700}}>Email: </span> {student.email}
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
          <span style={{fontWeight: 700}}>Class: </span>{student.student_class ? student.student_class.class_text : 'N/A'}
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
          <span style={{fontWeight: 700}}>Age: </span>{student.age}
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
          <span style={{fontWeight: 700}}>Gender: </span> {student.gender}
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
          <span style={{fontWeight: 700}}>Father Name: </span> {student.parents}
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
          <span style={{fontWeight: 700}}>Phone No.: </span> {student.phone_no}
          </Typography>
            <Typography variant="body2" sx={{color: 'text.secondary'}}></Typography>
        </CardContent>
        <Button onClick={()=>{handleEdit(student._id)}}><EditIcon/></Button>
        <Button onClick={()=>{handleDelete(student._id)}} sx={{marginLeft: "10px"}}><DeleteIcon sx={{color:'red'}}/></Button>
      </CardActionArea>
    </Card>
          )
        })
        
       
        }

      </Box>
    </Box>
  );
}
