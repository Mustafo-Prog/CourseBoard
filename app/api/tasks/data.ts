import { supabase } from "@/app/lib/supabase";
import { valid, type Task } from "@/app/model";
export async function listTasks(): Promise<Task[]> {
  const { data, error } = await supabase.from("tasks").select("*");

  if (error) {
    throw error
  }

  return data
}
export async function getTask(id: number): Promise<Task | null> {
  if(!Number.isInteger(id) || id < 1 || id > 2147483647) return null;

  const { data, error } = await supabase.from("tasks").select("*").eq("id", id).maybeSingle();

  if(error) {
    throw error
  }


  return data;
} 
export async function saveTask(input: unknown, id?: number) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const fields = [
    "title", "subject", "status", "due", "description", "saved"
  ];

  const keys = Object.keys(input);
  if (!keys.length || keys.some(k => !fields.includes(k))) return false;

  const old = id === undefined ? null : await getTask(id);

  if (id !== undefined && !old) return null;

  const changes = {...input} as Partial<Task>;

  const task = {
    id: 0,
    description: "",
    saved: false,
    ...old,
    ...changes
  } as Task;

  if (!valid(task)) return false;

  if("title" in changes) changes.title = task.title.trim();

  const table = supabase.from("tasks");

  const query = id === undefined ? table.insert(changes) : table.update(changes).eq("id", id);
  const { data, error } = await query.select("*").maybeSingle();
  
  if(error) throw error;
  return data;
}
export async function removeTask(id: number) {
  if(!Number.isInteger(id) || id < 1 || id > 2147483647) return false;
  const { data, error } = await supabase.from("tasks").delete().eq("id", id).select("id");

  if (error) throw error;
  return data.length > 0;
}
