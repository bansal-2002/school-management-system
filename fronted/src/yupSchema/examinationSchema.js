import * as yup from 'yup';

export const examinationSchema = yup.object({
    examType: yup.string().required("Exam type nust be required"),
    subject: yup.string().required("Subject name must be required"),
    date: yup.date().required("Date must be required")
    
})