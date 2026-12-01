import { mirrorResponse } from "@/lib/mirror";

export function GET(
  _request: Request,
  context: { params: Promise<{ locale: string }> }
) {
  return mirrorResponse(context.params, "services");
}
