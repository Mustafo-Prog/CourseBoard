import Link from "next/link";
export default function NotFound() {
  return (
    <div className="empty">
      Topshiriq topilmadi. <Link href="/tasks">Orqaga</Link>
    </div>
  );
}
