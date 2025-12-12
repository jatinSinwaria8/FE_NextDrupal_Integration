import { drupal } from '@/lib/drupal';
import { fillNodeData } from '@/lib/utils';

const REVALIDATE_TIME = 1; 

export async function GET (request: Request, { params }: { params: { uuid: string } }) {
  const { uuid } = await params;

// ----------------------------------------------------------------------------
console.log("=== AGGREGATOR CALLED ===");
// ----------------------------------------------------------------------------

  const node = await drupal.getResource('node--article', uuid,
    { 
      params : {
        include: 'field_image,uid,field_tags',
      },
      next: { revalidate: REVALIDATE_TIME }
    },
  );
  const displayMode = node.field_display_modes || 'default';

  // --------------------------------------------------------------------------
  //  Fetch display mode (cached)
  // --------------------------------------------------------------------------
  const displayUrl = `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}/entity/entity_view_display/node.article.${displayMode}`;
  console.log("→ Fetching DISPLAY MODE config:", displayUrl);
  //-------------------------------------------------------------------------

  const displayModeSettings = await displayModeFetch(displayMode);
  const nodeData = fillNodeData(node, displayModeSettings);

  // ------------------------------------------------------------------------
  console.log("=== AGGREGATOR END ===\n");
  // ------------------------------------------------------------------------

  return new Response(JSON.stringify(nodeData), {
    headers: { 'Content-Type': 'application/json' },
  });
}

 export async function displayModeFetch(displayMode: string)
  {
    const url = `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}/entity/entity_view_display/node.article.${displayMode}`;
    const data = await fetch(url,{next: { revalidate: REVALIDATE_TIME * 1 }}).then((response) => response.json());
    return data.content;
  }
