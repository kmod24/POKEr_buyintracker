import { BentoGameGrid } from "@/components/bento-game-grid";

export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
      <BentoGameGrid />
    </div>
  );
}
