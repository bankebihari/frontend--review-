import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import api, { setAccessToken } from "../api/api";

/* Google OAuth */
import { GoogleLogin } from "@react-oauth/google";

/* Microsoft OAuth */
import { useMsal } from "@azure/msal-react";

export default function Login() {
  const navigate = useNavigate();
  const { instance } = useMsal();

  /* =========================
     NORMAL LOGIN
  ========================= */
  const handleLogin = async (values, { setSubmitting }) => {
  try {
    const res = await api.post("/auth/login", values);

    console.log("LOGIN RESPONSE:", res);
    console.log("LOGIN DATA:", res?.data);

    setAccessToken(res.data.token || res.data.access_token);

    toast.success("Login successful");
    navigate("/dashboard", { replace: true });
  } catch (err) {
    console.error("LOGIN ERROR FULL:", err);
    console.error("LOGIN ERROR RESPONSE:", err?.response);
    console.error("LOGIN ERROR DATA:", err?.response?.data);

    toast.error(err?.response?.data?.error || "Login failed");
  } finally {
    setSubmitting(false);
  }
  };

  /* =========================
     GOOGLE LOGIN
  ========================= */
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      if (!credentialResponse?.credential) {
        toast.error("Google credential missing");
        return;
      }

      const res = await api.post("/oauth/google/login", {
        credential: credentialResponse.credential,
      });

      setAccessToken(res.data.token || res.data.access_token);

      toast.success("Google login successful");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "Google login failed");
    }
  };

  /* =========================
     MICROSOFT LOGIN
  ========================= */
  const handleMicrosoftLogin = async () => {
    try {
      const response = await instance.loginPopup({
        scopes: ["openid", "profile", "email"],
      });

      const res = await api.post("/oauth/microsoft/login", {
        id_token: response.idToken,
      });

      setAccessToken(res.data.token || res.data.access_token);

      toast.success("Microsoft login successful");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Microsoft login error:", err);
      toast.error("Microsoft login failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card col-md-4 mx-auto shadow-sm p-4">
        <h4 className="text-center mb-3">Admin Login</h4>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={Yup.object({
            email: Yup.string().email("Invalid email").required("Required"),
            password: Yup.string().required("Required"),
          })}
          onSubmit={handleLogin}
        >
          {({ isSubmitting }) => (
            <Form>
              <Field
                className="form-control mb-2"
                name="email"
                placeholder="Email"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-danger small"
              />

              <Field
                type="password"
                className="form-control mb-2"
                name="password"
                placeholder="Password"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-danger small"
              />

              <button
                className="btn btn-primary w-100"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>

              <div className="text-end mt-2">
                <Link to="/forgot-password">Forgot password?</Link>
              </div>
            </Form>
          )}
        </Formik>

        <hr />

        <div className="d-flex justify-content-center mb-2">
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => toast.error("Google login failed")}
          />
        </div>

        <button
          className="btn btn-outline-dark w-100"
          onClick={handleMicrosoftLogin}
        >
          Login with Microsoft
        </button>

        <div className="text-center mt-3">
          <Link to="/register">Create account</Link>
        </div>
      </div>
    </div>
  );
}
