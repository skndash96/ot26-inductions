import { db } from "@/lib/db";
import { applications } from "@/lib/db/schema";
import { config } from "dotenv"

config()

async function main() {
  const res = await db.select().from(applications)
  const o = {} as Record<string, number>
  for (const row of res) {
    for (const pref of row.preferences) {
      if (!o.hasOwnProperty(pref)) {
        o[pref] = 0;
      }
      o[pref]++;
    }
  }

  console.log(o);
}

main().catch(console.error);
