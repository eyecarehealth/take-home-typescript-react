import yup from "@/Extensions/schemas/yupConfig";

export const upInsertProductValidationSchema = yup.object().shape({
  name: yup
    .string()
    .typeError("Nome: Precisa ser informado")
    .required("Nome: Precisa ser informado"),
  description: yup
    .string()
    .typeError("Descrição: Precisa ser informado")
    .required("Descrição: Precisa ser informado"),
  price: yup
    .number()
    .typeError("Preço: Precisa ser informado")
    .required("Preço: Precisa ser informado")
    .default(0)
    .min(1, "Valor precisa ser maior que 0 (zero)"),
  category: yup
    .string()
    .typeError("Categoria: Precisa ser informado")
    .required("Categoria: Precisa ser informado"),
  preparationTime: yup
    .string()
    .typeError("Tempo de preparo: Precisa ser informado")
    .required("Tempo de preparo: Precisa ser informado"),
  imageUrl: yup
    .string()
    .nullable()
    .notRequired()
    .default(null)
});

export const upInsertProductDefaultValues = {
  name: null,
  description: null,
  price: 0,
  category: null,
  preparationTime: null,
  imageUrl: null,
};
