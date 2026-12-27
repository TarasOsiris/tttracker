import { toolByKey } from "../tools";
import { RatingCalculator } from "../widgets/RatingCalculator";
import { EmbedFrame, embedMeta } from "./frame";

const tool = toolByKey.rating;
export const meta = () => embedMeta(tool);

export default function Embed() {
  return <EmbedFrame tool={tool}><RatingCalculator /></EmbedFrame>;
}
