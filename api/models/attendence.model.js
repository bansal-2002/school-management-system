const mongoose = require("mongoose")

const attendenceSchema = new mongoose.Schema({
    school: {type: mongoose.Schema.ObjectId,ref:"School"},
    student: {type: mongoose.Schema.ObjectId,ref: "Student"},
    class: {type: mongoose.Schema.ObjectId,ref:"Class"},
    date: {type: Date},
    status: {type: String,enum: ["present","absent"],default:'absent'},
    createdAt: {type: Date,default: new Date()}

})
module.exports = mongoose.model("Attendence",attendenceSchema)