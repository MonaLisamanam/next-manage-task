"use client";

import Image from "next/image";
import { useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClick = () => {
    if (password === "sauiot") {
      router.push("/alltask");
    } else {
      Swal.fire({
        icon: "error",
        title: "ไม่อนุญาต",
        text: "รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
      });
    }
  };

  return (
    <div className="w-full min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-xl bg-white flex flex-col items-center rounded-xl shadow-xl p-10">
        <Image
          src="/imgtask.png"
          alt="Task illustration"
          width={150}
          height={150}
          priority
        />

        <h1 className="text-xl font-semibold mt-3">
          Welcome to Task Management App!
        </h1>

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="border border-gray-400 rounded-lg p-2 w-2/3 mt-5 text-center text-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label className="mt-2 text-sm">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword((s) => !s)}
            className="mr-1"
          />
          แสดงรหัสผ่าน
        </label>

        <button
          onClick={handleClick}
          className="bg-blue-500 hover:bg-blue-700 w-2/3 text-white font-bold p-2 rounded-lg mt-5 cursor-pointer"
        >
          เข้าสู่ระบบ
        </button>
      </div>
    </div>
  );
}