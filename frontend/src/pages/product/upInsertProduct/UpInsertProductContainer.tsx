import { FormContextProvider } from "@/contexts";
import {
  upInsertProductDefaultValues,
  upInsertProductValidationSchema,
} from "./upInsert.porduct.schema";
import { UpInsertProduct } from "./UpInsertProduct";
import { GridValidRowModel } from "@mui/x-data-grid";
import { FieldValues } from "react-hook-form";
import {
  CreateProductPayload,
  UpdateProductPayload,
  useCreateProduct,
  useUpdateProduct,
} from "@/services/product";

type UpInsertProductContainerProps = {
  existsItem: Partial<GridValidRowModel> | undefined;
  onClose: () => void;
};

export const UpInsertProductContainer = ({
  existsItem,
  onClose,
}: UpInsertProductContainerProps) => {
  const isEditMode = Object.values(existsItem ?? "{}").length > 0;

  const { mutateAsync: createMutateAsync } = useCreateProduct(onClose);
  const { mutateAsync: updateMutateAsync } = useUpdateProduct(onClose);

  const onSubmit = async (values: FieldValues) => {
    const payload = {
      category: values?.category,
      description: values?.description,
      name: values?.name,
      preparationTime: values?.preparationTime,
      price: values?.price,
      imageUrl: values?.imageUrl ?? null
    };
    
    if (String(values?.imageUrl ?? "").length === 0) {
      delete payload.imageUrl 
    }

    if (isEditMode) {
      return await updateMutateAsync({
        data: payload as UpdateProductPayload,
        id: existsItem?.id,
      });
    }
    
    await createMutateAsync(payload as CreateProductPayload);
  };

  return (
    <div>
      <FormContextProvider
        defaultValues={existsItem ?? upInsertProductDefaultValues}
        validationSchema={upInsertProductValidationSchema}
        onSubmit={onSubmit}
      >
        <UpInsertProduct />
      </FormContextProvider>
    </div>
  );
};
