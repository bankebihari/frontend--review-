import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/api";
import { toast } from "react-toastify";

export default function VerifyOtp() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const email = state?.email;

  if (!email) navigate("/");

  return (
    <div className="container mt-5">
      <div className="card col-md-4 mx-auto p-4">
        <h4>Email Verification</h4>

        <Formik
          initialValues={{ otp: "" }}
          validationSchema={Yup.object({
            otp: Yup.string()
              .length(6, "OTP must be 6 digits")
              .required("OTP required"),
          })}
          onSubmit={async (values) => {
            try {
              await api.post("/otp/verify", {
                email,
                otp: values.otp,
              });
              toast.success("Email verified successfully");
              navigate("/login");
            } catch (err) {
              toast.error(err.response?.data?.error || "Invalid OTP");
            }
          }}
        >
          <Form>
            <Field name="otp" className="form-control mb-2" placeholder="Enter OTP" />
            <ErrorMessage name="otp" className="text-danger" component="div" />
            <button className="btn btn-primary w-100 mt-3">Verify</button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
