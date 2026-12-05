const BACKEND_API_BASE_URL = process.env.BACKEND_API_BASE_URL;

const allowedPaths = [
  /^auth\/login$/,
  /^members$/,
  /^members\/(?:email|nickname)\/[^/]+$/,
  /^members\/me$/,
  /^members\/\d+\/ratings$/,
  /^favorites(?:\/\d+)?$/,
  /^ratings(?:\/\d+)?$/,
];

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

async function proxyRequest(request: Request, { params }: RouteContext) {
  const { path } = await params;
  const backendPath = path.join("/");

  if (!allowedPaths.some((allowedPath) => allowedPath.test(backendPath))) {
    return Response.json({ message: "요청할 수 없는 백엔드 경로예요." }, { status: 404 });
  }

  if (!BACKEND_API_BASE_URL) {
    return Response.json({ message: "백엔드 서버 주소가 설정되지 않았어요." }, { status: 500 });
  }

  const incomingUrl = new URL(request.url);
  const upstreamUrl = new URL(`${backendPath}${incomingUrl.search}`, `${BACKEND_API_BASE_URL.replace(/\/$/, "")}/`);
  const headers = new Headers();
  const contentType = request.headers.get("Content-Type");
  const authorization = request.headers.get("Authorization");
  if (contentType) headers.set("Content-Type", contentType);
  if (authorization) headers.set("Authorization", authorization);

  try {
    const upstreamResponse = await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : await request.arrayBuffer(),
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
    return Response.json({ message: "백엔드에 연결하지 못했어요." }, { status: 502 });
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
