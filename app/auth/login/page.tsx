"use client";

import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { login } from "@/services/auth.service";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await login({ mobile, password });
      localStorage.setItem("token", res.token);
      switch (res.role) {
        case 'STUDENT':
          router.push('/dashboard/student');
          break;
        case 'TEACHER':
          router.push('/dashboard/teacher');
          break;
        case 'AUTHORITY':
          router.push('/dashboard/headmaster');
          break;
        case 'STATEAUTHORITY':
          router.push('/dashboard/state');
          break;
      }
    } catch (err: any) {
      const message = err.response?.data?.message || 'Somthing Went to worng';
      alert(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg w-full max-w-sm shadow">
        <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

        <Input placeholder="Mobile Number text-500" value={mobile} onChange={(e)=> setMobile(e.target.value)}/>
        <div className="mt-4">
          <Input placeholder="Password" type="password" value={password} onChange={(e)=> setPassword(e.target.value)}/>
        </div>

        <div className="mt-6">
          <Button text="Login" onClick={handleLogin} />
        </div>

        <p className="text-sm text-center text-gray-600 mt-4">
          New user?{" "}
          <span
            className="text-blue-700 cursor-pointer"
            onClick={() => router.push("/auth/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
