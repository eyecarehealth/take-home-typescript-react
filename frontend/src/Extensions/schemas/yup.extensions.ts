import { StringSchema } from "yup";

declare module "yup" {
  interface StringSchema {
    phoneNumberValidate(): StringSchema;
  }
}

StringSchema.prototype.phoneNumberValidate = function () {
  return this.test(
    "phoneNumberValidate",
    "Número de telefone inválido",
    function (value) {
      if (!value) {
        return true;
      }
      return validatePhoneNumber(value);
    },
  );
};

function validatePhoneNumber(phone: string): boolean {
  const cleanedPhone = phone.replace(/\D/g, "");
  const phoneRegex = /^\d{11}$/;
  return phoneRegex.test(cleanedPhone);
}
