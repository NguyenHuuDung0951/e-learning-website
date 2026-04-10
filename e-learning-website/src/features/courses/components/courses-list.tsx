"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { courses } from "@/lib/mock-data";

const PAGE_SIZE = 2;

export function CoursesList() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("All");
  const [priceType, setPriceType] = useState("All");
  const [level, setLevel] = useState("All");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["courses"],
    queryFn: async () => courses
  });

  const filtered = useMemo(() => {
    const term = keyword.trim().toLowerCase();
    return (data ?? []).filter((course) => {
      if (term && !course.title.toLowerCase().includes(term)) return false;
      if (category !== "All" && course.category !== category) return false;
      if (priceType === "Free" && course.price > 0) return false;
      if (priceType === "Paid" && course.price === 0) return false;
      if (level !== "All" && course.level !== level) return false;
      return true;
    });
  }, [data, keyword, category, priceType, level]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (isLoading) return <p>Loading courses...</p>;

  return (
    <div className="grid">
      <div className="card grid" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr", alignItems: "end" }}>
        <label>Search<input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="React, AI..." /></label>
        <label>Category<select value={category} onChange={(e) => setCategory(e.target.value)}><option>All</option><option>Web</option><option>Mobile</option><option>AI</option></select></label>
        <label>Price<select value={priceType} onChange={(e) => setPriceType(e.target.value)}><option>All</option><option>Free</option><option>Paid</option></select></label>
        <label>Level<select value={level} onChange={(e) => setLevel(e.target.value)}><option>All</option><option>Beginner</option><option>Advanced</option></select></label>
      </div>

      {rows.length === 0 ? <div className="card">No courses found.</div> : rows.map((course) => (
        <article className="card" key={course.id}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p>{course.category} - {course.level} - {course.price === 0 ? "Free" : `$${course.price}`}</p>
          <Link className="btn" href={`/courses/${course.slug}`}>View detail</Link>
        </article>
      ))}

      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
        <span>{page}/{totalPages}</span>
        <button className="btn" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}
