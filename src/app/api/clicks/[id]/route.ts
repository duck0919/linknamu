import { NextResponse, type NextRequest } from "next/server";
import { incrementClick } from "@/lib/clicks";
import { profile } from "@/data/profile";

const linkIds = new Set(profile.links.map((link) => link.id));

// POST /api/clicks/:id — 링크 클릭 1회 기록
export async function POST(_req: NextRequest, ctx: RouteContext<"/api/clicks/[id]">) {
  const { id } = await ctx.params;

  // profile.ts에 있는 링크만 집계합니다 (임의의 id로 DB가 채워지는 것 방지).
  if (!linkIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 404 });
  }

  try {
    const saved = await incrementClick(id);
    if (!saved) {
      return NextResponse.json({ error: "DB가 설정되지 않음" }, { status: 503 });
    }
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "저장 실패" }, { status: 500 });
  }
}
