import type { Route } from "./+types/RacketWeight";
import { bladeOptions } from "../blades.server";
import { toolByKey } from "../tools";
import { RacketWeight } from "../widgets/RacketWeight";
import { EmbedFrame, embedMeta } from "./frame";

const tool = toolByKey.weight;
export const loader = () => ({ blades: bladeOptions() });
export const meta = () => embedMeta(tool);

export default function Embed({ loaderData }: Route.ComponentProps) {
  return <EmbedFrame tool={tool}><RacketWeight blades={loaderData.blades} /></EmbedFrame>;
}
