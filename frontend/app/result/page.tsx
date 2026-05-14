import { Suspense } from "react";
import { notFound } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import Dashboard from "@/components/dashboard/Dashboard";
import ResultSkeleton from "@/components/dashboard/ResultSkeleton";
import { fetchCard } from "@/lib/api";

interface Props {
  searchParams: Promise<{ id?: string }>;
}

async function ResultContent({ shareId }: { shareId: string }) {
  let card;
  try {
    card = await fetchCard(shareId);
  } catch {
    notFound();
  }

  return (
    <Dashboard
      personality={card.personality}
      shareId={card.shareId}
      platformName={card.platformName}
      title={card.title}
    />
  );
}

export default async function ResultPage({ searchParams }: Props) {
  const { id: shareId } = await searchParams;

  if (!shareId) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />

      {/* Ambient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-secondary/4 blur-[160px] rounded-full" />
      </div>

      <main className="flex-1 max-w-[1440px] mx-auto w-full px-5 md:px-[64px] py-12">
        <Suspense fallback={<ResultSkeleton />}>
          <ResultContent shareId={shareId} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export async function generateMetadata({ searchParams }: Props) {
  const { id: shareId } = await searchParams;
  if (!shareId) return { title: "Result Not Found" };

  try {
    const card = await fetchCard(shareId);
    return {
      title: card.title ?? "My Watch Personality | Trakt Analyzer",
      description: card.personality.headline.shareText,
      openGraph: {
        title: card.title ?? "My Watch Personality",
        description: card.personality.headline.shareText,
        type: "website",
      },
    };
  } catch {
    return { title: "Trakt Analyzer" };
  }
}
