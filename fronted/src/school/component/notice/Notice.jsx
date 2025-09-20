import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import { noticeSchema } from "../../../yupSchema/noticeSchema";
import axios from "axios";
import { baseApi } from "../../../environment";
import { useState } from "react";
import { useEffect } from "react";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";

const Notice = () => {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const handleMessageClose = () => {
    setMessage("");
  };
  const [notice, setNotice] = useState();
  const [edit, setEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const handleEdit = (id, title,message,audience)=> {
    console.log(id);
    setEdit(true);
    setEditId(id);
    formik.setFieldValue("title", title);
    formik.setFieldValue("message", message);
    formik.setFieldValue("audience", audience);
  };
  const cancelEdit = () => {
    setEdit(false);
    setEditId(null);
    formik.resetForm();
  };
  const handleDelete = async (id) => {
    await axios
      .delete(`${baseApi}/notice/delete/${id}`)
      .then((res) => {
        setMessage(res.data.message);
        setMessageType("Success");
      })
      .catch((e) => {
        console.log(e);
        setMessage("Error");
        setMessageType("Error in deleting notice");
      });
  };
  const formik = useFormik({
    initialValues: { title: "", message: "", audience: "" },
    validationSchema: noticeSchema,
    onSubmit: (values) => {
      console.log(values);
      if (edit) {
        axios
          .patch(`${baseApi}/notice/update/${editId}`, { ...values })
          .then((res) => {
            console.log(res);
            setMessage(res.data.message);
            setMessageType("success");
            cancelEdit();
          })
          .catch((e) => {
            console.log(e);
            setMessage("Error in deleting notice");
            setMessageType("Error");
          });
      } else {
        axios
          .post(`${baseApi}/notice/create`, { ...values })
          .then((res) => {
            console.log(res);
            setMessage(res.data.message);
            setMessageType("success");
          })
          .catch((e) => {
            console.log(e);
            setMessage("Error in saving");
            setMessageType("Error");
          });
        formik.resetForm();
      }
    },
  });

  const fetchAllNotices = () => {
    axios
      .get(`${baseApi}/notice/all`)
      .then((res) => {
        setNotice(res.data.data);
        console.log(res);
      })
      .catch((e) => {
        console.log(e);
      });
  };

  useEffect(() => {
    fetchAllNotices();
  }, [message]);
  return (
    <>
      {message && (
        <MessageSnackbar
          message={message}
          type={messageType}
          handleClose={handleMessageClose}
        />
      )}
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
        {edit ? (
          <Typography
            variant="h3"
            sx={{ textAlign: "center", fontWeight: 700 }}
          >
            Edit Notice
          </Typography>
        ) : (
          <Typography
            variant="h3"
            sx={{ textAlign: "center", fontWeight: 700 }}
          >
            Add New Notice
          </Typography>
        )}

        <TextField
          name="title"
          label="Title"
          value={formik.values.title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.title && formik.errors.title && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.title}
          </p>
        )}

        <TextField
        multiline
        rows={4}
          name="message"
          label="Message"
          value={formik.values.message}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.message && formik.errors.message && (
          <p
            style={{
              color: "red",
              textTransform: "capitalize",
            }}
          >
            {formik.errors.message}
          </p>
        )}

        <FormControl sx={{ marginTop: "10px" }} fullWidth>
          <InputLabel id="demo-simple-select-label">Audience</InputLabel>
          <Select
            name="audience"
            fullWidth
            value={formik.values.audience}
            label="Audience"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            variant="filled"
          >
            <MenuItem value={""}>Select Audience</MenuItem>
            <MenuItem value={"teacher"}>Teacher</MenuItem>
            <MenuItem value={"student"}>Student</MenuItem>
          </Select>
        </FormControl>

        <Button variant="contained" type="submit">
          Submit
        </Button>
        {edit && (
          <Button
            onClick={() => {
              cancelEdit();
            }}
            variant="contained"
            type="button"
          >
            Cancel
          </Button>
        )}
      </Box>
      <Box
        component={"div"}
        sx={{ display: "flex", flexDirection: "row", flexWrap: "wrap" }}
      >
        {notice &&
          notice.map((x) => {
            return (<Paper key={x._id} sx={{ m: 2, p: 2 }}>
                <Box component={"div"}>
                  <Typography variant="h4"><b>Title: </b>{x.title} </Typography>
                  <Typography variant="h4"><b>Message: </b>{x.message} </Typography>
                  <Typography variant="h4"><b>Audience: </b>{x.audience} </Typography>
                </Box>
                <Box component={"div"}>
                  <Button onClick={() => {handleEdit(x._id, x.title, x.message,x.audience);}}><EditIcon /></Button>
                  <Button onClick={() => { handleDelete(x._id) }}sx={{ color: "red" }}><DeleteIcon /></Button>
                </Box>
              </Paper>
            );
          })}
      </Box>
    </>
  );
};

export default Notice;
