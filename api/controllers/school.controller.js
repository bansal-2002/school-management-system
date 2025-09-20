const formidable = require("formidable")
const path = require("path");
const School = require("../models/school.model");
const fs = require("fs");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { scheduler } = require("timers/promises");
require("dotenv").config();
module.exports = {
  
  registerSchool: async (req, res) => {
    try {
      const form = new formidable.IncomingForm({multiples: true});
      form.parse(req, async (err, fields, files) => {
        const school = await School.findOne({email: fields.email[0]})
        if(school)
        {
          return res.status(409).json({success: false,message: "email is already registered"})
        }else{
        const photo = files.image[0];
        let filePath = photo.filepath;
        let originalFileName = photo.originalFilename.replace(" ", "_");
        let newPath = path.join(
          __dirname,
          process.env.SCHOOL_IMAGE_PATH,
          originalFileName
        );

        let photoData = fs.readFileSync(filePath);
        fs.writeFileSync(newPath, photoData);

        let salt = bcrypt.genSaltSync(10);
        let hashPassword = bcrypt.hashSync(fields.password[0], salt);
        const newSchool = new School({
          school_name: fields.school_name[0],
          email: fields.email[0],
          owner_name: fields.owner_name[0],
          school_image: originalFileName,
          password: hashPassword,
        });
        let savedSchool = await newSchool.save();
        res.status(200).json({
          success: true,
          data: savedSchool,
          message: "School is registered successfully",
        });
      }
      });
    } catch (error) {
      console.log("error", error);
      res
        .status(500)
        .json({ success: false, message: "School " });
    }
  },
  loginSchool: async (req, res) => {
  
    try {
      const school = await School.findOne({ email: req.body.email });
      if (school) {
        const auth = bcrypt.compareSync(req.body.password, school.password);
        if (auth) {
          const jwtSecret = process.env.JWT_SECRET;
          const token = jwt.sign
            ({
              id: school._id,
              schoolId: school._id,
              school_name: school.school_name,
              owner_name: school.owner_name,
              image_url: school.school_image,
              role:"SCHOOL"
            },
            jwtSecret)
          

          res.header("Authorization", token);
          res.status(200).json({
            success: true,
            message: "Login Successfully",
            token,
            user: {
              id: school._id,
              schoolId: school._id, 
              school_name: school.school_name,
              owner_name: school.owner_name,
              image_url: school.school_image,
              role: "SCHOOL",
            },
          });
        } else {
          res
            .status(401)
            .json({ success: false, message: "Password is not correct" });
        }
      } else {
        res
          .status(401)
          .json({ success: false, message: "Email is not registered" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error [School Login]",
      });
    }
  },
  getAllSchools: async (req, res) => {

    const schools = await School.find().select(
      ['-password', '-_id', '-email', '-owner_name','-createdAt']
      
    );
    res.status(200).json({
      success: true,
      message: "success in fetching all schools",
      schools,
    });
  },
  getSchoolOwnData: async (req, res) => {
    // console.log(req.user.id)
    // console.log("User ID:", req.user.id);   
    try {
      const id = req.user.id; // role
      const school = await School.findOne({ _id: id }).select(['-password']);
      if (school) {
        res.status(200).json({ success: true, school });
      } else {
        res.status(404).json({ success: false, message: "School not found" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        message: "Internal server error [ GET OWN SCHOOL DATA] ",
      });
    }
  },
  updateSchool: async (req, res) => {
    try {
      const id = req.user.id;
    //  console.log(id)
      const form = new formidable.IncomingForm({multiples: true});
      form.parse(req, async (err, fields, files) => {
        if(err)
        {
          return res.status(500).json({success: false,message: 'Error parsing the data'})
        }
        const school = await School.findOne({ _id: id });
        // console.log(files)
        if (files.image) {
          console.log(files)
          const photo = files.image[0];
          let filePath = photo.filepath;
          let originalFileName = photo.originalFilename.replace(" ", "_");

          if (school.school_image) {
            let oldImagePath = path.join(
              __dirname,
              process.env.SCHOOL_IMAGE_PATH,
              school.school_image
            );
            if (fs.existsSync(oldImagePath)) {
              fs.unlinkSync(oldImagePath, (error) => {
                console.log("error deleting old image", error);
              });
            }
          }

          let newPath = path.join(
            __dirname,
            process.env.SCHOOL_IMAGE_PATH,
            originalFileName
          );

          let photoData = fs.readFileSync(filePath);
          fs.writeFileSync(newPath, photoData);
          Object.keys(fields).forEach((key) => {
            school[key] = fields[key][0];
          });
          school.school_image = originalFileName;
          await school.save();
          res.status(200).json({
              success: true,
              message: "School Image updated successfully",
              school,
            });
          
        }
        else{
          school['school_name'] = fields.school_name[0];
        }
      
      });
    } catch (error) {
      console.log("error", error);
      res
        .status(500)
        .json({ success: false, message: "School registered successfully" });
    }
  },
};
