import { getDb } from "@/lib/mongodb";

type ClickDoc = {
  _id: string; // 링크 id
  count: number;
  updatedAt: Date;
};

const COLLECTION = "clicks";

/** 링크 클릭 수를 1 올립니다. DB가 설정되지 않았으면 false. */
export async function incrementClick(linkId: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  await db
    .collection<ClickDoc>(COLLECTION)
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
  return true;
}

/** 링크별 클릭 수. DB가 설정되지 않았으면 null. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  const db = await getDb();
  if (!db) return null;
  const docs = await db.collection<ClickDoc>(COLLECTION).find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}
