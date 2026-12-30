import Board from "@/app/components/Board";
import { Suspense } from "react";
export default function Page() {
  return (
    <Suspense fallback={<p>Yuklanmoqda…</p>}>
      <Board />
    </Suspense>
  );
}
