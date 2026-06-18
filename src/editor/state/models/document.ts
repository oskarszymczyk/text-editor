export interface BaseNode {
  type: string;
}

export interface TextNode extends BaseNode {
  type: 'text';
  text: string;
  fontFamily: string;
  fontColor: string;
  fontSize: number;
}

export interface DocumentNode extends BaseNode {
  type: 'root';
  children: TextNode[];
}

export type Node = DocumentNode | TextNode;
