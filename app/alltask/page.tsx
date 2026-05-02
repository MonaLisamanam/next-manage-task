"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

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
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    setTasks(savedTasks);
  }, []);

  const handleDeleteClick = async (id: string) => {
    const result = await Swal.fire({
      title: "ยืนยันการลบ?",
      text: "รายการนี้จะถูกลบอย่างถาวร",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, ลบ",
      cancelButtonText: "ยกเลิก",
    });

    if (!result.isConfirmed) return;

    const newTasks = tasks.filter((task) => task.id !== id);

    localStorage.setItem("tasks", JSON.stringify(newTasks));
    setTasks(newTasks);

    Swal.fire({
      icon: "success",
      title: "สำเร็จ",
      text: "ลบงานเรียบร้อยแล้ว",
      confirmButtonText: "ตกลง",
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto mt-10 bg-white flex flex-col items-center rounded-xl shadow-xl p-10">
      <Image src="/imgtask.png" alt="imgtask" width={120} height={120} priority />

      <h1 className="text-xl mt-2 font-semibold">Manage Tasks</h1>
      <h1 className="text-lg">งานทั้งหมด</h1>

      <div className="w-full flex justify-end mt-5 mb-5">
        <Link
          href="/addtask"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
        >
          เพิ่มงาน
        </Link>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full border border-gray-500 text-sm">
          <thead>
            <tr>
              <th className="border border-gray-500 bg-gray-300 p-2">รูป</th>
              <th className="border border-gray-500 bg-gray-300 p-2">ชื่องาน</th>
              <th className="border border-gray-500 bg-gray-300 p-2">
                รายละเอียดงาน
              </th>
              <th className="border border-gray-500 bg-gray-300 p-2">
                วันที่เพิ่มงาน
              </th>
              <th className="border border-gray-500 bg-gray-300 p-2">
                สถานะงาน
              </th>
              <th className="border border-gray-500 bg-gray-300 p-2">
                วันที่แก้ไขงาน
              </th>
              <th className="border border-gray-500 bg-gray-300 p-2">จัดการ</th>
            </tr>
          </thead>

          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan={7} className="border border-gray-500 p-5 text-center">
                  ยังไม่มีข้อมูลงาน
                </td>
              </tr>
            ) : (
              tasks.map((item) => (
                <tr key={item.id}>
                  <td className="border border-gray-500 p-2 text-center">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-[60px] h-[60px] mx-auto rounded object-cover"
                      />
                    ) : (
                      "-"
                    )}
                  </td>

                  <td className="border border-gray-500 p-2">{item.title}</td>
                  <td className="border border-gray-500 p-2">{item.detail}</td>

                  <td className="border border-gray-500 p-2 text-center">
                    {new Date(item.created_at).toLocaleDateString("th-TH")}
                  </td>

                  <td className="border border-gray-500 p-2 text-center">
                    {item.is_completed ? "เสร็จสิ้น" : "ยังไม่เสร็จ"}
                  </td>

                  <td className="border border-gray-500 p-2 text-center">
                    {new Date(item.updated_at).toLocaleDateString("th-TH")}
                  </td>

                  <td className="border border-gray-500 p-2 text-center">
                    <Link
                      href={`/edittask/${item.id}`}
                      className="cursor-pointer text-green-600 hover:underline"
                    >
                      แก้ไข
                    </Link>

                    <span className="mx-2">|</span>

                    <button
                      className="cursor-pointer text-red-600 hover:underline"
                      onClick={() => handleDeleteClick(item.id)}
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}