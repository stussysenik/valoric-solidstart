import { createAPIEvent } from "solid-start/server";
import { GET, POST } from "solid-start/server";
import { db } from "~/db";
import { documents, events, versions } from "~/db/schema";
import { eq } from "drizzle-orm";
import { canonicalize } from "~/kernel/evaluator";
import { fnv1a, type Op } from "~/kernel/ledger";
import type { IrDoc } from "~/kernel/ir";

export const onGet = GET(async ({ params }) => {
  const id = params.id;
  const row = db.select().from(documents).where(eq(documents.id, id)).get();
  if (!row) return new Response("not found", { status: 404 });
  return new Response(row.data, {
    headers: { "content-type": "application/json" },
  });
});

export const onPost = POST(async ({ params, request }) => {
  const id = params.id;
  const body = (await request.json()) as {
    doc: IrDoc;
    ops: Op[];
  };
  const now = Date.now();

  db.insert(documents)
    .values({
      id,
      name: body.doc.name,
      data: canonicalize(body.doc),
      created: now,
      updated: now,
    })
    .onConflictDoUpdate({
      target: documents.id,
      set: {
        name: body.doc.name,
        data: canonicalize(body.doc),
        updated: now,
      },
    })
    .run();

  for (const op of body.ops) {
    const hash = fnv1a(canonicalize(body.doc) + JSON.stringify(op));
    db.insert(events)
      .values({
        id: hash,
        docId: id,
        parent: null,
        op: JSON.stringify(op),
        ts: now,
        hash,
      })
      .onConflictDoNothing()
      .run();
  }

  db.insert(versions)
    .values({
      id: fnv1a(canonicalize(body.doc)),
      docId: id,
      parent: null,
      hash: fnv1a(canonicalize(body.doc)),
      ts: now,
    })
    .onConflictDoNothing()
    .run();

  return new Response(JSON.stringify({ ok: true }), {
    headers: { "content-type": "application/json" },
  });
});
