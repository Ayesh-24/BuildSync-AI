import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI || "";
let clientPromise: Promise<MongoClient> | null = null;

export function mongoConfigured() {
  return Boolean(uri);
}

export async function getDb(): Promise<Db> {
  if (!uri) throw new Error("MONGODB_URI not set");
  if (!clientPromise) {
    const client = new MongoClient(uri);
    clientPromise = client.connect();
  }
  const client = await clientPromise;
  return client.db("buildsync");
}
