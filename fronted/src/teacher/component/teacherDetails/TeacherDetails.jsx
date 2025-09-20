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
  const [teacherDetails, setTeacherDetails] = React.useState(null);

  const fetchteacherDetail = async () => {
    try {
      const response = await axios.get(`${baseApi}/teacher/fetch-single`);
      console.log(response.data);
      setTeacherDetails(response.data.teacher);
    } catch (error) {
      console.log("fetching teacher details error", error);
    }
  };

  React.useEffect(() => {
    fetchteacherDetail();
  }, []);

  return (
    <>
      {teacherDetails && (
        <>
          <CardMedia
            sx={{ height: "400px",width: "400px",margin: "auto",borderRadius: "50%" }}
            image={`./images/uploaded/teacher/${teacherDetails.teacher_img}`}
            title="green iguana"
          />

          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableBody>
                <TableRow>
                  <TableCell>Name: </TableCell>
                  <TableCell>{teacherDetails.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Email: </TableCell>
                  <TableCell>{teacherDetails.email}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Age: </TableCell>
                  <TableCell>{teacherDetails.age}</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>Gender: </TableCell>
                  <TableCell>{teacherDetails.gender}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Qualification: </TableCell>
                  <TableCell>{teacherDetails.qualification}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </>
  );
}
