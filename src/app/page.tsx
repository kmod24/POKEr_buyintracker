import { BentoGameGrid } from "@/components/bento-game-grid";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] w-full flex-1 flex-col items-center justify-center px-6 py-10">
      <BentoGameGrid />
    </div>
  );
}
