import ArticleFull from '@/components/display-modes/ArticleFull';
import ArticleTeaser from '@/components/display-modes/ArticleTeaser';


export default async function DisplayExamplePage() {

  const uuid = 'ecc456bc-ace4-4049-8920-d890ebd0a606'; 

  console.log("→ Fetching aggregated data for UUID:", uuid);

  const res = await fetch(`${process.env.NEXT_DOMAIN}api/aggregate/display-example/${uuid}`, { next: { revalidate: 1 } });

  console.log("Page received response:", res.status, "at", new Date().toISOString());
  const nodeData =  await res.json();

   console.log("=== PAGE RENDER END ===\n");
  if(!nodeData){
    return <div>No data found.</div>;
  }
  const displayMode = nodeData.display_mode || 'default';

  return (
  <>
    {
      displayMode === 'full' ? (<ArticleFull nodeData={nodeData} />) : null 
    }
    {
      displayMode === 'teaser' ? (<ArticleTeaser nodeData={nodeData} />) : null 
    }
    </>
  );}


