"use client";
import axios from "axios";
import React, { useRef, useState, useEffect } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3"; // ✅ v3 import
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

// Letters, numbers and . _ % + - before @, valid domain, TLD of 2-10 letters, no consecutive dots
const EMAIL_REGEX = /^(?!.*\.\.)[A-Za-z0-9][A-Za-z0-9._%+-]*@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,10}$/;

// Optional http(s)://, domain with TLD of 2-10 letters, optional path without spaces
const WEBSITE_REGEX = /^(https?:\/\/)?([A-Za-z0-9-]+\.)+[A-Za-z]{2,10}(\/\S*)?$/i;

// ✅ Default country code (India). Backend ko "91XXXXXXXXXX" format me jayega
const COUNTRY_CODE = "91";

const RequestQuote = () => {
  const [token, setToken] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { executeRecaptcha } = useGoogleReCaptcha(); // ✅ v3 hook
  // ✅ recaptchaToken, recaptchaRef, onRecaptchaChange — sab hata diye

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("token");
      setToken(storedToken);
    }
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const selectedBudget = watch("budget", "");

  const onSubmit = async (data) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      // ✅ v3 token yahan generate hoga
      if (!executeRecaptcha) {
        Swal.fire({ title: "ReCAPTCHA not ready", icon: "error" });
        setIsSubmitting(false);
        return;
      }
      const recaptchaToken = await executeRecaptcha("request_quote"); // ✅

      if (token && recaptchaToken) {
        const goals = Array.isArray(data.goal) ? data.goal : data.goal ? [data.goal] : [];

        const jsonData = {
          name: data.name.trim(),
          email: data.email.trim(),
          // ✅ 91 + 10 digit number (agar backend ko sirf 10 digits chahiye to data.contactnumber bhejo)
          number: `${COUNTRY_CODE}${data.contactnumber}`,
          website: data.website?.trim() || "",
          // The API has no budget field, so it travels with the message.
          message: data.budget
            ? `${data.message.trim()}\n\nBudget: ${data.budget}`
            : data.message.trim(),
          goal: goals.join(","),
        };

        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/ContactUs/RequestQuote`,
          jsonData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log("Response from API:", response);
        if (response.status === 200) {
          Swal.fire({
            title: response.data.msg,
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
      console.error("Error in onSubmit: ", error);

      let errorMessage = "Something went wrong. Please try again later.";

      if (error.response) {
        errorMessage =
          error.response.data?.msg ||
          error.response.data?.message ||
          "Failed to submit the form. Please try again.";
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
    <>
      <div className="contact-form" data-aos="fade-up" data-aos-delay="300">
        {/* noValidate: our messages show instead of the browser's default popups */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="row mb-n6">
            <div className="col-md-6 col-12 mb-6">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                type="text"
                placeholder="Enter Name *"
                name="name"
                className="textbox-border"
                maxLength={50}
                {...register("name", {
                  required: "Name is required.",
                  pattern: {
                    value: /^[A-Za-z]+(?:\s[A-Za-z]+)*\s?$/,
                    message: "Name should contain only letters and single spaces.",
                  },
                  validate: (value) =>
                    (value.trim().length >= 3 && value.length <= 50) ||
                    "Name must be between 3 and 50 characters.",
                })}
              />
              <span className="text-danger">
                {errors?.name && <p>{errors.name?.message}</p>}
              </span>
            </div>

            <div className="col-md-6 col-12 mb-6">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                type="email"
                placeholder="Enter Email *"
                name="email"
                className="textbox-border"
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
              />
              <span className="text-danger">
                {errors?.email && <p>{errors.email?.message}</p>}
              </span>
            </div>

            {/* ✅ Contact Number: fixed +91 prefix + sirf 10 digits */}
            <div className="col-md-6 col-12 mb-6">
              <label htmlFor="contactnumber">
                Contact Number <span className="text-danger">*</span>
              </label>
              <div style={{ display: "flex", alignItems: "stretch",gap:"2px" }}>
                {/* +91 box: same textbox-border class, isliye number field jaisa hi color aur radius */}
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
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter 10 digit number"
                  className="textbox-border"
                  maxLength={10}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    // borderTopLeftRadius: 0,
                    // borderBottomLeftRadius: 0,
                  }}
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
                    required: "Contact number is required.",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Contact number must be exactly 10 digits.",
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
              <label htmlFor="website">
                Website <span>(Optional)</span>
              </label>
              <input
                id="website"
                type="text"
                placeholder="https://example.com"
                className="textbox-border"
                maxLength={200}
                {...register("website", {
                  maxLength: {
                    value: 200,
                    message: "Website cannot exceed 200 characters.",
                  },
                  validate: (value) => {
                    const v = (value || "").trim();
                    if (!v) return true; // optional field
                    return WEBSITE_REGEX.test(v) || "Please enter a valid website URL.";
                  },
                })}
              />
              {errors?.website && (
                <p className="text-danger">{errors.website.message}</p>
              )}
            </div>

            <div className="col-12 mb-6">
              <label htmlFor="message">
                How can we help you <span className="text-danger">*</span>
              </label>
              <textarea
                id="message"
                placeholder="How can we help you?"
                className="textbox-border"
                rows={4}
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
              {errors?.message && (
                <p className="text-danger">{errors.message.message}</p>
              )}
            </div>

            <div className="col-md-3 col-12 mb-3">
              <label htmlFor="budget">
                Budget <span>(Optional)</span>
              </label>
              <div className="budget-select-wrap">
                <select
                  id="budget"
                  className={`textbox-border budget-select${
                    !selectedBudget ? " is-placeholder" : ""
                  }`}
                  defaultValue=""
                  {...register("budget")}
                >
                  <option value="">Select a range</option>
                  <option value="Under $5,000">Under $5,000</option>
                  <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                  <option value="$15,000 - $50,000">$15,000 - $50,000</option>
                  <option value="$50,000+">$50,000+</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                {/* <span className="budget-select-chevron" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span> */}
              </div>
            </div>

            {/* Checkbox Section for Goals */}
            <div className="col-12 mb-6">
              <label className="mb-2 d-block">What is your goal? *</label>
              <div className="goal-checkbox-grid">
                {[
                  "Web Development",
                  "Web Applications",
                  "Mobile App Development",
                  "On-Demand Dedicated Talent",
                  "Design",
                  "Digital Marketing",
                  "QA and Testing",
                  "Not sure",
                ].map((item) => (
                  <label key={item} className="goal-checkbox">
                    <input
                      type="checkbox"
                      value={item}
                      {...register("goal", {
                        validate: (value) =>
                          (Array.isArray(value) ? value.length > 0 : !!value) ||
                          "Please select at least one goal.",
                      })}
                    />
                    <span className="custom-checkbox"></span>
                    <span className="label-text">{item}</span>
                  </label>
                ))}
              </div>
              {errors?.goal && (
                <p className="text-danger mt-2">{errors.goal.message}</p>
              )}
              <style jsx>{`
                .budget-select-wrap {
                  position: relative;
                  width: 100%;
                }
                select.budget-select {
                  width: 100%;
                  min-height: 56px;
                  padding: 12px 46px 12px 20px;
                  border-radius: 5px;
                  font-size: 15px;
                  line-height: 1.4;
                  cursor: pointer;
                  color-scheme: light;
                  color: #333 !important;
                  appearance: none;
                  -webkit-appearance: none;
                  -moz-appearance: none;
                  transition: box-shadow 0.2s ease, color 0.2s ease;
                }
                select.budget-select.is-placeholder {
                  color: #9f9f9f !important;
                }
                select.budget-select:focus,
                select.budget-select:focus-visible {
                  box-shadow: 0 0 0 2px rgba(14, 100, 151, 0.28),
                    0 0 2px 0 rgb(169, 169, 169) !important;
                }
                select.budget-select option {
                  background-color: #ffffff;
                  color: #14293a;
                }
                .budget-select-chevron {
                  position: absolute;
                  right: 16px;
                  top: 50%;
                  transform: translateY(-50%);
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  color: #0e6497;
                  pointer-events: none;
                  transition: transform 0.2s ease;
                }
                .budget-select-wrap:focus-within .budget-select-chevron {
                  transform: translateY(-50%) rotate(180deg);
                }
                .goal-checkbox-grid {
                  display: grid;
                  grid-template-columns: repeat(4, 1fr);
                  gap: 14px 24px;
                }
                .goal-checkbox {
                  display: flex;
                  align-items: center;
                  cursor: pointer;
                  position: relative;
                  font-size: 14px;
                  user-select: none;
                }
                .goal-checkbox input {
                  position: absolute;
                  opacity: 0;
                  cursor: pointer;
                }
                .custom-checkbox {
                  width: 16px;
                  height: 16px;
                  background-color: #fff;
                  border: 2px solid #000;
                  margin-right: 8px;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                }
                .goal-checkbox input:checked + .custom-checkbox::after {
                  content: "";
                  width: 8px;
                  height: 4px;
                  border-left: 2px solid #000;
                  border-bottom: 2px solid #000;
                  transform: rotate(-45deg);
                  margin-bottom: 2px;
                }
                .label-text {
                  line-height: 1.3;
                }
                @media (max-width: 992px) {
                  .goal-checkbox-grid {
                    grid-template-columns: repeat(2, 1fr);
                  }
                }
                @media (max-width: 576px) {
                  .goal-checkbox-grid {
                    grid-template-columns: 1fr;
                  }
                }
              `}</style>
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
                  data-hover="Request A Quote"
                  disabled={isSubmitting}
                  style={{ background: "#0e6497" }}
                >
                  {isSubmitting ? "Submitting..." : "Request A Quote"}
                </button>
              </div>
            </div>

          </div>
        </form>
      </div>
    </>
  );
};

export default RequestQuote;