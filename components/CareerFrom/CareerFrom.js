"use client";

import axios from "axios";
import React, { useRef, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"; // ✅ v3 import
import Swal from "sweetalert2";

// Letters, numbers and . _ % + - before @, valid domain, TLD of 2-10 letters, no consecutive dots
const EMAIL_REGEX = /^(?!.*\.\.)[A-Za-z0-9][A-Za-z0-9._%+-]*@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,10}$/;

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const MAX_FILE_MB = 5; // change if your backend allows a different size

// ✅ Default country code (India). Backend ko "91XXXXXXXXXX" format me jayega
const COUNTRY_CODE = "91";

const CareerForm = () => {
  const [token, setToken] = useState(null);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);
  const { executeRecaptcha } = useGoogleReCaptcha(); // ✅ v3 hook

  useEffect(() => {
    if (typeof window !== "undefined") {
      setToken(localStorage.getItem("token"));
    }
  }, []);

  const handleFileClick = () => fileInputRef.current?.click();
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file && !ALLOWED_TYPES.includes(file.type)) {
      setFileName("");
      Swal.fire({
        title: "Invalid file type!",
        text: "Only PDF, DOC or DOCX allowed.",
        icon: "error",
      });
      e.target.value = "";
      return;
    }

    if (file && file.size > MAX_FILE_MB * 1024 * 1024) {
      setFileName("");
      Swal.fire({
        title: "File too large!",
        text: `Resume must be ${MAX_FILE_MB} MB or smaller.`,
        icon: "error",
      });
      e.target.value = "";
      return;
    }

    if (file) {
      setFileName(file.name);
    } else {
      setFileName("");
      e.target.value = "";
    }
  };

  // ✅ recaptchaToken state, recaptchaRef, onRecaptchaChange — sab hata diye
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const onSubmit = async (data) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      // ✅ v3 token yahan generate hoga
      if (!executeRecaptcha) {
        Swal.fire({ title: "ReCAPTCHA not ready", icon: "error" });
        return;
      }
      const recaptchaToken = await executeRecaptcha("career_form"); // ✅

      // ✅ Experience ab 2 alag boxes se aata hai (years aur months)
      let experienceYear = Number(data.experienceyears) || 0;
      let experienceMonth = Number(data.experiencemonths) || 0;

      // 12 months = 1 year
      experienceYear += Math.floor(experienceMonth / 12);
      experienceMonth = experienceMonth % 12;

      const joiningDays = data.selectjoining
        ? `${parseInt(data.selectjoining, 10)} days`
        : "";

      const formData = new FormData();
      formData.append("file", fileInputRef.current?.files[0]);
      formData.append("Name", data.name.trim());
      formData.append("Email", data.email.trim());
      // ✅ 91 + 10 digit number (agar backend ko sirf 10 digits chahiye to data.contactnumber bhejo)
      formData.append("Number", `${COUNTRY_CODE}${data.contactnumber}`);
      formData.append("ExpYears", experienceYear);
      formData.append("ExpMonth", experienceMonth);
      formData.append("TextArea", data.message.trim());
      formData.append("LastEmployedAt", data.lastemployedat.trim());
      formData.append("uploadresume", data.uploadresume);
      formData.append("SelectJoining", joiningDays);
      formData.append("PostApply", data.postapply.trim());
      formData.append("RecaptchaToken", recaptchaToken);

      if (token && recaptchaToken) {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/Career/ApplyforJobCareer`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (res.status === 200) {
          Swal.fire({ title: res.data.msg, icon: "success" });
          reset();
          fileInputRef.current.value = "";
          setFileName("");
          // ✅ recaptchaRef.current.reset() aur setRecaptchaToken(null) hata diye
        }
      } else {
        Swal.fire({
          title: "Authentication error",
          text: "Token is not available.",
          icon: "error",
        });
      }
    } catch (err) {
      console.error("Error submitting form:", err);

      let errorMessage = "Something went wrong. Please try again later.";

      if (err.response) {
        errorMessage =
          err.response.data?.msg ||
          err.response.data?.message ||
          "Failed to submit the application.";
      } else if (err.request) {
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
    <div className="contact-form" data-aos="fade-up" data-aos-delay="300">
      {/* noValidate: our messages show instead of the browser's default popups */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="row mb-n6">
          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              type="text"
              placeholder="Enter Name"
              maxLength={50}
              className="textbox-border"
              {...register("name", {
                required: "Name is required.",
                pattern: {
                  value: /^[A-Za-z]+(?:\s[A-Za-z]+)*\s?$/,
                  message: "Name should contain only letters and single spaces.",
                },
                minLength: { value: 3, message: "Name must be at least 3 characters." },
                maxLength: { value: 50, message: "Name must not exceed 50 characters." },
                validate: (value) =>
                  value.trim().length >= 3 || "Name must be at least 3 characters.",
              })}
            />
            {errors?.name && <p className="text-danger">{errors.name.message}</p>}
          </div>

          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              type="email"
              placeholder="Enter Email"
              className="textbox-border"
              maxLength={100}
              {...register("email", {
                required: "Email is required.",
                pattern: {
                  value: EMAIL_REGEX,
                  message: "Please enter a valid email address (e.g. name@example.com).",
                },
                maxLength: { value: 100, message: "Email must not exceed 100 characters." },
                setValueAs: (v) => (typeof v === "string" ? v.trim() : v),
              })}
            />
            {errors?.email && <p className="text-danger">{errors.email.message}</p>}
          </div>

          {/* ✅ Contact Number: fixed +91 prefix + sirf 10 digits */}
          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="contactnumber">Contact Number *</label>
            <div style={{ display: "flex", alignItems: "stretch", gap: "2px" }}>
              <span
      aria-hidden="true"
      className="textbox-border"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "auto",
        flex: "0 0 auto",
        padding: "0 16px",
        whiteSpace: "nowrap",
        cursor: "default",
        userSelect: "none",
        borderRadius: 4,
      
        borderRight: "1px solid #e3e3e3",
      }}
    >
      +{COUNTRY_CODE}
    </span>
              <input
                id="contactnumber"
                type="text"
                inputMode="numeric"
                placeholder="Enter 10 digit number"
                className="textbox-border"
                maxLength={10}
                style={{ flex: 1, minWidth: 0 }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
                }}
                onPaste={(e) => {
                  // +91 / 91 ke saath paste kiya number bhi sahi chale
                  e.preventDefault();
                  let digits = e.clipboardData.getData("text").replace(/\D/g, "");
                  if (digits.length > 10 && digits.startsWith(COUNTRY_CODE)) {
                    digits = digits.slice(COUNTRY_CODE.length);
                  }
                  setValue("contactnumber", digits.slice(0, 10), {
                    shouldValidate: true,
                    shouldDirty: true,
                  });
                }}
                {...register("contactnumber", {
                  required: "Contact Number is required.",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Contact Number must be exactly 10 digits.",
                  },
                  validate: (value) =>
                    !/^(\d)\1+$/.test(value) || "Please enter a valid contact number.",
                })}
              />
            </div>
            {errors?.contactnumber && (
              <p className="text-danger">{errors.contactnumber.message}</p>
            )}
          </div>

          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="lastemployedat">Last Employed At *</label>
            <input
              id="lastemployedat"
              type="text"
              placeholder="e.g. Company Name or Fresher"
              className="textbox-border"
              maxLength={100}
              {...register("lastemployedat", {
                required: "Last employed field is required. Enter company name or Fresher.",
                minLength: { value: 2, message: "Minimum 2 characters." },
                maxLength: { value: 100, message: "Maximum 100 characters." },
                pattern: {
                  value: /^[A-Za-z0-9][A-Za-z0-9\s.,&()'\-]*$/,
                  message: "Only letters, numbers and basic punctuation are allowed.",
                },
                validate: (value) =>
                  value.trim().length >= 2 || "Minimum 2 characters.",
              })}
            />
            {errors?.lastemployedat && (
              <p className="text-danger">{errors.lastemployedat.message}</p>
            )}
          </div>

          {/* ✅ Total Experience: chhote boxes, text box ke bahar: [box] years [box] months */}
          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="experienceyears">Total Experience *</label>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <input
                id="experienceyears"
                type="text"
                inputMode="numeric"
                placeholder="0"
                aria-label="Experience in years"
                className="textbox-border"
                maxLength={2}
                style={{ width: "80px", flex: "0 0 80px", textAlign: "center" }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 2);
                }}
                {...register("experienceyears", {
                  required: "Years is required (enter 0 if none).",
                  validate: (value) => {
                    const num = Number(value);
                    if (isNaN(num)) return "Please enter a number.";
                    if (num < 0 || num > 99) return "Years must be between 0 and 99.";
                    return true;
                  },
                })}
              />
              <span style={{ marginRight: "10px" }}>years</span>

              <input
                id="experiencemonths"
                type="text"
                inputMode="numeric"
                placeholder="0"
                aria-label="Experience in months"
                className="textbox-border"
                maxLength={2}
                style={{ width: "80px", flex: "0 0 80px", textAlign: "center" }}
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 2);
                }}
                {...register("experiencemonths", {
                  required: "Months is required (enter 0 if none).",
                  validate: (value) => {
                    const num = Number(value);
                    if (isNaN(num)) return "Please enter a number.";
                    if (num < 0 || num > 12) return "Months must be between 0 and 12.";
                    if (Number(getValues("experienceyears")) >= 99 && num >= 12) {
                      return "Maximum experience is 99 years 11 months.";
                    }
                    return true;
                  },
                })}
              />
              <span>months</span>
            </div>
            {errors?.experienceyears && (
              <p className="text-danger">{errors.experienceyears.message}</p>
            )}
            {errors?.experiencemonths && (
              <p className="text-danger">{errors.experiencemonths.message}</p>
            )}
          </div>

          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="postapply">Apply for? *</label>
            <input
              id="postapply"
              type="text"
              placeholder="e.g., Software Engineer"
              className="textbox-border"
              maxLength={50}
              onInput={(e) => {
                e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
              }}
              {...register("postapply", {
                required: "Apply for is required.",
                minLength: { value: 3, message: "Minimum 3 characters" },
                maxLength: { value: 50, message: "Maximum 50 characters" },
                validate: (value) =>
                  value.trim().length >= 3 || "Minimum 3 characters",
              })}
            />
            <span className="text-danger">
              {errors?.postapply && <p>{errors.postapply?.message}</p>}
            </span>
          </div>

          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="selectjoining">
              In how many days can you join? <span className="text-danger">*</span>
            </label>
            <input
              id="selectjoining"
              type="text"
              placeholder="0 – 99"
              className="textbox-border"
              maxLength={2}
              inputMode="numeric"
              onInput={(e) => {
                e.target.value = e.target.value.replace(/\D/g, "");
              }}
              {...register("selectjoining", {
                required: "Joining availability is required.",
                validate: (value) => {
                  const num = Number(value);
                  if (isNaN(num)) return "Please enter a number.";
                  if (value.length > 2) return "Maximum 2 digits allowed.";
                  if (num < 0 || num > 99) return "Joining days must be between 0 and 99.";
                  return true;
                },
              })}
            />
            {errors?.selectjoining && (
              <p className="text-danger">{errors.selectjoining.message}</p>
            )}
          </div>

          <div className="col-md-6 col-12 mb-6">
            <label htmlFor="uploadresume">Upload Resume (PDF / DOC / DOCX) *</label>
            <input
              type="text"
              placeholder="Upload Resume *"
              className="textbox-border"
              value={fileName}
              onClick={handleFileClick}
              readOnly
              {...register("uploadresume", {
                required: "Upload Resume is required.",
                validate: {
                  isValidFile: () => {
                    const file = fileInputRef.current?.files?.[0];
                    if (!file) return "Upload Resume is required.";
                    if (!ALLOWED_TYPES.includes(file.type)) {
                      return "Only PDF, DOC or DOCX files are allowed.";
                    }
                    if (file.size > MAX_FILE_MB * 1024 * 1024) {
                      return `Resume must be ${MAX_FILE_MB} MB or smaller.`;
                    }
                    return true;
                  },
                },
              })}
            />
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx"
              style={{ display: "none" }}
            />
            <span className="text-danger">
              {errors?.uploadresume && <p>{errors.uploadresume?.message}</p>}
            </span>
          </div>

          <div className="col-12 mb-6">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              placeholder="Message *"
              className="textbox-border"
              maxLength={500}
              style={{ overflowWrap: "anywhere", resize: "vertical" }}
              {...register("message", {
                required: "Message is required.",
                minLength: { value: 10, message: "Message must be at least 10 characters." },
                maxLength: { value: 500, message: "Message cannot exceed 500 characters." },
                validate: {
                  notBlank: (value) =>
                    value.trim().length >= 10 || "Message must be at least 10 characters.",
                  noLongWords: (value) =>
                    !/\S{40,}/.test(value) ||
                    "Message contains a word that is too long. Please use normal text.",
                },
              })}
            ></textarea>
            <span className="text-danger">
              {errors?.message && <p>{errors.message?.message}</p>}
            </span>
          </div>

          {/* ✅ ReCAPTCHA component hata diya — v3 me checkbox nahi hota */}
          <div className="row align-items-center mb-6">
            <div className="col-12 col-md-6" style={{ visibility: "hidden" }}>
              <div style={{ height: "78px" }}></div>
            </div>
            <div className="col-12 col-md-6 d-flex justify-content-md-end justify-content-start mt-3 mt-md-0 pe-0">
              <button
                type="submit"
                className="btn btn btn-bottom"
                data-hover="Send Application"
                disabled={isSubmitting}
                style={{ background: "#0e6497" }}
              >
                {isSubmitting ? "Submitting..." : "Send Application"}
              </button>
            </div>
          </div>

        </div>
      </form>
    </div>
  );
};

export default CareerForm;
