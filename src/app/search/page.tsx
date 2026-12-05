import { Suspense } from "react";
import { SearchPage } from "@/screens/movies/search-page";

interface SearchRouteProps {
  searchParams: Promise<{ query?: string | string[]; page?: string | string[] }>;
}

export default function SearchRoute({ searchParams }: SearchRouteProps) {
  return (
    <Suspense fallback={<main className="p-8" role="status">검색 화면을 준비하고 있어요.</main>}>
      <SearchRouteContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchRouteContent({ searchParams }: SearchRouteProps) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.query) ? params.query[0] : params.query;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const parsedPage = Number(rawPage);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const query = rawQuery ?? "";
  return <SearchPage key={`${query}:${page}`} query={query} page={page} />;
}
