/* eslint-disable @typescript-eslint/ban-ts-comment */
import * as React from "react";
import { styled } from "@mui/system";
import { useFormContext } from "@/contexts";
import { useAutocomplete } from "@mui/material";
export type OptionSelect = { label: string; value: string };

type AutocompleteProps = {
  name: string;
  label: string;
  options: OptionSelect[];
  value?: OptionSelect | null;
};
export const AutocompleteFormField: React.FC<AutocompleteProps> = ({
  name,
  options = [],
  label,
}) => {
  const [inputValue, setInputValue] = React.useState("");
  const { setValue, errors, watch } = useFormContext();

  const fieldValue = watch(name);
  const selectedOption =
    options.find((opt) => opt.value === fieldValue) ?? null;

  const {
    getRootProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions
  } = useAutocomplete({
    options,
    value: selectedOption, 
    inputValue,
    onInputChange: (_, newInputValue) => {
      setInputValue(newInputValue);
    },

    onChange: (_, newValue) => {
      if (newValue) {
        setValue(name, newValue.value);
        console.log('salvou: ',newValue)
      } else {
        setValue(name, "");
      }
    },

    isOptionEqualToValue: (option, value) => option.value === value.value,
  });

  const hasError = !!errors[name];
  const messageError = errors[name]?.message as string;

  return (
    <Layout>
      <StyledAutocomplete>
        <label style={{ marginLeft: 3, marginBottom: 5, display: "block" }}>
          {label}
        </label>

        <StyledInputRoot
          {...getRootProps()}
        >
          <StyledInput {...getInputProps()} />
        </StyledInputRoot>

        {groupedOptions.length > 0 && (
          <StyledListbox {...getListboxProps()}>
            {(groupedOptions as OptionSelect[]).map((option, index) => (
              <StyledOption
                //@ts-ignore
                key={option.value}
                {...getOptionProps({ option, index })}
              >
                {option.label}
              </StyledOption>
            ))}
          </StyledListbox>
        )}

        {hasError && <p style={{color: 'red'}}>{messageError}</p>}
      </StyledAutocomplete>
    </Layout>
  );
};

const blue = {
  100: "#DAECFF",
  200: "#99CCF3",
  400: "#3399FF",
  500: "#007FFF",
  600: "#0072E5",
  900: "#003A75",
};

const grey = {
  50: "#f6f8fa",
  100: "#eaeef2",
  200: "#d0d7de",
  300: "#afb8c1",
  400: "#8c959f",
  500: "#6e7781",
  600: "#57606a",
  700: "#424a53",
  800: "#32383f",
  900: "#24292f",
};

const StyledAutocomplete = styled("div")`
  position: relative;
`;

const StyledInputRoot = styled("div")(
  ({ theme }) => `
  font-family: IBM Plex Sans, sans-serif;
  font-weight: 400;
  border-radius: 8px;
  color: ${theme.palette.mode === "dark" ? grey[300] : grey[500]};
  background: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
  border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
  display: flex;
  gap: 5px;
  padding-right: 5px;
  overflow: hidden;
  width: 100%;

  &.focused {
    border-color: ${blue[400]};
  }

  &:hover {
    border-color: ${blue[400]};
  }

  &:focus-visible {
    outline: 0;
  }
`,
);

const StyledInput = styled("input")(
  ({ theme }) => `
  font-size: 0.875rem;
  font-family: inherit;
  font-weight: 400;
  line-height: 1.5;
  color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  background: inherit;
  border: none;
  border-radius: inherit;
  padding: 8px 12px;
  outline: 0;
  flex: 1 0 auto;
`,
);

const StyledListbox = styled("ul")(
  ({ theme }) => `
  background-color: white; 
  font-family: IBM Plex Sans, sans-serif;
  font-size: 0.875rem;
  box-sizing: border-box;
  padding: 6px;
  opacity: 100;
  margin: 12px 0;
  z-index: 1000; 
  max-width: 100$;
  border-radius: 12px;
  overflow: auto;
  outline: 0px;
  max-height: 300px;
  z-index: 1;
  position: absolute;
  left: 0;
  right: 0;
  background: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
  border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
  color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  `,
);

const StyledOption = styled("li")(
  ({ theme }) => `
  list-style: none;
  padding: 8px;
  border-radius: 8px;
  cursor: default;

  &:last-of-type {
    border-bottom: none;
  }

  &:hover {
    cursor: pointer;
  }

  &[aria-selected=true] {
    background-color: ${theme.palette.mode === "dark" ? blue[900] : blue[100]};
    color: ${theme.palette.mode === "dark" ? blue[100] : blue[900]};
  }

  &.Mui-focused,
  &.Mui-focusVisible {
    background-color: ${theme.palette.mode === "dark" ? grey[800] : grey[100]};
    color: ${theme.palette.mode === "dark" ? grey[300] : grey[900]};
  }

  &.Mui-focusVisible {
  }

  &[aria-selected=true].Mui-focused,
  &[aria-selected=true].Mui-focusVisible {
    background-color: ${theme.palette.mode === "dark" ? blue[900] : blue[100]};
    color: ${theme.palette.mode === "dark" ? blue[100] : blue[900]};
  }
  `,
);

const Layout = styled("div")`
  display: flex;
  flex-flow: column nowrap;
  widrh: 100%;
`;
