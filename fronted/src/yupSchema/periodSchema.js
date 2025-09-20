import * as yup from 'yup';

export const periodSchema = yup.object({
    teacher: yup.string().required("Teacher name must be required"),
    subject: yup.string().required("Subject name must be required"),
    period: yup.string().required("Period must be required"),
    date: yup.date().required("Date must be required")
    
})