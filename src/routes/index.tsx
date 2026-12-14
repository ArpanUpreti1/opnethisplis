import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { story } from "@/story/config";

const Storybook = lazy(() => import("@/components/story/Storybook"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: story.meta.title },
      { name: "description", content: story.meta.description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: story.meta.title },
      { property: "og:description", content: story.meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Loading() {
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <p className="font-hand text-3xl font-bold text-cocoa-soft">{story.loading}</p>
    </div>
  );
}

function Index() {
  return (
    <ClientOnly fallback={<Loading />}>
      <Suspense fallback={<Loading />}>
        <Storybook />
      </Suspense>
    </ClientOnly>
  );
}
