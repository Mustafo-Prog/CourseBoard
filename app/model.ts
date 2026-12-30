export const subjects = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "CSS",
  "HTML",
];
export const states = [
  "Berilgan",
  "Jarayonda",
  "Qabul qilingan",
  "Bajarilmagan",
];
export type Task = {
  id: number;
  title: string;
  subject: string;
  status: string;
  due: string;
  description: string;
  saved: boolean;
};
export function valid(t: Task) {
  return (
    typeof t.title === "string" &&
    !!t.title.trim() &&
    t.title.length <= 90 &&
    subjects.includes(t.subject) &&
    states.includes(t.status) &&
    typeof t.description === "string" &&
    t.description.length <= 1500 &&
    typeof t.saved === "boolean" &&
    typeof t.due === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(t.due) &&
    !isNaN(Date.parse(t.due)) &&
    new Date(t.due).toISOString().slice(0, 10) === t.due
  );
}
export function dateLabel(d: string) {
  const [y, m, day] = d.split("-");
  return (
    day +
    " " +
    [
      "yan",
      "fev",
      "mar",
      "apr",
      "may",
      "iyn",
      "iyl",
      "avg",
      "sen",
      "okt",
      "noy",
      "dek",
    ][+m - 1] +
    ", " +
    y
  );
}
