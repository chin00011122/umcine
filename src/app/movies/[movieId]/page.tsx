import { Suspense } from "react";
import { MovieDetailPage } from "@/screens/movies/movie-detail-page";

interface MovieDetailRouteProps {
  params: Promise<{ movieId: string }>;
}

export default function MovieDetailRoute({ params }: MovieDetailRouteProps) {
  return (
    <Suspense fallback={<main className="p-8" role="status">영화 상세 정보를 준비하고 있어요.</main>}>
      <MovieDetailRouteContent params={params} />
    </Suspense>
  );
}

async function MovieDetailRouteContent({ params }: MovieDetailRouteProps) {
  const { movieId } = await params;
  return <MovieDetailPage movieId={movieId} />;
}
