import type { Metadata } from "next";
import { coursesData } from "../../../../data/courses";
import LessonClientPage from "../../../../components/LessonClientPage";

interface PageProps {
  params: {
    courseId: string;
    lessonId: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const course = coursesData.find((c) => c.id === params.courseId);
  const lesson = course?.lessons.find((l) => l.id === params.lessonId);

  if (!course || !lesson) {
    return {
      title: "Guide Not Found - RajnishDocs",
    };
  }

  // Strip raw emojis from the HTML title and append a sleek Apple symbol
  const cleanTitle = lesson.title.replace(/🍎|/g, "").trim();

  return {
    title: `${cleanTitle} | ${course.name} - RajnishDocs `,
    description: `Learn ${cleanTitle} inside the ${course.name} course. RajnishDocs makes coding simple, fun, and easy for beginners on Mac.`,
    alternates: {
      canonical: `/learn/${params.courseId}/${params.lessonId}`,
    },
    openGraph: {
      title: `${cleanTitle} | ${course.name} - RajnishDocs `,
      description: `Learn ${cleanTitle} inside the ${course.name} course. RajnishDocs makes coding simple, fun, and easy for beginners on Mac.`,
      url: `/learn/${params.courseId}/${params.lessonId}`,
      siteName: "RajnishDocs",
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${cleanTitle} | ${course.name} - RajnishDocs `,
      description: `Learn ${cleanTitle} inside the ${course.name} course. RajnishDocs makes coding simple, fun, and easy for beginners on Mac.`,
    },
  };
}

export default function LessonPage({ params }: PageProps) {
  return (
    <LessonClientPage
      courseId={params.courseId}
      lessonId={params.lessonId}
    />
  );
}
