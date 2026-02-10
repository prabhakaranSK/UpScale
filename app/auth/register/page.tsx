"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { register } from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<"student" | "teacher" | "authority">("student");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<any>({
    fullName: "",
    mobile: "",
    password: "",

    admissionNumber: "",
    studentClass: "",
    section: "",
    parentMobile: "",

    employeeId: "",
    subject: "",
    classIncharge: "",
    designation: "",
  });

  const handleChange = (key: string, value: string) => {
    setForm((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      const payload: any = {
        fullName: form.fullName,
        mobile: form.mobile,
        password: form.password,
        role: role.toUpperCase(),
      };

      if (role === "student") {
        payload.admissionNumber = form.admissionNumber;
        payload.studentClass = form.studentClass;
        payload.section = form.section;
        payload.parentMobile = form.parentMobile;
      }

      if (role === "teacher") {
        payload.employeeId = form.employeeId;
        payload.subject = form.subject;
        payload.classIncharge = form.classIncharge;
      }

      if (role === "authority") {
        payload.employeeId = form.employeeId;
        payload.designation = form.designation;
      }

      const res = await register(payload);
      alert(res);
      localStorage.setItem('otp-mobile', form.mobile);
      router.push("/auth/verify");
    } catch (err: any) {
      alert(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#0F172A] mb-2">
            Create Account
          </h1>
          <p className="text-[#1E293B]">
            Join our school community by signing up below
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {/* Role Selection */}
          <div className="mb-8">
            <h3 className="text-[#0F172A] font-medium mb-3">
              I am registering as:
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "student", label: "Student" },
                { value: "teacher", label: "Teacher" },
                { value: "authority", label: "Authority" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setRole(option.value as any)}
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                    role === option.value
                      ? "bg-[#2563EB] text-white shadow-md"
                      : "bg-[#F8FAFC] text-[#1E293B] hover:bg-gray-50 border border-gray-200"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Common Fields */}
          <div className="space-y-5">
            <h3 className="text-[#0F172A] font-medium border-b pb-2">
              Basic Information
            </h3>
            
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              className="border-black focus:border-[#fff] focus:ring-2 focus:ring-[#2563EB]/20"
            />

            <Input
              label="Mobile Number"
              placeholder="Enter your mobile number"
              value={form.mobile}
              onChange={(e) => handleChange("mobile", e.target.value)}
              className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
            />

            <Input
              label="Password"
              type="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
            />
          </div>

          {/* Role-specific Fields */}
          {role === "student" && (
            <div className="mt-8 space-y-5">
              <h3 className="text-[#0F172A] font-medium border-b pb-2">
                Student Information
              </h3>
              <Input
                label="Admission Number"
                placeholder="Enter admission number"
                value={form.admissionNumber}
                onChange={(e) => handleChange("admissionNumber", e.target.value)}
                className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Class"
                  placeholder="e.g., 10th"
                  value={form.studentClass}
                  onChange={(e) => handleChange("studentClass", e.target.value)}
                  className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                />
                <Input
                  label="Section"
                  placeholder="e.g., A"
                  value={form.section}
                  onChange={(e) => handleChange("section", e.target.value)}
                  className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                />
              </div>
              <Input
                label="Parent Mobile"
                placeholder="Parent's mobile number"
                value={form.parentMobile}
                onChange={(e) => handleChange("parentMobile", e.target.value)}
                className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>
          )}

          {role === "teacher" && (
            <div className="mt-8 space-y-5">
              <h3 className="text-[#0F172A] font-medium border-b pb-2">
                Teacher Information
              </h3>
              <Input
                label="Employee ID"
                placeholder="Enter employee ID"
                value={form.employeeId}
                onChange={(e) => handleChange("employeeId", e.target.value)}
                className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
              />
              <Input
                label="Subject"
                placeholder="Subject you teach"
                value={form.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
              />
              <Input
                label="Class In-Charge"
                placeholder="Class you're in charge of"
                value={form.classIncharge}
                onChange={(e) => handleChange("classIncharge", e.target.value)}
                className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>
          )}

          {role === "authority" && (
            <div className="mt-8 space-y-5">
              <h3 className="text-[#0F172A] font-medium border-b pb-2">
                Authority Information
              </h3>
              <Input
                label="Employee ID"
                placeholder="Enter employee ID"
                value={form.employeeId}
                onChange={(e) => handleChange("employeeId", e.target.value)}
                className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
              />
              <Input
                label="Designation"
                placeholder="Your designation"
                value={form.designation}
                onChange={(e) => handleChange("designation", e.target.value)}
                className="border-gray-200 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
              />
            </div>
          )}

          {/* Submit Button */}
          <div className="mt-10">
            <Button
              text={loading ? "Creating Account..." : "Create Account"}
              variant="gradient"
              onClick={handleRegister}
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#2563EB] to-[#22C55E] hover:from-[#1d4ed8] hover:to-[#16a34a] text-white font-medium py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl"
            />
          </div>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-[#1E293B]">
              Already have an account?{" "}
              <button
                onClick={() => router.push("/auth/login")}
                className="text-[#2563EB] font-medium hover:underline"
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-[#1E293B]/60">
          <p>By registering, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
}