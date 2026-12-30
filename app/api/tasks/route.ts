import { listTasks, saveTask } from "./data";
export async function GET(request: Request) {
  const p = new URL(request.url).searchParams;
  const all = await listTasks();
  const base = all.filter(
    (t) =>
      (p.get("saved") !== "1" || t.saved) &&
      (!p.get("subject") || p.get("subject") === t.subject) &&
      [t.title, t.subject]
        .join(" ")
        .toLowerCase()
        .includes((p.get("q") || "").trim().toLowerCase()),
  );
  const rows = base.filter(
    (t) => !p.get("status") || p.get("status") === t.status,
  );
  const field = p.get("sort"),
    dir = p.get("order") === "asc" ? 1 : -1;
  rows.sort(
    (a, b) =>
      dir *
      (field === "title" || field === "due"
        ? a[field].localeCompare(b[field])
        : a.id - b.id),
  );
  const limit = Math.max(1, Math.min(50, parseInt(p.get("limit") || "") || 6));
  const pages = Math.max(1, Math.ceil(rows.length / limit));
  const page = Math.max(1, Math.min(pages, parseInt(p.get("page") || "") || 1));
  const counts: Record<string, number> = {};
  for (const t of base) counts[t.status] = (counts[t.status] || 0) + 1;
  return Response.json({
    items: rows.slice((page - 1) * limit, page * limit),
    total: rows.length,
    page,
    pages,
    limit,
    counts,
    all: base.length,
  });
}
export async function POST(req: Request) {
  const task = await saveTask(await req.json().catch(() => null));
  return task
    ? Response.json(task, { status: 201 })
    : Response.json({ message: "Ma’lumotlarni tekshiring" }, { status: 400 });
}
