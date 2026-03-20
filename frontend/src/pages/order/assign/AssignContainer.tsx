import { FormContextProvider } from "@/contexts";
import { Stack } from "@mui/material";
import { Assign } from "./Assign";
import { assignDefaultValues, assignSchemaValidation } from "./assign.schema";
import {
  useAssignDeliveryPerson,
  useDeliveryPersons
} from "@/services";
import { SelectOptionType } from "@/components/forms/fields/SelectFormField";

type AssignContainer = {
  onClose: () => void;
  id?: string;
};

export const AssignContainer = ({ onClose, id }: AssignContainer) => {
  const { data: delivereyPersons } = useDeliveryPersons({
    limit: 100,
    page: 0,
    onlyActive: true
  });
  const { mutateAsync } = useAssignDeliveryPerson(onClose);
  
  const deliveryPersonMapped = delivereyPersons?.data?.map((person) => ({
    label: person.name,
    value: person.id,
  })) as SelectOptionType[];

  return (
    <Stack spacing={2}>
      <FormContextProvider
        defaultValues={assignDefaultValues}
        validationSchema={assignSchemaValidation}
        onSubmit={async (values) => {
          await mutateAsync({
            data: {
              deliveryPersonId: values?.deliveryPersonId,
            },
            id: id!,
          });
        }}
      >
        <Assign deliveryPersons={deliveryPersonMapped} />
      </FormContextProvider>
    </Stack>
  );
};
