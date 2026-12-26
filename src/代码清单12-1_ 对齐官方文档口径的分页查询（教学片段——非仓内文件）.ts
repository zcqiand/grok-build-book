import { asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { membersTable } from "./schema";

// 表结构以读者项目实际 schema 为准；连接串走环境变量，避免口令硬编码进源码
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool); // 签名以当期官方文档为准

const PAGE_SIZE = 10;

export async function listMembersPage(page: number) {
  // 页码从 1 起：偏移量须换算成跳过前 page-1 页的行数，任意页取窗才一致
  const offset = (page - 1) * PAGE_SIZE;
  try {
    return await db
      .select()
      .from(membersTable)
      .orderBy(asc(membersTable.createdAt))
      .limit(PAGE_SIZE)
      .offset(offset);
  } catch (error) {
    // 补定位信息后原样上抛：吞错会把「查询失败」伪装成「空页」，调用方无从重试
    console.error(`查询成员第 ${page} 页失败:`, error);
    throw error;
  }
}