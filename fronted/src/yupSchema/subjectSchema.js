import * as yup from 'yup'
export const subjectSchema = yup.object({
    subject_name: yup.string().required("Subject is requireed field"),
    subject_codename: yup.string()
})