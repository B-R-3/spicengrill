import { NextRequest, NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!/^\d{10,25}$/.test(id)) {
    return new NextResponse("Bad id", { status: 400 });
  }

  try {
    const videoUrl = `https://www.tiktok.com/@spicengrill95/video/${id}`;
    const res = await fetch(
      `https://www.tiktok.com/oembed?url=${encodeURIComponent(videoUrl)}`,
      { next: { revalidate: 3600 } }
    );
    const json = await res.json();

    if (json.thumbnail_url) {
      return NextResponse.redirect(json.thumbnail_url, {
        status: 307,
        headers: { "Cache-Control": "public, max-age=3600" },
      });
    }
  } catch {
    /* on tombe sur le 404 ci-dessous */
  }

  return new NextResponse(null, { status: 404 });
}