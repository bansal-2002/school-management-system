import * as yup from 'yup';

export const teacherSchema = yup.object({
    name: yup.string().required("name must be required"),
    email: yup.string().required("email must be required"),
    qualification: yup.string().required("qualification must be required"),
    age: yup.string().required("age must be required"),
    gender: yup.string().required("gender must be required"),
    // teacher_img: yup.string().url("Invalid URL").required("teacher image must be required"),
    password: yup.string().required("password must be required"),
    confirm_password: yup.string().oneOf([yup.ref('password')],"confirm password should be match from password")
})
export const teacherEditSchema = yup.object({
    name: yup.string().required("name must be required"),
    email: yup.string().required("email must be required"),
    qualification: yup.string().required("qualification must be required"),
    age: yup.string().required("age must be required"),
    gender: yup.string().required("gender must be required"),
    
})