import React, { ReactNode } from "react";
import {
  Drawer as DrawerComponent,
  DrawerProps,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { X } from "lucide-react";

type CustomDrawerProps = {
  open: boolean;
  title?: string;
  description?: string;
  onClose: () => void;
  anchor?: DrawerProps["anchor"];
  children: ReactNode;
} & DrawerProps;

const Drawer: React.FC<CustomDrawerProps> = ({
  open,
  onClose,
  title,
  description,
  anchor = "right",
  children,
  ...rest
}) => {
  return (
    <DrawerComponent anchor={anchor} open={open} onClose={onClose} PaperProps={{sx: {width: '400px'}}}  {...rest}>
      <Stack p={2}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mb={3}
        >
          <Stack>
            {title && (
              <Typography fontSize="22px" fontWeight="bold">
                {title}
              </Typography>
            )}
            {description && (
              <Typography fontSize="14px" fontWeight="normal">
                {description}
              </Typography>
            )}
          </Stack>
          <IconButton onClick={onClose}>
            <X />
          </IconButton>
        </Stack>
        {children}
      </Stack>
    </DrawerComponent>
  );
};

export default Drawer;
