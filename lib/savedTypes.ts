export interface NodeData {
    title: string;
    body: {
      value: string;
      isTrue: boolean;
    };
    body2: {
      value: string;
      isTrue: boolean;
    };
    field_image: {
      src: string;
      alt: string;
      width: string;
      height: string;
      isTrue: boolean;
    };
    field_tags: {
      tags: string[];
      isTrue: boolean;
    };
    display_mode?: string;
  }
