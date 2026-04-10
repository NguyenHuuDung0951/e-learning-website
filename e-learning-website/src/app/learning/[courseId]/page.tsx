type Props = { params: Promise<{ courseId: string }> };

export default async function LearningPage({ params }: Props) {
  const { courseId } = await params;
  return (
    <main className="container">
      <div className="card">
        <h1>Learning Space</h1>
        <p>You are watching course: {courseId}</p>
      </div>
    </main>
  );
}
