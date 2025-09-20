import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import {
  Button,
  FormControl,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

// import ScheduleEvent from "./scheduleEvent";
import axios from "axios";
import { baseApi } from "../../../environment";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";
import ScheduleEvent from "../../../school/component/schedule/scheduleEvent";





const localizer = momentLocalizer(moment);
const ScheduleTeacher = () => {
  const [view, setView] = useState();

  const [selectedClass, setSelectedClass] = useState("");
  const [classes, setClasses] = useState([]);
  // const date = new Date();

  // const myEventsList = [
  //   {
  //     id: 1,
  //     title: "Subject: History, Teacher: Hamid",
  //     start: new Date(date.setHours(11, 30)),
  //     end: new Date(date.setHours(12, 30)),
  //   },
  // ];
  const [event, setEvent] = useState([]);




  // const handleNewMessage = (msg, type) => {
  //   setMessage(msg);
  //   setMessageType(type);
  // };


  // const [selectedId, setSelectedId] = useState(null);
  // const [edit, setEdit] = useState(false);
  // const handleSelectEvent = (event) => {
  //   setEdit(true);
  //   setSelectedId(event.id);
  //   console.log(event);
  // };

  useEffect(() => {
    axios
      .get(`${baseApi}/class/all`)
      .then((res) => {
        console.log(`${baseApi}/class/all`)
        console.log(res.data)
        setClasses(res.data.data);
        // setSelectedClass(res.data.data[0]._id);
      })
      .catch((e) => {
        console.log("fetch class error", e);
      });
  }, []);
  useEffect(() => {
    if (selectedClass) {
      axios
        .get(`${baseApi}/schedule/fetch-with-class/${selectedClass}`)
        .then((res) => {
          console.log(res.data.data);
          // const today = new Date();
          const resData = res.data.data.map((x) => {
            return {
              id: x._id,
              title: `Subject: ${x.subject.subject_name},Teacher: ${x.teacher.name}`,
              start: new Date(x.startTime),
              end: new Date(x.endTime),
            };
          });
          console.log(resData);
          setEvent(resData);
        })
        .catch((e) => {
          console.log(e);
        });
    }
  }, [selectedClass]);

  return (
    <div >
      
      <h1>Schedule</h1>
      <FormControl fullWidth>

        <Typography variant="h5">Select Class</Typography>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={selectedClass}
          // label="Period"

          onChange={(e) => {
            setSelectedClass(e.target.value);
          }}
        >
          {classes &&
            classes.map((x) => {
              return (
                <MenuItem key={x._id} value={`${x._id}`}>
                  {x.class_text}
                </MenuItem>
              );
            })}
        </Select>
      </FormControl>

      <Calendar
        defaultView="week"
        view={view}
        views={["week", "day", "agenda"]}
        localizer={localizer}
        step={30}
        onView={(newView) => {
          console.log("New View:", newView);
          setView(newView);
        }}
        timeslots={1}
        defaultDate={new Date()}
        min={new Date(new Date().setHours(8, 0, 0, 0))}
        max={new Date(new Date().setHours(16, 0, 0, 0))}
        events={event}
    
        startAccessor="start"
        endAccessor="end"
        // showMultiDayTimes
        style={{ height: "80vh", width: "100%" }}
      />
    </div>
  );
};

export default ScheduleTeacher;
