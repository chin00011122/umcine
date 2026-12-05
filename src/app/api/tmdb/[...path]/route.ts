const TMDB_API_BASE_URL = process.env.TMDB_API_BASE_URL;
const TMDB_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN;

const allowedPaths = [/^movie\/popular$/, /^search\/movie$/, /^movie\/\d+$/];

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

export async function GET(request: Request, { params }: RouteContext) {
  const { path } = await params;
  const tmdbPath = path.join("/");

  if (!allowedPaths.some((allowedPath) => allowedPath.test(tmdbPath))) {
    return Response.json({ message: "요청할 수 없는 TMDB 경로예요." }, { status: 404 });
  }

  if (!TMDB_API_BASE_URL || !TMDB_ACCESS_TOKEN) {
    return Response.json({ message: "TMDB 서버 환경 변수가 설정되지 않았어요." }, { status: 500 });
  }

  const upstreamUrl = new URL(`${tmdbPath}${new URL(request.url).search}`, `${TMDB_API_BASE_URL.replace(/\/$/, "")}/`);

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      headers: { Authorization: `Bearer ${TMDB_ACCESS_TOKEN}` },
      cache: "no-store",
    });

    return new Response(upstreamResponse.body, {
      status: upstreamResponse.status,
      headers: {
        "Content-Type": upstreamResponse.headers.get("Content-Type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json({ message: "TMDB에 연결하지 못했어요." }, { status: 502 });
  }
}
