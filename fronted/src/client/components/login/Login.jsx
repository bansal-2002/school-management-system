import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { useFormik } from "formik";

import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import axios from "axios";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";
import { loginSchema } from "../../../yupSchema/loginSchema";
import { AuthContext } from "../../../context/authContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = React.useState("student");
  const navigate = useNavigate();
  const { login } = React.useContext(AuthContext);
  const [message, setMessage] = React.useState("");
  const [messageType, setMessageType] = React.useState("success");
  const handleMessageClose = () => {
    setMessage("");
  };
  const initialValues = {
    email: "",
    password: "",
  };
  const formik = useFormik({
    initialValues,
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      let URL;
      if (role === "student") {
        URL = "http://localhost:5001/api/student/login";
      } else if (role === "teacher") {
        URL = "http://localhost:5001/api/teacher/login";
      } else if (role === "school") {
        URL = "http://localhost:5001/api/school/login";
      }

      await axios.post(URL, { ...values })
        .then((res) => {
          const token = res.headers.get("Authorization");
          if (token) {
            localStorage.setItem("token", token);
          }
          const user = res.data.user;
          if (user) {
            localStorage.setItem("user", JSON.stringify(user));
            // localStorage.setItem("id", user._id)
            if (role === "teacher") {
              localStorage.setItem("schoolId", user.schoolId); // ✅ now works
            }
            login(user);
          }

          setMessage(res.data.message);
          setMessageType("success");
          formik.resetForm();
          navigate(`/${role}`);
        })
        .catch((err) => {
          setMessage("Email is already registered");
          setMessageType("error");
          console.log(err);
        });
    },
  });

  return (
    <Box
      component={"div"}
      sx={{
        background:
          "url(https://photographylife.com/wp-content/uploads/2014/06/Nikon-D810-Image-Sample-6.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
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
          height: "60vh",
          // minHeight: '80vh',

          padding: "40px",
          borderRadius: "10px",
          gap: "5px",
          marginBottom: "295px",
        }}
        noValidate
        autoComplete="off"
        onSubmit={formik.handleSubmit}
      >
        <Typography variant="h3" sx={{ textAlign: "center" }}>
          Login
        </Typography>
        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">Role</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={role}
            label="Role"
            onChange={(e) => {
              setRole(e.target.value);
            }}
          >
            <MenuItem value={"student"}>Student</MenuItem>
            <MenuItem value={"teacher"}>Teacher</MenuItem>
            <MenuItem value={"school"}>School</MenuItem>
          </Select>
        </FormControl>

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
        <Button variant="contained" type="submit">
          Submit
        </Button>
      </Box>
    </Box>
  );
}
