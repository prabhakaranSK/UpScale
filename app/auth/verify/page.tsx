"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Progress from "@/components/ui/Progress";
import { otpVerification, otpResend } from "@/services/auth.service";
import Input from "@/components/ui/Input";

export default function VerifyPage() {
  const router = useRouter();
  const [userMobile, setUserMobile] = useState<string | null>(null);
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [progress, setProgress] = useState(60);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // only numbers
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  useEffect(()=>{
    const mobile = localStorage.getItem('otp-mobile');
    if(!mobile){
      router.push("/auth/register");
    }
    setUserMobile(mobile);
  },[])

  const handleVerifyOtp = async () => {
    const fullOtp = otp.join("");
    if (fullOtp.length !== 6) {
      setError('Please Enter the 6-digit valied OTP');
      return;
    }

    try {
      setLoading(true);
      setError('')

      const payload = {
        mobile: userMobile!,
        otp: fullOtp
      }
      const res = await otpVerification(payload);
      setProgress(100);
      setTimeout(() => router.push("/auth/login"), 500);
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "OTP verification failed"
      );
      setProgress(0);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpResend = async () => {
    try {
      if (!userMobile) {
        setError('Please Enter Registered Mobile Number');
        return;
      }
      const res = await otpResend({mobile: userMobile!});
      return;
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "OTP verification failed"
      );
      setProgress(0);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-950 px-4">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-xl w-full max-w-sm shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-3 text-blue-700 dark:text-blue-400">
          OTP Verification
        </h2>

        <p className="text-sm text-gray-600 dark:text-gray-300 text-center mb-6">
          Enter the 6-digit OTP sent to your mobile
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-between gap-2 mb-5">
          {otp.map((digit, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              className="
                w-12 h-12 text-center text-lg font-semibold
                border rounded-lg border-gray-300 dark:border-gray-700
                focus:outline-none focus:ring-2 focus:ring-blue-500
                bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                transition-all duration-200
              "
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <Progress percentage={progress} />
        </div>

        {/* Verify Button */}
        <Button
          text="Verify OTP"
          onClick={handleVerifyOtp}
          variant="gradient"
        />
        <Button
          text="Resend OTP"
          onClick={handleOtpResend}
          variant="gradient"
        />
      </div>
    </div>
  );
}
