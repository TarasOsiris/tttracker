import { toolByKey } from "../tools";
import { SpinSimulator } from "../widgets/SpinSimulator";
import { EmbedFrame, embedMeta } from "./frame";

const tool = toolByKey.spin;
export const meta = () => embedMeta(tool);

export default function Embed() {
  return <EmbedFrame tool={tool}><SpinSimulator /></EmbedFrame>;
}
