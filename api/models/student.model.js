const  mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    school: {type: mongoose.Schema.ObjectId,ref:'School'},
    email: {type: String,required: true},
    name: {type: String,required: true},
    student_class: {type: mongoose.Schema.ObjectId,ref:'Class'},
    // student_class: {type: String,required: true},
    age: {type: Number,required: true},
    gender:{type: String,required: true},
    parents: {type: String,required: true},
    phone_no: {type: Number,required: true},
    student_img: {type: String,required: true},
    password:{ type: String,required: true},
    // confirm_password: Yup.string()
    // .when("password", {
    //   is: (val) => val && val.length > 0,  // If password is filled
    //   then: Yup.string()
    //     .required("Confirm password is required")
    //     .oneOf([Yup.ref("password"), null], "Passwords must match"),
    //   otherwise: Yup.string().notRequired(),
    // }),

    createdAt: {type: Date, default: new Date()}

})
module.exports = mongoose.model("Student",studentSchema)

