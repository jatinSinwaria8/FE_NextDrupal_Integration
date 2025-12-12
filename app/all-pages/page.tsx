import { getView } from "next-drupal";
import { Link } from "@/components/navigation/Link";
import SinglePage from "@/components/drupal/SinglePage";
import { PageLinks } from "@/components/drupal/PageLinks";


export default async function AllPages({searchParams}: {searchParams: { [key: string]: string | string[] | undefined }}) {

  const searchParam: { [key: string]: string | string[] | undefined } = await searchParams; 

  const field_page_tags_target_id = typeof searchParam.field_page_tags_target_id === "string" ? searchParam.field_page_tags_target_id : undefined;

  const page = typeof searchParam.page === "string" ? parseInt(searchParam.page) : 0;

 const view = await getView("all_pages--page_1", {
  params: {
    "field_page_tags_target_id": field_page_tags_target_id,
    "sort_order": "ASC",
    "page": page,
    include: "field_page_tags",
  },
  deserialize: true,
  });

  const exposed_filters = view?.meta?.exposed_filters;
  console.log("Exposed Filters:", exposed_filters);
  console.log("View Meta:", view);

  const termMap = new Map<number, string>();
  exposed_filters.field_page_tags_target_id.options.forEach((option: any) => {
    termMap.set(Number(option.value), option.label);
  });
  console.log("Term Map:", termMap);

  let pagebuttons = new Map<string, string>();
  type LinkObj = { href: string } | undefined;
  const pageLinks = view?.links as Record<string, LinkObj> | undefined;
  if (pageLinks) {
    for (const linkKey of Object.keys(pageLinks)) {
      const link = pageLinks[linkKey];
      const url = new URL(link?.href || "", process.env.NEXT_PUBLIC_DRUPAL_BASE_URL);
      const linkParams = url.searchParams;
      let newLink = `/all-pages?`;
      linkParams.forEach((value, key) => {
          newLink += `${key}=${value}&`;
      });
      newLink = newLink.slice(0, -1);
      pagebuttons.set(linkKey, newLink);
    }
  }


  return (
    <div className="container mx-auto px-4 py-8 flex flex-col space-y-8">
      <h1 className="mb-10 text-6xl font-black">All Pages View</h1>
      <ul className="flex space-x-4 mb-8 ">
        <li>
          <Link href="/all-pages" className= {`px-4 py-2
            border-2 border-sky-600 transition rounded  ${ !field_page_tags_target_id ? 'bg-sky-600 text-white' : 'hover:bg-sky-600 hover:text-white' }`}>
            View All Pages
          </Link>
        </li>
          {Array.from(termMap.entries()).sort().map(([termId, termName]) => (
            <PageLinks 
            key={termId}
            termId={termId}
            termName={termName}
            className={`px-4 py-2
            border-2 border-sky-600 transition rounded  ${ field_page_tags_target_id === String(termId) ? 'bg-sky-600 text-white' : 'hover:bg-sky-600 hover:text-white' }`}
            />
          ))}
      </ul>
      <div className="flex flex-col space-y-8">
      {view?.results?.length ? (
        view.results.map((row: any, index: number) => (
          <SinglePage key={index} row={row} index={index} termMap={termMap} />
        ))
      ) : (
        <p className="py-4 text-lg">No pages found</p>
      )}
      </div>

      <div className="flex justify-center space-x-4 mt-8">
        {pagebuttons.has("prev") && (
          <Link href={pagebuttons.get("prev")!} className="px-4 py-2 border rounded bg-gray-200 hover:bg-gray-300">
            Previous
          </Link>
        )}
        {pagebuttons.has("next") && (
          <Link href={pagebuttons.get("next")!} className="px-4 py-2 border rounded bg-gray-200 hover:bg-gray-300">
            Next
          </Link>
        )}
      </div>

    </div>
  );

}