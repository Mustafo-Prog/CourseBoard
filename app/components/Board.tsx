"use client";
import { useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Bookmark,
  Search,
  Plus,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  CalendarDays,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Atom,
} from "lucide-react";
import { Task, states, subjects, dateLabel } from "@/app/model";
type Result = {
  items: Task[];
  total: number;
  page: number;
  pages: number;
  limit: number;
  counts: Record<string, number>;
  all: number;
};
export default function Board() {
  const router = useRouter(),
    path = usePathname(),
    query = useSearchParams();
  const saved = path === "/saved";
  const [data, set] = useState<Result>(),
    [error, fail] = useState(""),
    [rev, reload] = useState(0),
    [busy, wait] = useState(false);
  const [input, type] = useState(query.get("q") || "");
  const params = new URLSearchParams(query);
  if (saved) params.set("saved", "1");
  else params.delete("saved");
  const url = "/api/tasks?" + params;
  const search = query.get("q") || "";
  function change(values: Record<string, string>, replace = false) {
    const next = new URLSearchParams(query);
    next.delete("page");
    for (const [key, value] of Object.entries(values))
      if (value) next.set(key, value);
      else next.delete(key);
    const href = path + (next.size ? "?" + next : "");
    if (replace) router.replace(href, { scroll: false });
    else router.push(href, { scroll: false });
  }
  useEffect(() => {
    type(search);
  }, [search]);
  useEffect(() => {
    if (input === search) return;
    const timer = setTimeout(() => change({ q: input }, true), 320);
    return () => clearTimeout(timer);
  }, [input, search, query]);
  useEffect(() => {
    const controller = new AbortController();
    fail("");
    fetch(url, { signal: controller.signal, cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw Error();
        return res.json();
      })
      .then((value) => {
        if (!controller.signal.aborted) set(value);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail("Yuklab bo‘lmadi");
      });
    return () => controller.abort();
  }, [url, rev]);
  async function update(t: Task, remove = false) {
    if (
      remove &&
      !window.confirm("“" + t.title + "” topshirig‘ini o‘chirasizmi?")
    )
      return;
    wait(true);
    try {
      const res = await fetch(
        "/api/tasks/" + t.id,
        remove
          ? { method: "DELETE" }
          : {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ saved: !t.saved }),
            },
      );
      if (!res.ok) throw Error();
      if ((remove || saved) && data?.items.length === 1 && data.page > 1)
        change({ page: String(data.page - 1) });
      reload((x) => x + 1);
    } catch {
      fail("O‘zgarish saqlanmadi");
    } finally {
      wait(false);
    }
  }
  function sort(field: string, title: string) {
    const active = query.get("sort") === field,
      asc = query.get("order") === "asc";
    const Icon = active ? (asc ? ArrowUp : ArrowDown) : ArrowUpDown;
    return (
      <button
        onClick={() =>
          change({ sort: field, order: active && asc ? "desc" : "asc" })
        }
      >
        {title}
        <Icon size={14} />
      </button>
    );
  }
  const back = encodeURIComponent(path + (query.size ? "?" + query : ""));
  return (
    <>
      <section className="banner">
        <div>
          <h1>{saved ? "Saqlanganlar" : "Topshiriqlar"}</h1>
          <p>
            {saved
              ? "Belgilab qo‘yilgan topshiriqlaringiz"
              : "Darslaringizni rejalashtiring va natijalarni kuzating."}
          </p>
          <Link href={"/tasks/add?back=" + back} className="primary">
            <Plus size={19} />
            Yangi topshiriq
          </Link>
        </div>
      </section>
      <section className="panel">
        <div className="tools">
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Topshiriq qidirish..."
              value={input}
              onChange={(e) => type(e.target.value)}
            />
          </label>
          <label className="filter">
            <SlidersHorizontal size={17} />
            <select
              aria-label="Fan"
              value={query.get("subject") || ""}
              onChange={(e) => change({ subject: e.target.value })}
            >
              <option value="">Barcha fanlar</option>
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="tabs">
          {["", ...states].map((s, i) => (
            <button
              key={s}
              className={(query.get("status") || "") === s ? "active" : ""}
              onClick={() => change({ status: s })}
            >
              {i > 0 && <i className={"dot s" + (i - 1)} />}
              {s || "Barchasi"}
              <small>{data ? (i ? data.counts[s] || 0 : data.all) : "–"}</small>
            </button>
          ))}
        </div>
        {error ? (
          <p className="empty">
            {error}{" "}
            <button onClick={() => reload((x) => x + 1)}>Qayta urinish</button>
          </p>
        ) : !data ? (
          <p className="empty">Yuklanmoqda…</p>
        ) : (
          <>
            <div className="table">
              <table>
                <thead>
                  <tr>
                    <th>{sort("title", "Topshiriq nomi")}</th>
                    <th>Fan</th>
                    <th>{sort("due", "Muddat")}</th>
                    <th>Holat</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((t) => {
                    const href = "/tasks/" + t.id + "?back=" + back;
                    return (
                      <tr key={t.id}>
                        <td>
                          <Link href={href}>
                            <span
                              className={"tech c" + subjects.indexOf(t.subject)}
                            >
                              {t.subject === "React" ? (
                                <Atom size={21} />
                              ) : (
                                ["N", "", "TS", "JS", "#", "<>"][
                                  subjects.indexOf(t.subject)
                                ]
                              )}
                            </span>
                            {t.title}
                          </Link>
                        </td>
                        <td>{t.subject}</td>
                        <td>
                          <span className="date">
                            <CalendarDays size={16} />
                            {dateLabel(t.due)}
                          </span>
                        </td>
                        <td>
                          <span
                            className={"badge s" + states.indexOf(t.status)}
                          >
                            {t.status}
                          </span>
                        </td>
                        <td>
                          <div className="actions">
                            <button
                              title="Saqlash"
                              aria-pressed={t.saved}
                              disabled={busy}
                              onClick={() => update(t)}
                            >
                              <Bookmark
                                fill={t.saved ? "currentColor" : "none"}
                              />
                            </button>
                            <Link title="Tahrirlash" href={href}>
                              <Pencil />
                            </Link>
                            <button
                              title="O‘chirish"
                              disabled={busy}
                              onClick={() => update(t, true)}
                            >
                              <Trash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {!data.total && (
              <div className="empty">
                Topshiriq topilmadi.{" "}
                <Link href={path} onClick={() => type("")}>
                  Filtrlarni tozalash
                </Link>
              </div>
            )}
            <footer>
              <span>
                {data.total ? (data.page - 1) * data.limit + 1 : 0}–
                {Math.min(data.page * data.limit, data.total)} / {data.total} ta
              </span>
              <div className="pages">
                <button
                  aria-label="Oldingi"
                  disabled={data.page === 1}
                  onClick={() => change({ page: String(data.page - 1) })}
                >
                  <ChevronLeft />
                </button>
                {Array.from({ length: data.pages }, (_, i) => i + 1)
                  .filter((n) => Math.abs(n - data.page) < 3)
                  .map((n) => (
                    <button
                      className={n === data.page ? "selected" : ""}
                      key={n}
                      onClick={() => change({ page: String(n) })}
                    >
                      {n}
                    </button>
                  ))}
                <button
                  aria-label="Keyingi"
                  disabled={data.page === data.pages}
                  onClick={() => change({ page: String(data.page + 1) })}
                >
                  <ChevronRight />
                </button>
              </div>
            </footer>
          </>
        )}
      </section>
    </>
  );
}
