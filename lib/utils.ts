import { NodeData } from "./savedTypes";

export function formatDate(input: string): string {
  const date = new Date(input)
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

export function absoluteUrl(input: string) {
  return `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}${input}`
}

export function fillNodeData(node: any,displayModeSettings: any)
  {
    let nodeData: NodeData = {
      title: '',
      body: {
        value: '',
        isTrue: false,
      },
      body2: {
        value: '',
        isTrue: false,
      },
      field_image: {
        src: '',
        alt: '',
        width: '',
        height: '',
        isTrue: false,
      },
      field_tags: {
        tags: [],
        isTrue: false,
      },
      display_mode: 'default',
    };  

    nodeData.title = node.title || '';
    nodeData.body.value = node.body.processed || '';
    nodeData.body2.value = node.field_body_2.processed || '';
    displayModeSettings.body ? nodeData.body.isTrue = true : nodeData.body.isTrue = false;
    displayModeSettings.field_body_2 ? nodeData.body2.isTrue = true : nodeData.body2.isTrue = false;
    
    if(displayModeSettings.field_image && node.field_image)
    {
      nodeData.field_image.src = node.field_image.image_style_uri[displayModeSettings.field_image.settings.image_style] || '';
      nodeData.field_image.alt = node.field_image.resourceIdObjMeta.alt || '';
      nodeData.field_image.width = node.field_image.resourceIdObjMeta.width || '';
      nodeData.field_image.height = node.field_image.resourceIdObjMeta.height || '';
      nodeData.field_image.isTrue = true;
    }
    else
    {
      nodeData.field_image.isTrue = false;
    }

    if(displayModeSettings.field_tags && node.field_tags)
    {
      nodeData.field_tags.tags = node.field_tags.map((tag: any) => tag.name);
      nodeData.field_tags.isTrue = true;
    }
    else
    {
      nodeData.field_tags.isTrue = false;
    }
    nodeData.display_mode = node.field_display_modes || 'default';
    return nodeData;
  }