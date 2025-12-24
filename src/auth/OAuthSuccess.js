import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function OAuthSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token);
      toast.success("Login successful");
      navigate("/dashboard");
    } else {
      toast.error("OAuth login failed");
      navigate("/login");
    }
  }, [params, navigate]);

  return <p className="text-center mt-5">Signing you in...</p>;
}
