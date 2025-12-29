import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { oauth2Service } from "../../services/oauth2";
import { OAuth2Error } from "../../types/oauth2";

const GoogleCallbackPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const hasProcessed = useRef(false);

  useEffect(() => {
    // Race condition koruması - sadece bir kez çalışsın
    if (isProcessing || hasProcessed.current) {
      return;
    }

    const handleCallback = async () => {
      setIsProcessing(true);
      hasProcessed.current = true;
      try {
        // URL'den error kontrolü
        const error = oauth2Service.getErrorFromUrl();
        if (error) {
          console.error("OAuth2 error from URL:", error);
          navigate("/auth/login", {
            state: { error: `OAuth2 hatası: ${error}` },
          });
          return;
        }

        // State token doğrulanması (callback sayfasında da kontrol)
        const urlState = oauth2Service.getStateFromUrl();
        const savedState = sessionStorage.getItem("stateToken");

        if (!urlState || !savedState || urlState !== savedState) {
          console.error("State token doğrulama hatası");
          sessionStorage.removeItem("stateToken");
          navigate("/auth/login", {
            state: { error: "Güvenlik doğrulaması başarısız oldu" },
          });
          return;
        }

        // URL'den code al
        const code = oauth2Service.getCodeFromUrl();
        if (!code) {
          navigate("/auth/login", {
            state: { error: "Authorization code bulunamadı" },
          });
          return;
        }

        // Callback'i işle (state token zorunlu)
        await oauth2Service.handleCallback(code, urlState);

        // Başarılı girişten sonra yönlendir
        const from =
          (location.state as { from?: { pathname?: string } })?.from
            ?.pathname || "/dashboard";
        navigate(from, { replace: true });
      } catch (error) {
        console.error("Callback handling error:", error);

        let errorMessage = "Giriş işlemi başarısız oldu";

        if (error instanceof OAuth2Error) {
          // OAuth2Error'dan kullanıcı dostu mesaj al
          errorMessage = error.message;
        } else if (error instanceof Error) {
          errorMessage = error.message;
        }

        navigate("/auth/login", {
          state: { error: errorMessage },
        });
      } finally {
        setIsProcessing(false);
      }
    };

    handleCallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate, location]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <p>Giriş yapılıyor...</p>
    </div>
  );
};

export default GoogleCallbackPage;
