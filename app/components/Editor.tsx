"use client";
import { Task, subjects, states } from "@/app/model";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
export default function Editor({ task, back }: { task?: Task; back?: string }) {
  const router = useRouter();
  const [busy, set] = useState(false),
    [error, fail] = useState(false);
  const href =
    back && /^\/(tasks|saved|calendar)(\?.*)?$/.test(back) ? back : "/tasks";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    set(true);
    fail(false);
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/tasks" + (task ? "/" + task.id : ""), {
        method: task ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw Error();
      router.push(task ? href : "/tasks");
      router.refresh();
    } catch {
      set(false);
      fail(true);
    }
  }
  return (
    <form className="panel edit" onSubmit={submit}>
      <Link href={href}>
        <ArrowLeft size={16} />
        Orqaga
      </Link>
      <h1>{task ? "Topshiriqni tahrirlash" : "Yangi topshiriq"}</h1>
      <label>
        Topshiriq nomi
        <input
          name="title"
          defaultValue={task?.title}
          required
          pattern=".*\S.*"
          maxLength={90}
        />
      </label>
      <div className="pair">
        <label>
          Fan
          <select name="subject" defaultValue={task?.subject}>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Holat
          <select name="status" defaultValue={task?.status}>
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Muddat
        <input required type="date" name="due" defaultValue={task?.due} />
      </label>
      <label>
        Tavsif
        <textarea
          name="description"
          rows={4}
          maxLength={1500}
          defaultValue={task?.description}
        />
      </label>
      {error && <span role="alert">Saqlanmadi. Maydonlarni tekshiring.</span>}
      <div className="actions">
        <Link href={href}>Bekor qilish</Link>
        <button className="primary" disabled={busy}>
          {busy ? "Saqlanmoqda…" : "Saqlash"}
        </button>
      </div>
    </form>
  );
}
