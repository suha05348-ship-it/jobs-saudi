import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/utils/supabase/admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const secret = process.env.JOBS_SYNC_SECRET;

    if (!secret || request.headers.get("x-sync-secret") !== secret) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const apiKey = process.env.RAPIDAPI_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "RAPIDAPI_KEY is missing" },
        { status: 500 }
      );
    }

    const params = new URLSearchParams({
      query: "administrative jobs in Saudi Arabia",
      country: "sa",
      date_posted: "month",
      num_pages: "1",
    });

    const response = await fetch(
      `https://jsearch.p.rapidapi.com/search?${params}`,
      {
        headers: {
          "X-RapidAPI-Key": apiKey,
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "JSearch request failed" },
        { status: response.status }
      );
    }

    const result = await response.json();
    const jobs = Array.isArray(result.data) ? result.data : [];

    const rows = jobs
      .filter((job: any) => job.job_id && job.job_title)
      .map((job: any) => ({
        title: job.job_title,
        location: [
          job.job_city,
          job.job_state,
          job.job_country,
        ].filter(Boolean).join(", "),
        category: "إدارية",
        status: "active",
        source_name: "JSearch",
        external_id: job.job_id,
        source_url: job.job_google_link || job.job_apply_link || null,
        application_url: job.job_apply_link || null,
        published_at: job.job_posted_at_datetime_utc || null,
        last_synced_at: new Date().toISOString(),
      }));

    if (rows.length === 0) {
      return NextResponse.json({
        success: true,
        message: "No jobs found",
        count: 0,
      });
    }

    const { error } = await supabaseAdmin
      .from("jobs")
      .upsert(rows, {
        onConflict: "source_name,external_id",
      });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      count: rows.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}