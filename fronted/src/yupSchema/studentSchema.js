import * as yup from 'yup';


export const studentSchema = yup.object({

    email: yup.string().email("It must email").required(),
    name: yup.string().required("Name must be required"),
    student_class: yup.string().required("Class must be required"),
    age: yup.number().required("Age must be required"),
    gender: yup.string().required("Age must be required"),
    parents: yup.string().required("Parents name should be required"),
    phone_no: yup.string().required("Phone number must be required").min(9,"must min required 9 charcter").max(11,"not more then 11 charcter"),
    // student_img: yup.string().required("image must required"),
    password: yup.string().required("it must be required"),
    confirm_password: yup.string().oneOf([yup.ref('password')],"Confirm password should be same to password").required("required")
})
export const studentEditSchema = yup.object({

    email: yup.string().email("It must email").required(),
    name: yup.string().required("Name must be required"),
    student_class: yup.string().required("Class must be required"),
    age: yup.number().required("Age must be required"),
    gender: yup.string().required("Age must be required"),
    parents: yup.string().required("Parents name should be required"),
    phone_no: yup.string().required("Phone number must be required").min(9,"must min required 9 charcter").max(11,"not more then 11 charcter"),
    // student_img: yup.string().required("image must required"),
    password: yup.string(),
    confirm_password: yup.string().oneOf([yup.ref('password')],"Confirm password should be same to password").required("confirm password is reuired")
})


