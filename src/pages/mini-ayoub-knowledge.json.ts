import { records } from "../data/assistant-search.mjs";
export function GET() {
  return Response.json(records);
}
