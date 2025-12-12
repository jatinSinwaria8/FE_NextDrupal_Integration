"use client";
import Link from "next/link";

interface PageLinksProps {
  termId:number;
  termName:string;
  className?:string;
}

export function PageLinks({ termId, termName, className }: PageLinksProps) {
  return (
    <li>
      <Link href={`/all-pages?field_page_tags_target_id=${termId}`} className={className}>
        {termName}
      </Link>
    </li>
  );
}