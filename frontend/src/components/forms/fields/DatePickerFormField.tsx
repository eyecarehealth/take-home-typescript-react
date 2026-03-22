'use client';
import { useFormContext } from "@/contexts";
import { Grid, Input, InputProps } from "@mui/material";
import { Controller } from "react-hook-form";

type DatePickerFormFieldProps = {
  name: string,
  label: string
} & InputProps;

export const DatePickerFormField = ({ name, label, ...rest }: DatePickerFormFieldProps) => {
  const { control, setValue, watch, errors } = useFormContext();

  const formatShowValue = String(watch(name)).slice(0, 10);
  const errorMessage = errors[name]?.message as string ?? "" ; 
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { value },
      }) => {
        return (
          <Grid>
            <label style={{ fontSize: '12px' }}>{label}</label>
            <Input
              type="date"
              placeholder={label}
              onChange={(event) => {
                const inputValue = event.target.value;
                const isoDate = new Date(inputValue)?.toISOString();
                setValue(name, isoDate);
                setValue(`${name}Display`, value); 
              }}
              value={formatShowValue ?? value}
              {...rest}
            />
            {!!errors && errorMessage.length > 0 && <p style={{color: 'red'}}>{errorMessage}</p>} 
          </Grid>
        )
      }}
    />
  );
};