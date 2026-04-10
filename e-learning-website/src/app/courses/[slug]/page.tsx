import { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses } from "@/lib/mock-data";
import { createOrder } from "@/lib/actions";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  if (!course) return { title: "Course not found" };
  return {
    title: `${course.title} | SkillBridge`,
    description: course.description
  };
}

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  if (!course) notFound();
  const currentCourse = course;

  async function orderAction() {
    "use server";
    await createOrder(currentCourse.id, "u1");
  }

  return (
    <main className="container">
      <article className="card">
        <h1>{currentCourse.title}</h1>
        <p>{currentCourse.description}</p>
        <p>Instructor: {currentCourse.instructor}</p>
        <p>Price: {currentCourse.price === 0 ? "Free" : `$${currentCourse.price}`}</p>
        <h3>Curriculum</h3>
        <ul>{currentCourse.curriculum.map((item) => <li key={item}>{item}</li>)}</ul>
        <form action={orderAction}><button className="btn" type="submit">Create order</button></form>
      </article>
    </main>
  );
}
