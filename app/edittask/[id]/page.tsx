"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import Link from "next/link";

type Task = {
  id: string;
  title: string;
  detail: string;
  image_url: string;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
};

export default function Page() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    const tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");
    const task = tasks.find((item) => item.id === id);

    if (!task) {
      Swal.fire({
        icon: "error",
        title: "ข้อผิดพลาด",
        text: "ไม่พบข้อมูลงาน",
        confirmButtonText: "ตกลง",
      }).then(() => {
        router.push("/alltask");
      });
      return;
    }

    setTitle(task.title);
    setDetail(task.detail);
    setIsCompleted(task.is_completed);
    setImagePreview(task.image_url || "");
  }, [id, router]);

  const handleSelectPicture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  const handleUpdateClick = () => {
    if (title.trim() === "" || detail.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "คำเตือน",
        text: "กรุณากรอกข้อมูลให้ครบถ้วน",
        confirmButtonText: "ตกลง",
      });
      return;
    }

    const tasks: Task[] = JSON.parse(localStorage.getItem("tasks") || "[]");

    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          title,
          detail,
          image_url: imagePreview,
          is_completed: isCompleted,
          updated_at: new Date().toISOString(),
        };
      }

      return task;
    });

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    Swal.fire({
      icon: "success",
      title: "สำเร็จ",
      text: "แก้ไขงานเรียบร้อยแล้ว",
      confirmButtonText: "ตกลง",
    }).then(() => {
      router.push("/alltask");
    });
  };

  const handleRemoveImage = () => {
    setImagePreview("");
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 bg-white flex flex-col items-center rounded-xl shadow-xl p-10">
      <Image src="/imgtask.png" alt="imgtask" width={75} height={75} />

      <h1 className="text-xl mt-2 font-semibold">Manage Task App</h1>
      <h1 className="text-lg">แก้ไขงาน</h1>

      <div className="w-full flex flex-col mt-5">
        <label>งานที่ทำ</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="w-full border border-gray-400 rounded p-2 text-black"
        />

        <label className="mt-3">รายละเอียดงาน</label>
        <textarea
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          className="w-full border border-gray-400 rounded p-2 text-black"
          rows={3}
        />

        <label className="mt-3">สถานะงาน</label>
        <select
          value={isCompleted ? "1" : "0"}
          onChange={(e) => setIsCompleted(e.target.value === "1")}
          className="w-full border border-gray-400 rounded p-2 text-black"
        >
          <option value="1">เสร็จ</option>
          <option value="0">ยังไม่เสร็จ</option>
        </select>

        <label className="mt-3">รูป</label>
        <input
          type="file"
          id="taskpicture"
          className="hidden"
          accept="image/*"
          onChange={handleSelectPicture}
        />

        <label
          htmlFor="taskpicture"
          className="w-40 bg-green-600 p-2 rounded text-center text-white cursor-pointer hover:bg-green-700"
        >
          คลิกเพื่อเลือกรูป
        </label>

        {imagePreview && (
          <div className="mt-3">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-[120px] h-[120px] rounded object-cover"
            />

            <button
              onClick={handleRemoveImage}
              className="mt-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              ลบรูป
            </button>
          </div>
        )}
      </div>

      <button
        className="w-full p-2 bg-blue-600 mt-3 rounded text-white cursor-pointer hover:bg-blue-700"
        onClick={handleUpdateClick}
      >
        บันทึกแก้ไขงาน
      </button>

      <Link href="/alltask" className="mt-3 text-blue-600">
        - กลับไปหน้าหลัก -
      </Link>
    </div>
  );
}