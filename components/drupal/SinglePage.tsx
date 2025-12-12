"use client";
import Link from "next/link";

interface SinglePageProps {
  row: any;
  index: number;
  termMap: Map<string, string>;
}

export default function SinglePage({ row, index, termMap }: SinglePageProps) {
  return (
    <>
      <Link href={`${row.path.alias}`} key={index} className="flex flex-col space-y-2 p-4 border rounded-lg hover:bg-gray-50 hover:shadow-lg transition">
            <h2 className="text-2xl font-bold">{row.title}</h2>
            <div suppressHydrationWarning={true}>
            <div className="text-gray-600" dangerouslySetInnerHTML={{ __html: row?.body.value.slice(0, 150) }}></div>
            </div>
            <p className="text-gray-600 inline-flex">{termMap.get(row.field_page_tags.drupal_internal__tid)}</p>
          </Link>
    </>
  );
}