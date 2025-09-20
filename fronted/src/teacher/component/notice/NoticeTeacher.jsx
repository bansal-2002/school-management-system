import {
  Box,
  Paper,
  Typography,
} from "@mui/material";
import axios from "axios";
import { baseApi } from "../../../environment";
import { useState } from "react";
import { useEffect } from "react";

const NoticeTeacher = () => {
  const [notice, setNotice] = useState();

  const fetchAllNotices = () => {
    axios
      .get(`${baseApi}/notice/teacher`)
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
  }, []);
  return (
    <>
      <h1>Notice</h1>
      <Box
        component={"div"}
        sx={{ display: "flex", flexDirection: "row", flexWrap: "wrap" }}
      >
        {notice &&
          notice.map((x) => {
            return (
              <Paper key={x._id} sx={{ m: 2, p: 2 }}>
                <Box component={"div"}>
                  <Typography variant="h6"><b>Title: </b>{x.title}{" "}</Typography>
                  <Typography variant="h6"><b>Message: </b>{x.message}{" "}</Typography>
                  <Typography variant="h6"><b>Audience: </b>{x.audience}{" "}</Typography>
                </Box>
              </Paper>
            );
          })}
      </Box>
    </>
  );
};

export default NoticeTeacher;
