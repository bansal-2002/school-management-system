const Notice = require("../models/notice.model");

module.exports = {
  getAllNotice: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const getAllNotice = await Notice.find();
      res.status(200).json({
          success: true,
          message: "Successfully getting all Notices",
          data: getAllNotice,
        });
    } catch (error) {
      console.log(error);
      res
        .status(501)
        .json({
          success: false,
          message: "Server error in Getting all notices",
        });
    }
  },
  getTeacherNotice: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      console.log("schoolid for teacher")
      const getAllNotice = await Notice.find({audience:"teacher",school:schoolId});
      res.status(200).json({
          success: true,
          message: "Successfully getting all Notices",
          data: getAllNotice,
        });
    } catch (error) {
      console.log(error);
      res
        .status(501)
        .json({
          success: false,
          message: "Server error in Getting all notices",
        });
    }
  },
  getStudentNotice: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      // console.log("req user",req.user)
      // console.log("school id",schoolId)
      const getAllNotice = await Notice.find({audience:"student",school:schoolId});
      res.status(200).json({
          success: true,
          message: "Successfully getting all Notices",
          data: getAllNotice,
        });
    } catch (error) {
      console.log(error);
      res
        .status(501)
        .json({
          success: false,
          message: "Server error in Getting all notices",
        });
    }
  },
  getSingleNotice: async (req, res) => {
    try {
      const schoolId = req.user.schoolId;
      const noticeId = req.params.id;
      const noticeData = await Notice.findOne({
        school: schoolId,
        _id: noticeId,
      }).populate("attende");
      if (!noticeData) {
        return res.status(404).json({ success: false, message: "Notice not found", data: null });
      }
      res.status(200).json({
          success: true,
          message: "Successfully getting single notice",
          data: noticeData,
        });
    } catch (error) {
      console.error("getSingleNotice Error:", error.message, error);
      res.status(500).json({
          success: false,
          message: "Server error in Getting single notice",
        });
    }
  },
  createNotice: async (req, res) => {
    try {
      console.log(req.body);
      const newNotice = new Notice({
        school: req.user.schoolId,
        title: req.body.title,
        message: req.body.message,
        audience: req.body.audience,
      });
      await newNotice.save();
      res
        .status(200)
        .json({ success: true, message: "Successfully created the notice" });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, message: "server error in creating notice" });
    }
  },
  updateNoticeWithId: async (req, res) => {
    try {
      let id = req.params.id;
      console.log("Body:", req.body);
      const noticeAfterUpdate = await Notice.findOneAndUpdate(
        { _id: id },
        { $set: { ...req.body } }
      );
      // const noticeAfterUpdate = await Notice.findOne({_id:id})
      res
        .status(200)
        .json({
          success: true,
          message: "Successfully updated the notice",
          data: noticeAfterUpdate,
        });
    } catch (error) {
      console.log("error", error);
      return res
        .status(500)
        .json({ success: false, message: "server error in updating notice" });
    }
  },
  deleteNoticeWithId: async (req, res) => {
    try {
      let id = req.params.id;
      let schoolId = req.user.schoolId;
      await Notice.findOneAndDelete({ _id: id, school: schoolId });

      res
        .status(200)
        .json({ success: true, message: "Successfully deleted the notice" });
    } catch (error) {
      console.log(error);
      return res
        .status(500)
        .json({ success: false, message: "server error in deleting Notice" });
    }
  },
};
