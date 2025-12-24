import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import api from "../api/api";
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const email = state?.email;

  if (!email) navigate("/forgot-password");

  return (
    <div className="container mt-5">
      <div className="card col-md-4 mx-auto p-4">
        <h4>Reset Password</h4>

        <Formik
          initialValues={{ otp: "", password: "" }}
          validationSchema={Yup.object({
            otp: Yup.string().length(6).required("OTP required"),
            password: Yup.string()
              .min(6)
              .matches(/[A-Z]/, "One uppercase required")
              .matches(/\d/, "One number required")
              .matches(/[!@#$%^&*]/, "One special character required")
              .required("Password required"),
          })}
          onSubmit={async (values) => {
            try {
await api.post("/password/change", {
  email,
  new_password: values.password,
  otp_code: values.otp,
});
              toast.success("Password reset successful");
              navigate("/login");
            } catch (err) {
              toast.error(err.response?.data?.error || "Reset failed");
            }
          }}
        >
          <Form>
            <Field
              name="otp"
              className="form-control mb-2"
              placeholder="Enter OTP"
            />
            <ErrorMessage name="otp" className="text-danger" component="div" />

            <Field
              type="password"
              name="password"
              className="form-control mb-2"
              placeholder="New Password"
            />
            <ErrorMessage name="password" className="text-danger" component="div" />

            <button className="btn btn-primary w-100 mt-3">
              Reset Password
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
