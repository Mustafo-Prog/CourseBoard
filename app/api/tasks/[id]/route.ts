import { getTask, removeTask, saveTask } from "../data";
type Context = { params: Promise<{ id: string }> };
function missing() {
  return Response.json({ message: "Topshiriq topilmadi" }, { status: 404 });
}
export async function GET(_: Request, { params }: Context) {
  const row = await getTask(Number((await params).id));
  return row ? Response.json(row) : missing();
}
export async function PATCH(req: Request, { params }: Context) {
  const task = await saveTask(
    await req.json().catch(() => null),
    Number((await params).id),
  );
  if (task === null) return missing();
  return task
    ? Response.json(task)
    : Response.json({ message: "Ma’lumotlarni tekshiring" }, { status: 400 });
}
export async function DELETE(_: Request, { params }: Context) {
  return (await removeTask(Number((await params).id)))
    ? new Response(null, { status: 204 })
    : missing();
}
