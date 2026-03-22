import { Button, Stack } from "@mui/material";

type ActionProps = {
  action: () => void;
  titleButton?: string;
};

export const Action = ({
  titleButton,
  action,
}: ActionProps) => {
  return (
    <Stack mt={3}>
      <Button onClick={action} variant="contained">
        {titleButton ?? "Confirmar"}
      </Button>
    </Stack>
  );
};
