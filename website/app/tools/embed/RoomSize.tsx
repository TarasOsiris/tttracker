import { toolByKey } from "../tools";
import { RoomSize } from "../widgets/RoomSize";
import { EmbedFrame, embedMeta } from "./frame";

const tool = toolByKey.room;
export const meta = () => embedMeta(tool);

export default function Embed() {
  return <EmbedFrame tool={tool}><RoomSize /></EmbedFrame>;
}
