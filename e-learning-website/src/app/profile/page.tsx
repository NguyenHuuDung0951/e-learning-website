"use client";

import { useState } from "react";
import { updateProfile } from "@/lib/actions";
import { ImageUpload } from "@/features/upload/components/image-upload";
import { toast } from "sonner";

export default function ProfilePage() {
  const [fullName, setFullName] = useState("Student User");
  const [avatarUrl, setAvatarUrl] = useState("https://picsum.photos/seed/avatar/400/400");

  async function onSubmit(formData: FormData): Promise<void> {
    const result = await updateProfile({
      fullName: String(formData.get("fullName") || ""),
      avatarUrl: String(formData.get("avatarUrl") || "")
    });
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(result.message);
  }

  return (
    <main className="container grid">
      <h1>Profile</h1>
      <form className="card grid" action={onSubmit}>
        <label>Full name<input name="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} /></label>
        <label>Avatar URL<input name="avatarUrl" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} /></label>
        <button className="btn" type="submit">Update profile</button>
      </form>
      <ImageUpload />
    </main>
  );
}
