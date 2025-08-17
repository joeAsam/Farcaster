import type { NextConfig } from "next";
import { NextResponse } from "next/server";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

// middleware.js (in your Next.js project root)
export function middleware(req) {
  const res = NextResponse.next();
  res.headers.set("ngrok-skip-browser-warning", "true");
  res.headers.set('Cache-Control', 'no-cache');
    res.headers.set('X-Embed-Present', 'true');
  return res;
}
