import { Suspense } from "react";
import { MovieListPage } from "@/screens/movies/movie-list-page";

interface HomePageProps {
  searchParams: Promise<{ page?: string | string[] }>;
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense fallback={<main className="p-8" role="status">영화 목록을 준비하고 있어요.</main>}>
      <MovieListScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function MovieListScreen({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const pageValue = Array.isArray(params.page) ? params.page[0] : params.page;
  const parsedPage = Number(pageValue);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return <MovieListPage page={page} />;
}
