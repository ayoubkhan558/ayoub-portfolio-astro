import { cards } from "../data/assistant-cards.mjs";
export function GET() {
  return Response.json(cards);
}
