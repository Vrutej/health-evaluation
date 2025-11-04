"use client";

export default function Assessment() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return (
    <iframe
      src={siteUrl}
      title="Embedded Website"
      className="w-full h-[135vh] border-none rounded-lg shadow-lg"
    ></iframe>
  );
}
