import Editor from "@/app/components/Editor";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ back?: string }>;
}) {
  return <Editor back={(await searchParams).back} />;
}
