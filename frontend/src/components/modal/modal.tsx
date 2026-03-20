import {
  Box,
  IconButton,
  Modal as ModalComponentMui,
  Typography,
} from "@mui/material";
import { X } from "lucide-react";
import { ReactNode } from "react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 5,
  p: 4,
};

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  children: ReactNode;
};

export const Modal = ({
  onClose,
  open,
  description,
  title,
  children,
}: ModalProps) => {
  return (
    <ModalComponentMui
      open={open}
      onClose={onClose}
    >
      <Box sx={style}>
        <Typography id="modal-modal-title" variant="h6" component="h2">
          {title}
        </Typography>
        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          {description}
        </Typography>
        {children}
        <IconButton
        onClick={onClose}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
          }}
        >
          <X />
        </IconButton>
      </Box>
    </ModalComponentMui>
  );
};
