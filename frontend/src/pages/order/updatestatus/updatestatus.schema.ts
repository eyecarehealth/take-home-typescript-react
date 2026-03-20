import yup from "@/Extensions/schemas/yupConfig";

export const updateStatusSchema = yup.object().shape({
    status: yup.string().typeError('Status: Precisa ser informado').required('Status: Precisa ser informado')
}); 

export const updateStatusDefaultValues = {
    status: null
}