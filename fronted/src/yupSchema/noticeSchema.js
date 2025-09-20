import * as yup from 'yup'
export const noticeSchema = yup.object({
    title: yup.string().required("Title is required"),
    message: yup.string().min(8, "Atleast 8 characters are required.").required("Message is required"),
    audience: yup.string().required("Audience is required field.")
})