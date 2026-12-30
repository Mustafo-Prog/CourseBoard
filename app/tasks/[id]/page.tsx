import Editor from "@/app/components/Editor";
import { getTask } from "@/app/api/tasks/data";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ back?: string }>;
}) {
  const task = await getTask(Number((await params).id));
  if (!task) notFound();
  return <Editor task={task} back={(await searchParams).back} />;
}
