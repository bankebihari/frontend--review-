import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import api from "../api/api";
import AuthLayout from "./AuthLayout";
import { useNavigate } from "react-router-dom";

const RegisterSchema = Yup.object().shape({
  first_name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .matches(/[A-Z]/, "At least one uppercase letter")
    .matches(/\d/, "At least one number")
    .matches(/[!@#$%^&*(),.?":{}|<>]/, "At least one special character")
    .required("Password is required"),
});

const Register = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const payload = {
		  email: values.email,
		  password: values.password,
		  first_name: values.first_name,
		  last_name: values.last_name,
		};

		await api.post("/auth/register", payload);

		toast.success("Registration successful! Verify OTP.");
		navigate("/verify-otp", { state: { email: values.email } });
			  
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Create Account">
      <Formik
        initialValues={{
          first_name: "",
          last_name: "",
          email: "",
          password: "",
        }}
        validationSchema={RegisterSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="mb-3">
              <label>First Name</label>
              <Field name="first_name" className="form-control" />
              <ErrorMessage name="first_name" component="small" className="text-danger" />
            </div>

            <div className="mb-3">
              <label>Last Name</label>
              <Field name="last_name" className="form-control" />
              <ErrorMessage name="last_name" component="small" className="text-danger" />
            </div>

            <div className="mb-3">
              <label>Email</label>
              <Field name="email" type="email" className="form-control" />
              <ErrorMessage name="email" component="small" className="text-danger" />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <Field name="password" type="password" className="form-control" />
              <ErrorMessage name="password" component="small" className="text-danger" />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating..." : "Register"}
            </button>

            <div className="text-center mt-3">
              <small>
                Already have an account?{" "}
                <span
                  className="text-primary cursor-pointer"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/")}
                >
                  Login
                </span>
              </small>
            </div>
          </Form>
        )}
      </Formik>
    </AuthLayout>
  );
};

export default Register;
