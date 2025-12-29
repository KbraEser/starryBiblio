import { useAuth } from "../../hooks/useAuth";
import { useLocation, Link } from "react-router-dom";
import { BsBook } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import "./LoginPage.css";

const LoginPage = () => {
  const { loginWithGoogle, isLoading, error } = useAuth();
  const location = useLocation();

  // location.state'den gelen error'u al (callback sayfasından yönlendirilmişse)
  const locationError = (location.state as { error?: string })?.error;
  const displayError = locationError || error;

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">
            <BsBook className="auth-logo-icon" />
          </div>
          <h2 className="auth-title">StarryBiblio'ya Hoş Geldiniz</h2>
          <p className="auth-subtitle">
            Kitaplarınızı keşfedin ve okuma listenizi oluşturun
          </p>
        </div>

        {/* Error Message */}
        {displayError && <div className="auth-error">{displayError}</div>}

        {/* Form */}
        <div className="auth-form">
          <button
            type="button"
            onClick={loginWithGoogle}
            disabled={isLoading}
            className={`google-button ${isLoading ? "loading" : ""}`}
          >
            {!isLoading && (
              <>
                <FcGoogle className="google-icon" />
                <span className="google-button-text">Google ile Giriş Yap</span>
              </>
            )}
            {isLoading && "Yükleniyor..."}
          </button>
        </div>

        {/* Footer Link */}
        <p className="auth-link">
          Hesabınız yok mu? <Link to="/auth/register">Kayıt olun</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
