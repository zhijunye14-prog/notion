/**
 * Shared Type Definitions for the Notion 2013 Pitch Deck Landing Page
 */

export interface MarketItem {
  id: string;
  name: string;
  size: string;
  description: string;
  tag?: string;
  tagColor?: string;
}

export interface SolutionLayer {
  index: number;
  name: string;
  description: string;
  details: string;
  interactiveLabel?: string;
}

export interface DemoBlock {
  id: string;
  type: "text" | "header" | "todo" | "database";
  content: string;
  completed?: boolean;
}
