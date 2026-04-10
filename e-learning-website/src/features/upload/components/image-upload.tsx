"use client";

import { ChangeEvent, useState } from "react";
import { toast } from "sonner";

const ALLOWED = ["image/png", "image/jpeg", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024;

export function ImageUpload() {
  const [preview, setPreview] = useState<string>("");

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!ALLOWED.includes(file.type)) return toast.error("Only png, jpg, webp are allowed.");
    if (file.size > MAX_SIZE) return toast.error("Max size is 5MB.");
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="card">
      <h3>Upload avatar/thumbnail</h3>
      <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onChange} />
      {preview ? <img alt="preview" src={preview} style={{ width: 220, marginTop: 12, borderRadius: 8 }} /> : <p>No image selected.</p>}
    </div>
  );
}
