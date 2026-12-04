import { NextResponse } from "next/server";
import { getClickCounts } from "@/lib/clicks";
import { profile } from "@/data/profile";

// GET /api/clicks — 링크별 클릭 수 조회
export async function GET() {
  try {
    const counts = await getClickCounts();
    if (!counts) {
      return NextResponse.json({ error: "DB가 설정되지 않음" }, { status: 503 });
    }
    const links = profile.links.map((link) => ({
      id: link.id,
      title: link.title,
      clicks: counts[link.id] ?? 0,
    }));
    return NextResponse.json({ links });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}
