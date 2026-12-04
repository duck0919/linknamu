import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 중 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 없으면 null을 돌려줍니다 (DB 없이도 페이지는 동작). */
export async function getDb(): Promise<Db | null> {
  if (!uri) return null;
  globalForMongo._mongoClientPromise ??= new MongoClient(uri).connect();
  try {
    const client = await globalForMongo._mongoClientPromise;
    return client.db(dbName);
  } catch (error) {
    // 연결에 실패하면 다음 요청에서 다시 시도하도록 캐시를 비웁니다.
    globalForMongo._mongoClientPromise = undefined;
    throw error;
  }
}
