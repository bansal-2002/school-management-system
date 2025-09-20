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

import ScheduleEvent from "./scheduleEvent";
import axios from "axios";
import { baseApi } from "../../../environment";
import MessageSnackbar from "../../../basic utility component/snackbar/MessageSnackbar";
const localizer = momentLocalizer(moment);
import { Dialog, DialogContent } from "@mui/material";
// const generateEvent = (
//   id,
//   subject,
//   teacher,startHours,startMinutes, endHours,endMinutes
// ) => ({
//   id,
//   title: `Subject: ${subject}, Teacher: ${teacher}`,
//   start: new Date(new Date().setHours(startHours, startMinutes, 0, 0)),
//   end: new Date(new Date().setHours(endHours, endMinutes, 0, 0)),
//   // allDay: true,
// });

// const myEventsList = [
//   generateEvent(1, "History", "Thor", 9, 10, 10, 5),
//   generateEvent(2, "English", "Captain America", 10, 5, 10, 55),
//   generateEvent(3, "Hindi", "Batman", 10, 55, 11, 45),
//   generateEvent(4, "Math", "Antman", 11, 45, 12, 30),
//   generateEvent(5, "Geography", "Ironman", 13, 30, 14, 20),
//   generateEvent(6, "Economics", "Thanos", 14, 20, 15, 10),
//   generateEvent(7, "Environment", "Groot", 15, 10, 16, 0),
//   generateEvent(8, "Social Science", "Spiderman", 16, 0, 16, 50),
// ];

const Schedule = () => {
  const [view, setView] = useState();
  const [newPeriod, setNewPeriod] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [classes, setClasses] = useState([]);
  const date = new Date();

  const myEventsList = [
    {
      id: 1,
      title: "Subject: History, Teacher: Hamid",
      start: new Date(date.setHours(11, 30)),
      end: new Date(date.setHours(12, 30)),
    },
    {
      id: 2,
      title: "Subject: Hindi, Teacher: Jack",
      start: new Date(date.setHours(12, 30)),
      end: new Date(date.setHours(13, 30)),
    },
   
  ];
  const [event, setEvent] = useState([]);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const handleCloseEvent = () => {
    setNewPeriod(false);
    setEdit(false);
    setSelectedId(null);
  };
  const handleMessageClose = () => {
    setMessage("");
  };

  const handleNewMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
  };


  const [selectedId, setSelectedId] = useState(null);
  const [edit, setEdit] = useState(false);
  const handleSelectEvent = (event) => {
    setEdit(true);
    setSelectedId(event.id);
    console.log(event);
  };

  useEffect(() => {
    axios
      .get(`${baseApi}/class/all`)
      .then((res) => {
        // console.log(res.data)
        setClasses(res.data.data);
        setSelectedClass(res.data.data[0]._id);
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
  }, [selectedClass, message]);

  return (
    <div style={{ padding: "20px" }}>
      {message && (
        <MessageSnackbar
          message={message}
          type={messageType}
          handleClose={handleMessageClose}
        />
      )}
      <h1>Schedule</h1>
      <FormControl fullWidth>
        {/* <InputLabel id="demo-simple-select-label">Select Class</InputLabel> */}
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
      <Button onClick={() => setNewPeriod(true)}>Add new period</Button>
      {(newPeriod || edit) && (
        <ScheduleEvent
          selectedClass={selectedClass}
          handleCloseEvent={handleCloseEvent}
          handleNewMessage={handleNewMessage}
          edit={edit}
          selectedId={selectedId}
        />
      )}

      {/* <Dialog open={newPeriod} onClose={handleCloseEvent}>
        <DialogContent>
          <ScheduleEvent
            selectedClass={selectedClass}
            handleCloseEvent={handleCloseEvent}
            handleNewMessage={handleNewMessage}
          />
        </DialogContent>
      </Dialog> */}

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
        onSelectEvent={handleSelectEvent}
        startAccessor="start"
        endAccessor="end"
        // showMultiDayTimes
        style={{ height: "80vh", width: "100%" }}
      />
    </div>
  );
};

export default Schedule;
