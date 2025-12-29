import * as yup from "yup";

export const registerSchema = yup.object().shape({
  name: yup.string().required("Adınızı giriniz"),
  email: yup
    .string()
    .email("Geçerli bir email adresi giriniz")
    .required("Email adresinizi giriniz"),
  password: yup
    .string()
    .min(8, "Şifreniz en az 8 karakter olmalıdır")
    .matches(/[A-Z]/, "Şifreniz en az bir büyük harf içermelidir")
    .matches(/[a-z]/, "Şifreniz en az bir küçük harf içermelidir")
    .matches(/[0-9]/, "Şifreniz en az bir sayı içermelidir")
    .required("Şifrenizi giriniz"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Şifreler eşleşmiyor")
    .required("Şifre tekrarınızı giriniz"),
});
