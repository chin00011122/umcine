import Image from "next/image";
import { GeistSans } from "geist/font/sans";

const imageUrl = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3";

export default function MediaPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-5 px-6 py-12">
      <h1 className={`${GeistSans.className} text-3xl font-bold`}>Hello, Next.js!</h1>
      <section>
        <h2 className="mb-3 text-xl font-semibold">next/image로 표시한 이미지</h2>
        <Image
          src={imageUrl}
          alt="노트북으로 함께 작업하는 모습"
          width={600}
          height={400}
          sizes="600px"
        />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold">같은 원본을 img로 표시한 이미지</h2>
        <img src={imageUrl} alt="노트북으로 함께 작업하는 모습" width={600} height={400} />
      </section>
    </main>
  );
}
