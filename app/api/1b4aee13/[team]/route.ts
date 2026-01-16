import { NextResponse } from "next/server";
import { utils, write } from "xlsx";
import { db } from "@/lib/db";
import { applications, responses, users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { TEAM_QUESTIONS, TEAMS } from "@/lib/constants";

export const runtime = "nodejs";
export const revalidate = 600;

// Pre-generate all teams + global
export async function generateStaticParams() {
  return [
    { team: "all" },
    ...TEAMS.map(t => ({ team: t.id })),
  ];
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
      responses: {},
    });
  }

  const respRows = await db.select().from(responses);

  for (const r of respRows) {
    const u = usersMap.get(r.userId);
    if (!u) continue;

    const qs = TEAM_QUESTIONS[r.teamId] ?? [];
    u.responses[r.teamId] = Object.entries(r.answers as Record<string, any>)
      .map(([qid, a]) => ({
        qid,
        q: qs.find(q => q.id === qid)?.text ?? qid,
        a,
      }));
  }

  return [...usersMap.values()];
}

export async function GET(
  _req: Request,
  { params: _params }: { params: Promise<{ team: string }> }
) {
  const params = await _params;
  const users = await loadData();

  let rows: Record<string, any>[] = [];

  if (params.team === "all") {
    const questionCols = TEAMS.map(t =>
      TEAM_QUESTIONS[t.id].map(q => ({
        teamId: t.id,
        qid: q.id,
        label: q.text,
      }))
    ).flat();

    rows = users.map(u => {
      const row: any = {
        Name: u.name,
        Email: u.email,
        Phone: u.phone,
        "Pref 1": u.prefs[0],
        "Pref 2": u.prefs[1],
      };

      for (const col of questionCols) {
        const ans = u.responses[col.teamId]?.find(
          (r: any) => r.qid === col.qid
        );
        row[col.label] = ans?.a ?? "";
      }

      return row;
    });
  } else {
    // ---- Per-team sheet
    const qs = TEAM_QUESTIONS[params.team];

    rows = users
      .filter(u => u.prefs.includes(params.team))
      .map(u => {
        const row: any = {
          Name: u.name,
          Email: u.email,
          Phone: u.phone,
        };

        for (const q of qs) {
          const ans = u.responses[params.team]?.find(
            (r: any) => r.qid === q.id
          );
          row[q.text] = ans?.a ?? "";
        }

        return row;
      });
  }

  // ---- XLSX generation
  const ws = utils.json_to_sheet(rows);
  const wb = utils.book_new();
  utils.book_append_sheet(wb, ws, "Responses");

  const buffer = write(wb, { type: "buffer", bookType: "xlsx" });

  return new NextResponse(buffer, {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename=${params.team}.xlsx`,
    },
  });
}
