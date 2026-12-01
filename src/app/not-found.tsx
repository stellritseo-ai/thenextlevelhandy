import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found - The Next Level Handyman LLC",
};

export default function NotFound() {
  return (
    <div className="site-main" style={{ maxWidth: 1140, margin: "60px auto", padding: "0 20px" }}>
      <header className="page-header">
        <h1 className="entry-title" style={{ display: "block", fontFamily: "Inter, sans-serif" }}>
          The page can&rsquo;t be found.
        </h1>
      </header>
      <div className="page-content">
        <p>It looks like nothing was found at this location.</p>
      </div>
    </div>
  );
}
