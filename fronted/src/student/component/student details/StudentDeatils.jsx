import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";

import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import axios from "axios";
import { baseApi } from "../../../environment";
import { CardMedia } from "@mui/material";

export default function BasicTable() {
  const [studentDetails,setStudentDetails] = React.useState(null);

  const fetchStudentDetails = async () => {
    try {
      const response = await axios.get(`${baseApi}/student/fetch-single`);
      console.log(response.data);
      
      setStudentDetails(response.data.student);
    } catch (error) {
      console.log("fetching teacher details error", error);
    }
  };

  React.useEffect(() => {
    fetchStudentDetails();
  }, []);

  return (
    <>
      {studentDetails && (
        <>
          <CardMedia
            sx={{ height: "400px",width: "400px",margin: "auto",borderRadius: "50%" }}
            image={`./images/uploaded/student/${studentDetails.student_img}`}
            title="green iguana"
          />

          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650, marginLeft:35 }} aria-label="simple table">
              <TableBody>
                <TableRow>
                  <TableCell>Name: </TableCell>
                  <TableCell>{studentDetails.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Class: </TableCell>
                  <TableCell>{studentDetails.student_class.class_text}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Email: </TableCell>
                  <TableCell>{studentDetails.email}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Age: </TableCell>
                  <TableCell>{studentDetails.age}</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>Gender: </TableCell>
                  <TableCell>{studentDetails.gender}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Parent Name: </TableCell>
                  <TableCell>{studentDetails.parents}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Phone No.: </TableCell>
                  <TableCell>{studentDetails.phone_no}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </>
  );
}
