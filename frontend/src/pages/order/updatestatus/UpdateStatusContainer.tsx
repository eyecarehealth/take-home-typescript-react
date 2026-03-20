import { FormContextProvider } from "@/contexts";
import { Stack } from "@mui/material";
import { Updatestatus } from "./Updatestatus";
import {
  updateStatusDefaultValues,
  updateStatusSchema,
} from "./updatestatus.schema";
import { useUpdateOrderStatus } from "@/services";

type UpdatestatusContainerProps = {
  onClose: () => void;
  id?: string;
};

export const UpdatestatusContainer = ({
  onClose,
  id,
}: UpdatestatusContainerProps) => {
  const { mutateAsync } = useUpdateOrderStatus(onClose);

  return (
    <Stack spacing={2}>
      <FormContextProvider
        defaultValues={updateStatusDefaultValues}
        validationSchema={updateStatusSchema}
        onSubmit={async (values) => {
          await mutateAsync({
            data: {
              status: values?.status,
            },
            id: id!,
          });
        }}
      >
        <Updatestatus />
      </FormContextProvider>
    </Stack>
  );
};
