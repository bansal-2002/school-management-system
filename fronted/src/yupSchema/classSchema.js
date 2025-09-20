import * as yup from 'yup'
export const classSchema = yup.object({
    class_text: yup.string().required(),
    class_num: yup.string().required()
})