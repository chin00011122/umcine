import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "새 페이지 | Next.js",
  description: "Next.js App Router의 정적 페이지 예제입니다.",
  openGraph: {
    title: "Next.js 연습장",
    description: "작은 예제로 Next.js를 배워요.",
    images: ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3"],
  },
};

export default function NewPage() {
  return <main className="mx-auto max-w-5xl px-6 py-12"><h1>This is New Page.</h1></main>;
}
