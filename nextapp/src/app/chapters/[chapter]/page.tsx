import ChapterStubClient from "./ChapterStubClient";

const CHAPTERS = [
  "nexent",
  "irise",
  "writing",
  "media",
  "gaming",
  "school",
  "football",
  "music",
  "life",
];

export function generateStaticParams() {
  return CHAPTERS.map((chapter) => ({ chapter }));
}

export default async function ChapterStubPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;
  return <ChapterStubClient chapter={chapter} />;
}
