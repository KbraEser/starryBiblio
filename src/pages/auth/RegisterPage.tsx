import { BsBook } from "react-icons/bs";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { Formik } from "formik";
import { registerSchema } from "../../validations/registerSchema";
import { apiClient } from "../../services/apiClient";

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const initialValues: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const validationSchema = registerSchema;

const handleSubmit = async (
  values: RegisterFormValues,
  { setSubmitting, setFieldError }: any
) => {
  try {
    // confirmPassword'ü API'ye göndermiyoruz, sadece doğrulama için kullanılıyor
    const { confirmPassword, ...registerData } = values;

    // API'ye kayıt isteği gönder
    // skipAuth: true çünkü kayıt işlemi için authentication gerekmez
    await apiClient.post<{ message: string; user?: any }>(
      "/auth/register",
      registerData,
      { skipAuth: true }
    );

    // Başarılı kayıt sonrası kullanıcıyı login sayfasına yönlendir
    // Başarı mesajı ile birlikte yönlendirme yapabiliriz
    window.location.href = "/auth/login";
  } catch (error: any) {
    // Hata durumunda hata mesajını kontrol et
    const errorMessage = error.message || "Kayıt işlemi başarısız oldu";

    // Backend'den gelen hata mesajına göre ilgili alana hata ekle
    if (errorMessage.toLowerCase().includes("email")) {
      setFieldError("email", "Bu email adresi zaten kullanılıyor");
    } else if (errorMessage.toLowerCase().includes("password")) {
      setFieldError("password", "Şifre gereksinimlerini karşılamıyor");
    } else if (errorMessage.toLowerCase().includes("name")) {
      setFieldError("name", "İsim alanı geçersiz");
    } else {
      // Genel hata mesajını email alanına ekle
      setFieldError("email", errorMessage);
    }
  } finally {
    // Form'un submit durumunu false yap (buton tekrar aktif olsun)
    setSubmitting(false);
  }
};

const RegisterPage = () => {
  const location = useLocation();
  const { error } = useAuth();

  const locationError = (location.state as { error?: string })?.error;
  const displayError = locationError || error;
  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-header">
          <div className="register-logo">
            <BsBook className="register-logo-icon" />
          </div>
          <h2 className="register-title">StarryBiblio'ya Kayıt Ol</h2>
          <p className="register-subtitle">
            Kayıt olun ve yeni dünyaları keşfedin
          </p>
        </div>
        {displayError && <div className="register-error">{displayError}</div>}
        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          validationSchema={validationSchema}
        ></Formik>
      </div>
    </div>
  );
};

export default RegisterPage;
