import { AlertButton } from "./alert-button";

export default function ClientBoundaryExamplePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-bold">Server Component와 Client Component</h1>
      <p className="mt-3">이 페이지는 Server Component이고, 클릭 이벤트가 필요한 버튼만 Client Component예요.</p>
      <AlertButton />
    </main>
  );
}
