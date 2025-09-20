import * as yup from 'yup';


export const registerSchema = yup.object({
    school_name: yup.string().min(8,"School must contain 8 character").required("required"),
    email: yup.string().email("It must email").required(),
    owner_name: yup.string().required("owner name must be required"),
    password: yup.string().required("it must be required"),
    confirm_password: yup.string().oneOf([yup.ref('password')],"Confirm password should be same to password").required("required")
})