import { redirect } from "next/navigation";

/** "Sign in" = đăng nhập — dùng chung form tại /login */
export default function SignInAliasPage() {
  redirect("/login");
}
