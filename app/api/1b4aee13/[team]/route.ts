import { NextResponse } from "next/server";
import { utils, write } from "xlsx";
import { db } from "@/lib/db";
import { applications, responses, users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getDeptName, TEAM_QUESTIONS } from "@/lib/constants";

const getWorkbook = async (team: string) => {
  const users = await loadData();

  let rows: Record<string, any>[] = [];

  if (team === "all") {
    rows = users.filter(u => u.prefs.length > 0).map((u) => {
      const row: any = {
        Name: u.name,
        Email: u.email,
        Phone: u.phone,
        Dept: getDeptName(u.email),
        "Pref 1 Submitted": u.responses[u.prefs[0]] ? "YES" : "NO",
        "Pref 1": u.prefs[0],
        "Pref 2 Submitted": u.responses[u.prefs[1]] ? "YES" : "NO",
        "Pref 2": u.prefs[1],
        createdAt: String(u.createdAt),
      };

      return row;
    });
  } else {
    // ---- Per-team sheet
    const qs = TEAM_QUESTIONS[team];

    rows = users
      .filter((u) => Boolean(u.responses[team]))
      .map((u) => {
        const row: any = {
          Name: u.name,
          Email: u.email,
          Phone: u.phone,
          Dept: getDeptName(u.email),
          "Pref 1": u.prefs[0],
          "Pref 2": u.prefs[1],
          createdAt: String(u.createdAt),
        };
        for (const q of qs) {
          const ans = u.responses[team]?.find((r: any) => r.qid === q.id);
          row[q.text] = String(ans?.a || "");
        }

        return row;
      });
  }

  // ---- XLSX generation
  const ws = utils.json_to_sheet(rows);
  const wb = utils.book_new();
  utils.book_append_sheet(wb, ws, "Responses");

  return write(wb, { type: "buffer", bookType: "xlsx" });
}

async function loadData() {
  const appRows = await db
    .select()
    .from(applications)
    .leftJoin(users, eq(users.id, applications.userId));

  const usersMap = new Map<string, any>();

  for (const row of appRows) {
    usersMap.set(row.applications.userId, {
      name: row.users!.name,
      email: row.users!.email,
      phone: row.applications.phoneNumber,
      prefs: row.applications.preferences,
      createdAt: row.users!.createdAt,
      responses: {},
    });
  }

  const respRows = await db.select().from(responses);

  for (const r of respRows) {
    const u = usersMap.get(r.userId);
    if (!u) continue;

    const qs = TEAM_QUESTIONS[r.teamId] ?? [];
    u.responses[r.teamId] = Object.entries(
      r.answers as Record<string, any>,
    ).map(([qid, a]) => ({
      qid,
      q: qs.find((q) => q.id === qid)?.text ?? qid,
      a,
    }));
  }

  return [...usersMap.values()];
}

export async function GET(
  _req: Request,
  { params: _params }: { params: Promise<{ team: string }> },
) {
  const params = await _params;

  const buffer = await getWorkbook(params.team);

  return new NextResponse(buffer, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename=${params.team}.xlsx`,
    },
  });
}
