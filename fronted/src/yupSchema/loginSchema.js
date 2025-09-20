import * as yup from 'yup';


export const loginSchema = yup.object({
    email: yup.string().email("It must email").required(),
    password: yup.string().required("it must be required"),
})