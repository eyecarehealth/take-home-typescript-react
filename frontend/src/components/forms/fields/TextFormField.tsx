'use client';

import { useFormContext } from "@/contexts";
import { Grid, TextField, TextFieldProps, Typography } from "@mui/material";
import { Controller } from "react-hook-form";

type TextFormFieldProps = {
  name: string;
  label: string;
} & TextFieldProps;

export const TextFormField = ({ name, label, ...rest }: TextFormFieldProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue="" 
      render={({
        field: { onChange, value, ...field },
        fieldState: { error },
      }) => {
        return (
          <Grid>
            <TextField
              label={label}
              onChange={onChange}
              value={value ?? ""} 
              error={!!error}
              {...field}
              {...rest}
            />

            {!!error && (
              <Typography
                sx={{ color: "error.main", fontSize: 12, mt: 0.5 }}
              >
                {error.message}
              </Typography>
            )}
          </Grid>
        );
      }}
    />
  );
};