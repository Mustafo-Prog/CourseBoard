import { listTasks } from "@/app/api/tasks/data";
import { dateLabel, states } from "@/app/model";
import Link from "next/link";
export const dynamic = "force-dynamic";
export default async function Page() {
  const tasks = (await listTasks()).sort((a, b) => a.due.localeCompare(b.due));
  return (
    <section className="panel edit">
      <h1>Taqvim</h1>
      {!tasks.length && "Topshiriqlar yo‘q"}
      {tasks.map((t) => (
        <Link
          className="agenda"
          key={t.id}
          href={"/tasks/" + t.id + "?back=/calendar"}
        >
          <span>{dateLabel(t.due)}</span>
          <strong>{t.title}</strong>
          <span className={"badge s" + states.indexOf(t.status)}>
            {t.status}
          </span>
        </Link>
      ))}
    </section>
  );
}
