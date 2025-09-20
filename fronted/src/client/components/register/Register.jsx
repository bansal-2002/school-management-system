import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useFormik } from "formik";
import { registerSchema } from "../../../yupSchema/registerSchema";
import { Button, CardMedia, Typography } from "@mui/material";
import axios from "axios";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";

export default function Register() {
  const [file, setFile] = React.useState(null);
  const [imageUrl, setImageUrl] = React.useState(null);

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

  const initialValues = {
    school_name: "",
    email: "",
    owner_name: "",
    password: "",
    confirm_password: "",
  };
  const formik = useFormik({
    initialValues,
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      console.log(values);
      if(file)
      {

     
      const fd = new FormData();

      fd.append("image", file, file.name);
      fd.append("school_name", values.school_name);
      fd.append("email", values.email);
      fd.append("owner_name", values.owner_name);
      fd.append("password", values.password);
      await axios
        .post("http://localhost:5001/api/school/register", fd)
        .then((res) => {
          console.log(res);
          setMessage(res.data.message)
          setMessageType('success')
          formik.resetForm();
          handelClearFile();
        })
        .catch((err) => {
          setMessage("Email is already registered")
          setMessageType('error')
          console.log(err);
        });
      }
      else{
        setMessage("Please add School Image")
        setMessageType('error')
      }
    },
  });


  const [message,setMessage] = React.useState('')
  const [messageType,setMessageType] = React.useState('success')
  const handleMessageClose = () =>{
 setMessage('')
  }

  return (
    <Box component={'div'} sx={{background: "url(https://photographylife.com/wp-content/uploads/2014/06/Nikon-D810-Image-Sample-6.jpg)",backgroundSize:"cover",backgroundPosition:"center",minHeight:"100vh",display: "flex", 
      justifyContent: "center", 
      alignItems: "center",flexDirection: "column"}}>
    {message && 
      <MessageSnackbar message={message} type={messageType} handleClose={handleMessageClose} /> }
      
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
          height:'100%',
          minHeight: '60%',
          padding:'40px',
          borderRadius: '10px'
        }}
        noValidate
        autoComplete="off"
        onSubmit={formik.handleSubmit}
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
            <CardMedia component={"img"} image={imageUrl} />
          </Box>
        )}

        <TextField
          name="school_name"
          label="School Name"
          value={formik.values.school_name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.school_name && formik.errors.school_name && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.school_name}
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

        <TextField
          name="owner_name"
          label="Owner Name"
          value={formik.values.owner_name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.owner_name && formik.errors.owner_name && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.owner_name}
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
      </Box>
    </Box>
  );
}
