import { FormContextProvider, useAuthContext } from "@/contexts";
import { loginDefaultValues, loginValidationSchema } from "./login.schema";
import { FieldValues } from "react-hook-form";
import Login from "./Login";

export const LoginContainer = () => {
  const { login } = useAuthContext();

  const onSubmit = async (data: FieldValues) => {
    login({
      email: data.email,
      password: data.password,
    });
  }

  return (
    <FormContextProvider
      defaultValues={loginDefaultValues}
      validationSchema={loginValidationSchema}
      onSubmit={onSubmit}
    >
      <Login />
    </FormContextProvider>
  );
};
