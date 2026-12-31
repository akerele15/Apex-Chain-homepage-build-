import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const apiKey = process.env.DIDIT_API_KEY;
  const workflowId = process.env.DIDIT_WORKFLOW_ID;
  if (!apiKey || !workflowId) {
    return NextResponse.json({ error: "Verification not configured" }, { status: 500 });
  }

  const res = await fetch("https://verification.didit.me/v3/session/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({
      workflow_id: workflowId,
      vendor_data: user.id,
    }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.url) {
    console.error("Didit session error", res.status, data);
    return NextResponse.json({ error: "Could not start verification" }, { status: 502 });
  }

  return NextResponse.json({ url: data.url });
}
