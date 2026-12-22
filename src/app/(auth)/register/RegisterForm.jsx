
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@heroui/react";

import {
  Eye,
  EyeSlash,
  Stethoscope,
  Envelope,
  Lock,
  Person,
} from "@gravity-ui/icons";

import { FcGoogle } from "react-icons/fc";
import { PiPhone } from "react-icons/pi";
import { ImagePlus, Upload, X } from "lucide-react";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  specialty: "",
  licenseId: "",
  profileImage: null,
};

const specialties = [
  "Cardiology",
  "Dermatology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Dentistry",
  "General Medicine",
  "Gynecology",
];

function Field({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  children,
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-[#251918]"
      >
        {label}
      </label>

      <div
        className={`flex min-h-12 items-center rounded-xl border bg-white px-3 transition focus-within:border-[#7D1017] focus-within:ring-2 focus-within:ring-[#7D1017]/10 ${
          error ? "border-red-500" : "border-[#E8DAD7]"
        }`}
      >
        {Icon && (
          <Icon className="mr-2.5 size-4 shrink-0 text-[#9B8582]" />
        )}

        {children || (
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent py-3 text-sm text-[#251918] outline-none placeholder:text-[#B5A5A2]"
          />
        )}
      </div>

      {error && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectTo = searchParams.get("redirect") || "/";

  const fileInputRef = useRef(null);

  const [role, setRole] = useState("patient");
  const [formData, setFormData] = useState(initialFormData);

  const [showPassword, setShowPassword] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState(false);
  const [status, setStatus] = useState("");

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setStatus("");
  };

  // Handle role change
  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setErrors({});
    setStatus("");

    if (selectedRole === "patient") {
      setImagePreview("");

      setFormData((prev) => ({
        ...prev,
        specialty: "",
        licenseId: "",
        profileImage: null,
      }));

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        profileImage: "Only JPG, PNG, and WEBP images are allowed.",
      }));

      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        profileImage: "Image size must be less than 5MB.",
      }));

      e.target.value = "";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      profileImage: file,
    }));

    setImagePreview(URL.createObjectURL(file));

    setErrors((prev) => ({
      ...prev,
      profileImage: "",
    }));

    setStatus("");
  };

  // Remove image
  const removeImage = () => {
    setFormData((prev) => ({
      ...prev,
      profileImage: null,
    }));

    setImagePreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setErrors((prev) => ({
      ...prev,
      profileImage: "",
    }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (
      !/^\+?[0-9\s-]{7,15}$/.test(formData.phone.trim())
    ) {
      newErrors.phone = "Enter a valid phone number.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = "Password must contain an uppercase letter.";
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = "Password must contain a number.";
    }

    if (role === "doctor") {
      if (!formData.specialty) {
        newErrors.specialty = "Please select your specialty.";
      }

      if (!formData.licenseId.trim()) {
        newErrors.licenseId = "Medical license ID is required.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      let uploadedImageUrl = "";

      // Step 1: Upload profile image to ImgBB
      if (role === "doctor" && formData.profileImage) {
        const apiKey = process.env.NEXT_PUBLIC_IMAGE_UPLOAD_API;

        if (!apiKey) {
          throw new Error("ImgBB API key is missing.");
        }

        const imageData = new FormData();

        imageData.append("image", formData.profileImage);

        const imgbbResponse = await fetch(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          {
            method: "POST",
            body: imageData,
          }
        );

        const imgbbData = await imgbbResponse.json();

        if (!imgbbResponse.ok || !imgbbData.success) {
          throw new Error(
            imgbbData.error?.message ||
              "Profile image upload failed."
          );
        }

        uploadedImageUrl = imgbbData.data.url;
      }

      // Step 2: Prepare registration data
      const registrationData = {
        email: formData.email.trim(),
        password: formData.password,
        name: formData.fullName.trim(),
        image: uploadedImageUrl || undefined,
        phone: formData.phone.trim(),
        role,
        ...(role === "doctor" && {
          specialty: formData.specialty,
          licenseId: formData.licenseId.trim(),
        }),
      };

      console.log("Register data", registrationData)

      // Step 3: Register using Better Auth
    //   const { data, error } = await signUp.email(registrationData);

    //   if (error) {
    //     throw new Error(
    //       error.message || "Registration failed."
    //     );
    //   }

    //   if (!data) {
    //     throw new Error("Account creation was not confirmed.");
    //   }

      // Step 4: Reset form
      setFormData(initialFormData);
      setImagePreview("");
      setRole("patient");
      setErrors({});

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setStatus("Account created successfully! Redirecting...");

      // Step 5: Redirect
      setTimeout(() => {
        router.push(redirectTo);
        router.refresh();
      }, 1000);

    } catch (error) {
      console.error("Registration error:", error);

      setStatus(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Google signup
  const handleGoogleSignup = async () => {
    setSocialLoading(true);

  };

  return (
    <section className="w-full rounded-2xl border border-[#EADBD8] bg-white p-5 shadow-[0_12px_40px_rgba(65,25,22,0.06)] sm:p-8">

      {/* Heading */}
      <div className="mb-7 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-[#251918] sm:text-3xl">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-[#806D6A]">
          Choose your role to get started with CarePlus.
        </p>
      </div>

      {/* Role Selection */}
      <div className="mb-6">
        <label className="mb-3 block text-sm font-semibold text-[#251918]">
          I am a...
        </label>

        <div className="grid grid-cols-2 gap-3">

          {/* Patient */}
          <button
            type="button"
            onClick={() => handleRoleChange("patient")}
            className={`rounded-xl border p-4 text-left transition ${
              role === "patient"
                ? "border-[#7D1017] bg-[#7D1017]/5 ring-1 ring-[#7D1017]"
                : "border-[#E8DAD7] hover:border-[#C7A6A1]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <Person
                className={`size-5 ${
                  role === "patient"
                    ? "text-[#7D1017]"
                    : "text-[#806D6A]"
                }`}
              />

              <span
                className={`flex size-4 items-center justify-center rounded-full border ${
                  role === "patient"
                    ? "border-[#7D1017]"
                    : "border-[#C7B8B5]"
                }`}
              >
                {role === "patient" && (
                  <span className="size-2 rounded-full bg-[#7D1017]" />
                )}
              </span>
            </div>

            <p className="text-sm font-bold text-[#251918]">
              Patient
            </p>

            <p className="mt-1 text-xs text-[#806D6A]">
              Book & manage visits
            </p>
          </button>

          {/* Doctor */}
          <button
            type="button"
            onClick={() => handleRoleChange("doctor")}
            className={`rounded-xl border p-4 text-left transition ${
              role === "doctor"
                ? "border-[#7D1017] bg-[#7D1017]/5 ring-1 ring-[#7D1017]"
                : "border-[#E8DAD7] hover:border-[#C7A6A1]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <Stethoscope
                className={`size-5 ${
                  role === "doctor"
                    ? "text-[#7D1017]"
                    : "text-[#806D6A]"
                }`}
              />

              <span
                className={`flex size-4 items-center justify-center rounded-full border ${
                  role === "doctor"
                    ? "border-[#7D1017]"
                    : "border-[#C7B8B5]"
                }`}
              >
                {role === "doctor" && (
                  <span className="size-2 rounded-full bg-[#7D1017]" />
                )}
              </span>
            </div>

            <p className="text-sm font-bold text-[#251918]">
              Doctor
            </p>

            <p className="mt-1 text-xs text-[#806D6A]">
              Manage clinic & schedule
            </p>
          </button>
        </div>
      </div>

      {/* Registration Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >

        {/* Full Name */}
        <Field
          label="Full Name"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
          icon={Person}
        />

        {/* Email */}
        <Field
          label="Email Address"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          icon={Envelope}
        />

        {/* Phone */}
        <Field
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="+880 1XXXXXXXXX"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          icon={PiPhone}
        />

        {/* Password */}
        <Field
          label="Create Password"
          name="password"
          placeholder="Minimum 8 characters"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          icon={Lock}
        >
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={handleChange}
            placeholder="Minimum 8 characters"
            className="h-full min-w-0 flex-1 bg-transparent py-3 text-sm text-[#251918] outline-none placeholder:text-[#B5A5A2]"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="ml-2 text-[#806D6A] transition hover:text-[#7D1017]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeSlash className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </Field>

        {/* Doctor Information */}
        {role === "doctor" && (
          <div className="space-y-4 border-t border-[#F0E5E2] pt-5">

            <div>
              <h3 className="text-sm font-bold text-[#251918]">
                Professional Information
              </h3>

              <p className="mt-1 text-xs text-[#806D6A]">
                Provide your medical credentials.
              </p>
            </div>

            {/* Specialty */}
            <Field
              label="Primary Specialty"
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              error={errors.specialty}
              icon={Stethoscope}
            >
              <select
                id="specialty"
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
                className="h-full min-w-0 flex-1 bg-transparent py-3 text-sm text-[#251918] outline-none"
              >
                <option value="">Select your specialty</option>

                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </Field>

            {/* License ID */}
            <Field
              label="Medical License ID"
              name="licenseId"
              placeholder="Enter your license ID"
              value={formData.licenseId}
              onChange={handleChange}
              error={errors.licenseId}
              icon={Lock}
            />

            {/* Profile Image */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-[#251918]">
                Profile Image
                <span className="ml-1 text-xs font-normal text-[#9B8582]">
                  (Optional)
                </span>
              </label>

              <div
                className={`relative rounded-xl border-2 border-dashed p-5 transition ${
                  errors.profileImage
                    ? "border-red-500"
                    : "border-[#E8DAD7] hover:border-[#7D1017]"
                }`}
              >
                {imagePreview ? (
                  <div className="flex flex-col items-center gap-3">

                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Doctor profile preview"
                        className="size-28 rounded-full border-4 border-[#F8EDEC] object-cover"
                      />

                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-[#7D1017] text-white shadow-md hover:bg-[#650B11]"
                        aria-label="Remove profile image"
                      >
                        <X size={15} />
                      </button>
                    </div>

                    <div className="text-center">
                      <p className="max-w-60 truncate text-sm font-semibold text-[#251918]">
                        {formData.profileImage?.name}
                      </p>

                      <p className="mt-1 text-xs text-[#806D6A]">
                        {(formData.profileImage?.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>

                    <label
                      htmlFor="profileImage"
                      className="cursor-pointer text-xs font-semibold text-[#7D1017] hover:underline"
                    >
                      Change Image
                    </label>
                  </div>
                ) : (
                  <label
                    htmlFor="profileImage"
                    className="flex cursor-pointer flex-col items-center text-center"
                  >
                    <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-[#7D1017]/5 text-[#7D1017]">
                      <ImagePlus size={22} />
                    </div>

                    <p className="text-sm font-semibold text-[#251918]">
                      Upload your profile photo
                    </p>

                    <p className="mt-1 text-xs text-[#806D6A]">
                      Click to browse
                    </p>

                    <p className="mt-2 text-[11px] text-[#A08E8A]">
                      JPG, PNG or WEBP · Maximum 5MB
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#E8DAD7] px-4 py-2 text-xs font-semibold text-[#7D1017]">
                      <Upload size={14} />
                      Choose Image
                    </span>
                  </label>
                )}

                <input
                  id="profileImage"
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              {errors.profileImage && (
                <p className="text-xs text-red-500">
                  {errors.profileImage}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Status */}
        {status && (
          <div
            role="status"
            className="rounded-lg bg-[#1960A3]/5 px-3 py-2.5 text-xs text-[#1960A3]"
          >
            {status}
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          isDisabled={loading || socialLoading}
          isLoading={loading}
          className="h-12 w-full rounded-xl bg-light-primary text-sm font-bold text-white shadow-md shadow-[#7D1017]/15 transition hover:bg-[#650B11] disabled:opacity-60"
        >
          {loading
            ? "Creating Account..."
            : role === "doctor"
              ? "Create Doctor Account"
              : "Create Account"}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#EDE2DF]" />

        <span className="text-xs text-[#A08E8A]">
          OR CONTINUE WITH
        </span>

        <div className="h-px flex-1 bg-[#EDE2DF]" />
      </div>

      {/* Google Signup */}
      <Button
        variant="bordered"
        isDisabled={loading || socialLoading}
        isLoading={socialLoading}
        onClick={handleGoogleSignup}
        className="h-10 w-full rounded-xl border border-[#E8DCDD] bg-white text-[11px] font-semibold text-[#342B2C] hover:bg-[#FFF8F8]"
      >
        <FcGoogle size={17} />
        Google
      </Button>

      {/* Sign In */}
      <p className="mt-7 text-center text-sm text-[#806D6A]">
        Already have an account?{" "}
        <Link
          href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
          className="font-bold text-light-primary hover:underline"
        >
          Sign in
        </Link>
      </p>
    </section>
  );
}
