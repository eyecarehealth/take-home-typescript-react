import { useFormContext } from "@/contexts";
import {
  Grid,
  Select,
  MenuItem,
  SelectChangeEvent,
  FormControl,
  InputLabel,
} from "@mui/material";

export type SelectOptionType = {
  label: string;
  value: string;
};

type SelectFormFieldProps = {
  name: string;
  label: string;
  options: SelectOptionType[];
  required: boolean
};

export function SelectFormField({
  label,
  name,
  options,
  required
}: SelectFormFieldProps) {
  const { setValue, watch, errors } = useFormContext();

  const value = watch(name) ?? "";

  const handleChange = (event: SelectChangeEvent<string>) => {
    const valueSelected = event.target.value;

    const selected = options.find(
      (item) => item.value === valueSelected
    );

    if (selected) {
      setValue(name, selected.value);
      setValue(`${name}Display`, selected.label);
    } else {
      setValue(name, "");
      setValue(`${name}Display`, "");
    }
  };

  const messageError = errors[name]?.message?.toString() ?? "";

  return (
    <Grid>
      <FormControl fullWidth required={required} size="small" error={!!messageError}>
        <InputLabel shrink>{label}</InputLabel>

        <Select
          value={value}
          label={label}
          onChange={handleChange}
          displayEmpty
        >
          <MenuItem value="">
            <em>Selecione...</em>
          </MenuItem>

          {options.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {messageError && (
        <p style={{color: 'red'}}>{messageError}</p>
      )}
    </Grid>
  );
}