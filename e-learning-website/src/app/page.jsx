import Image from "next/image";
import Link from "next/link";
import { featuredCourses } from "@/data/featuredCourses";

export const revalidate = 60;

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.35),transparent)]" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-20 h-80 w-80 rounded-full bg-indigo-600/15 blur-3xl" />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <p className="mb-4 inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
          E-learning theo chuẩn Next.js 14/15
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Mở khóa tiềm năng sáng tạo với{" "}
          <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
            khóa học trực tuyến
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          Học từ chuyên gia trong ngành — lộ trình rõ ràng, nội dung cập nhật, phù hợp cả người mới bắt đầu lẫn nâng cao kỹ năng.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110"
          >
            Bắt đầu miễn phí
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
          >
            Đã có tài khoản? Đăng nhập
          </Link>
        </div>
        <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-10 sm:max-w-none sm:grid-cols-3">
          {[
            { k: "12k+", l: "Học viên" },
            { k: "180+", l: "Bài giảng" },
            { k: "4.9", l: "Đánh giá TB" }
          ].map((item) => (
            <div key={item.l}>
              <dt className="text-2xl font-bold text-white">{item.k}</dt>
              <dd className="text-sm text-slate-500">{item.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Course highlights — server data */}
      <section className="relative border-t border-white/5 bg-slate-900/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Khóa học tiêu biểu</h2>
              <p className="mt-2 max-w-xl text-slate-400">
                Lấy từ phía server (SSG/ISR) — phù hợp SEO và tốc độ tải nhanh.
              </p>
            </div>
            <span className="text-sm text-indigo-300/90">Cập nhật mỗi 60 giây (ISR)</span>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <article
                key={course.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-xl shadow-black/20 transition hover:border-indigo-500/40 hover:shadow-indigo-500/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white backdrop-blur">
                    {course.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-white">{course.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{course.summary}</p>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-sm text-slate-500">{course.level}</span>
                    <span className="text-sm font-semibold text-indigo-300">
                      {course.price === 0 ? "Miễn phí" : `$${course.price}`}
                    </span>
                  </div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="mt-4 inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="relative py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">Về chúng tôi</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">
            Đội ngũ kỹ sư và giảng viên đam mê đào tạo — đặt trải nghiệm học viên làm trung tâm.
          </p>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Đội ngũ",
                body: "Giảng viên đang làm việc tại các sản phẩm thật, chia sẻ kinh nghiệm triển khai."
              },
              {
                title: "Tầm nhìn",
                body: "Trở thành nền tảng học tech hàng đầu khu vực, cập nhật công nghệ liên tục."
              },
              {
                title: "Sứ mệnh",
                body: "Giúp mọi người học đúng lộ trình, có dự án thực tế và portfolio để xin việc."
              }
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-6"
              >
                <h3 className="text-lg font-semibold text-indigo-200">{block.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950 py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:flex-row sm:justify-between sm:px-6">
          <div>
            <p className="font-semibold text-white">SkillBridge</p>
            <p className="mt-2 max-w-xs text-sm text-slate-500">Học online — linh hoạt, thực chiến, có chứng nhận.</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-300">Liên hệ</p>
            <a href="mailto:support@skillbridge.com" className="mt-2 block text-sm text-indigo-300 hover:underline">
              support@skillbridge.com
            </a>
            <p className="mt-3 text-xs text-slate-600">
              Canonical: <span className="text-slate-500">https://skillbridge.example</span>
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-300">Mạng xã hội</p>
            <ul className="mt-2 flex flex-wrap gap-3 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-white">
                  GitHub
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  YouTube
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-slate-600">© {new Date().getFullYear()} SkillBridge. All rights reserved.</p>
      </footer>
    </main>
  );
}
