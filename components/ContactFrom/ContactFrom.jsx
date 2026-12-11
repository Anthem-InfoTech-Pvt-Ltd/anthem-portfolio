'use client';

import axios from 'axios';
import React, { useRef, useState, useEffect } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'; // ✅ v3 import
import { useForm } from "react-hook-form";
import Swal from 'sweetalert2';

// Letters, numbers and . _ % + - before @, valid domain, TLD of 2-10 letters, no consecutive dots
const EMAIL_REGEX = /^(?!.*\.\.)[A-Za-z0-9][A-Za-z0-9._%+-]*@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,10}$/;

const ContactForm = () => {
    const [token, setToken] = useState(null);

    useEffect(() => {
        setToken(localStorage.getItem("token"));
    }, []);
    const { executeRecaptcha } = useGoogleReCaptcha(); // ✅ v3 hook

    // color body 
    useEffect(() => {
        function updateTheme() {
            const colorMode = window.matchMedia("(prefers-color-scheme: dark)").matches ?
                "dark" :
                "light";
            document.querySelector("html")?.setAttribute("data-bs-theme", colorMode);
        }

        updateTheme();

        const listener = () => updateTheme();
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', listener);

        return () => {
            window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', listener);
        };
    }, []);

    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        mode: "onBlur"
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    // ✅ recaptchaToken state, recaptchaRef, onRecaptchaChange — sab hata diye

    const onSubmit = async (data) => {
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
            // ✅ v3 token yahan generate hoga
            if (!executeRecaptcha) {
                Swal.fire({ title: "ReCAPTCHA not ready", icon: "error" });
                return;
            }
            const recaptchaToken = await executeRecaptcha('contact_form'); // ✅

            const formData = new FormData();
            formData.append("Name", data.name.trim());
            formData.append("Email", data.email.trim());
            formData.append("Number", data.contactnumber);
            formData.append("Message", data.message.trim());

            if (token && recaptchaToken) {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/ContactUs/ContactUs`,
                    formData,
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (response.status === 200) {
                    Swal.fire({
                        title: response.data.msg || "Submitted successfully",
                        icon: "success",
                    });
                    reset();
                    // ✅ recaptchaRef.current.reset() aur setRecaptchaToken(null) hata diye
                }
            } else {
                Swal.fire({
                    title: "Authentication error",
                    text: "Token is not available.",
                    icon: "error",
                });
            }
        } catch (error) {
            console.error("Error in onSubmit:", error);

            let errorMessage = "Something went wrong. Please try again.";

            if (error.response) {
                errorMessage =
                    error.response.data?.msg ||
                    error.response.data?.message ||
                    "Submission failed.";
            } else if (error.request) {
                errorMessage = "Network error. Please check your internet connection.";
            }

            Swal.fire({
                title: "Submission Failed",
                text: errorMessage,
                icon: "error",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

     return (
        <div className="contact-form" data-aos="fade-up" data-aos-delay="300" >
            {/* noValidate: our messages show instead of the browser's default popups */}
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="row mb-n6">
                    <div className="col-md-6 col-12 mb-6">
  <label className="form-label">
    Name <span className="text-danger">*</span>
  </label>
  <input
    type="text"
    className="textbox-border"
    placeholder="Enter Name"
    maxLength={50}
    {...register("name", {
      required: "Name is required.",
      pattern: {
        value: /^[A-Za-z]+(?:\s[A-Za-z]+)*\s?$/,
        message: "Name should contain only letters and single spaces.",
      },
      minLength: {
        value: 3,
        message: "Name must be at least 3 characters.",
      },
      maxLength: {
        value: 50,
        message: "Name cannot exceed 50 characters.",
      },
      validate: (value) =>
        value.trim().length >= 3 || "Name must be at least 3 characters.",
    })}
  />
  {errors?.name && <p className="text-danger">{errors.name.message}</p>}
</div>


                   <div className="col-md-6 col-12 mb-6">
  <label className="form-label">
    Email <span className="text-danger">*</span>
  </label>
  <input
    type="email"
    className="textbox-border"
    placeholder="Enter Email"
    maxLength={100}
    {...register("email", {
      required: "Email is required.",
      pattern: {
        value: EMAIL_REGEX,
        message: "Please enter a valid email address (e.g. name@example.com).",
      },
      maxLength: {
        value: 100,
        message: "Email cannot exceed 100 characters.",
      },
      setValueAs: (v) => (typeof v === "string" ? v.trim() : v),
    })}
    style={{ backgroundColor: '#fff' }}
  />
  {errors?.email && <p className="text-danger">{errors.email.message}</p>}
</div>

                   <div className="col-md-12 col-12 mb-6">
  <label className="form-label">
    Contact Number <span className="text-danger">*</span>
  </label>
  <input
    type="tel"
    inputMode="numeric"
    className="textbox-border"
    placeholder="Enter contact number"
    maxLength={13}
    {...register("contactnumber", {
      required: "Contact number is required.",
      pattern: {
        value: /^[0-9]{10,13}$/,
        message: "Contact number must contain 10 to 13 digits.",
      },
      validate: (value) =>
        !/^(\d)\1+$/.test(value) || "Please enter a valid contact number.",
    })}
    onInput={(e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, "");
    }}
  />
  {errors?.contactnumber && (
    <p className="text-danger">{errors.contactnumber.message}</p>
  )}
</div>

                 <div className="col-12 mb-6">
  <label className="form-label">
    Message <span className="text-danger">*</span>
  </label>
  <textarea
    className="textbox-border"
    placeholder="Enter your message"
    maxLength={500}
    rows={4}
    style={{ overflowWrap: "anywhere", resize: "vertical" }}
    {...register("message", {
      required: "Message is required.",
      minLength: {
        value: 10,
        message: "Message must be at least 10 characters.",
      },
      maxLength: {
        value: 500,
        message: "Message cannot exceed 500 characters.",
      },
      validate: {
        notBlank: (value) =>
          value.trim().length >= 10 || "Message must be at least 10 characters.",
        noLongWords: (value) =>
          !/\S{40,}/.test(value) ||
          "Message contains a word that is too long. Please use normal text.",
      },
    })}
  />
  {errors?.message && <p className="text-danger">{errors.message.message}</p>}
</div>

   

                   <div className="row align-items-center mb-6">
  {/* Captcha space — hidden but space lega */}
  <div className="col-12 col-md-6" style={{ visibility: "hidden" }}>
    <div style={{ height: "78px" }}></div>
  </div>

  {/* Button – right aligned */}
  <div className="col-12 col-md-6 d-flex justify-content-md-end justify-content-start mt-3 mt-md-0 pe-0">
    <button
      type="submit"
      disabled={isSubmitting}
      className="btn btn-bottom"
      data-hover="Contact Us"
      style={{ background: "#0e6497" }}
    >
      {isSubmitting ? "Submitting..." : "Contact Us"}
    </button>
  </div>
</div>

                </div>
            </form>
        </div>
    );
};

export default ContactForm;
