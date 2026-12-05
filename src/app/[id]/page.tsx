import { Suspense } from "react";

interface DynamicTodoPageProps {
  params: Promise<{ id: string }>;
}

interface Todo {
  title: string;
}

export default function DynamicTodoPage({ params }: DynamicTodoPageProps) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-5xl px-6 py-12" role="status">할 일을 불러오는 중이에요.</main>}>
      <TodoContent params={params} />
    </Suspense>
  );
}

async function TodoContent({ params }: DynamicTodoPageProps) {
  const { id } = await params;
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${encodeURIComponent(id)}`);

  if (!response.ok) {
    throw new Error("할 일을 불러오지 못했어요.");
  }

  const todo: Todo = await response.json();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-bold">Todo {id}</h1>
      <p className="mt-4">{todo.title}</p>
    </main>
  );
}
