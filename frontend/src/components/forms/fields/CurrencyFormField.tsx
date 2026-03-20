"use client";

import React from "react";
import { Controller } from "react-hook-form";
import TextField from "@mui/material/TextField";
import { Grid, Typography } from "@mui/material";
import { useFormContext } from "@/contexts";

type CurrencyFormFieldProps = {
  name: string;
  label: string;
};

const formatCurrency = (value: number) => {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

export const CurrencyFormField: React.FC<CurrencyFormFieldProps> = ({
  name,
  label,
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={0}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
          const onlyNumbers = event.target.value.replace(/\D/g, "");
          const numericValue = Number(onlyNumbers) / 100;
          onChange(numericValue);
        };

        return (
          <Grid>
            <TextField
              label={label}
              value={formatCurrency(value ?? 0)}
              onChange={handleChange}
              inputProps={{ inputMode: "numeric" }}
              fullWidth
              error={!!error}
            />

            {!!error && (
              <Typography sx={{ color: "error.main", fontSize: 12, mt: 0.5 }}>
                {error.message}
              </Typography>
            )}
          </Grid>
        );
      }}
    />
  );
};
