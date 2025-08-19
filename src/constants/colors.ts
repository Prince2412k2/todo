
import type { ColumnEnum, ColorProp } from "@/types"

const ColorMapper: Record<ColumnEnum, ColorProp> = {
  "backlog": {
    bg: "bg-violet-400",
    border: "border-violet-400",
    placeHolder: "placeholder-violet-300",
    grad: "bg-violet-400/20",
  },
  "todo": {
    bg: "bg-yellow-400",
    border: "border-yellow-400",
    placeHolder: "placeholder-yellow-300",
    grad: "bg-yellow-400/20",

  },
  "doing": {
    bg: "bg-blue-400",
    border: "border-blue-400",
    placeHolder: "placeholder-blue-300",
    grad: "bg-blue-400/20",

  },
  "done": {
    bg: "bg-emerald-400",
    border: "border-emerald-400",
    placeHolder: "placeholder-emerald-300",
    grad: "bg-emerald-400/20",


  }
}
export default ColorMapper;
