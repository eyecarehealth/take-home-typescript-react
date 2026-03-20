import yup from "@/Extensions/schemas/yupConfig";

export const assignSchemaValidation = yup.object().shape({
    deliveryPersonId: yup.string().typeError('Entregador: Precisa ser informado').required('Entregador: Precisa ser informado')
}); 

export const assignDefaultValues = {
    deliveryPersonId: null
}