"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const canSubmit = useMemo(() => {
    if (name.trim().length < 2) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return false;
    if (password.length < 8) return false;
    if (password !== confirm) return false;
    return true;
  }, [name, email, password, confirm]);

  const onSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!canSubmit) {
        toast.error("Kiểm tra lại: tên ≥2 ký tự, email hợp lệ, mật khẩu ≥8 ký tự và khớp xác nhận.");
        return;
      }
      document.cookie = `token=demo-token; path=/`;
      document.cookie = `role=USER; path=/`;
      document.cookie = `paid=false; path=/`;
      toast.success("Tạo tài khoản thành công (demo).");
      router.push("/login");
    },
    [canSubmit, router]
  );

  return (
    <div className="relative min-h-[calc(100vh-73px)] overflow-hidden bg-slate-950 px-4 py-16 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(139,92,246,0.18),transparent_55%)]" />
      <div className="relative mx-auto w-full max-w-md">
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-violet-500/10 backdrop-blur-xl">
          <h1 className="text-2xl font-bold text-white">Đăng ký</h1>
          <p className="mt-2 text-sm text-slate-400">Tạo tài khoản và bắt đầu học ngay hôm nay.</p>
          <form className="mt-8 space-y-5" onSubmit={onSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                Họ và tên
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@email.com"
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                Mật khẩu
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 8 ký tự"
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
              />
            </div>
            <div>
              <label htmlFor="confirm" className="block text-sm font-medium text-slate-300">
                Xác nhận mật khẩu
              </label>
              <input
                id="confirm"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Nhập lại mật khẩu"
                className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/30"
              />
            </div>
            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Tạo tài khoản
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Đã có tài khoản?{" "}
            <Link href="/login" className="font-medium text-violet-300 hover:underline">
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
