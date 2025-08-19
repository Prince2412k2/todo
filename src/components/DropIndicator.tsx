import type { DropIndicatorType } from "@/types"
import type { JSX } from "react/jsx-dev-runtime"
import ColorMapper from "@/constants/colors"

const DropIndicator = ({ beforeId, column }: DropIndicatorType): JSX.Element => {
  return (
    <div data-before={beforeId || "-1"}
      data-column={column}
      className={`my-0.5 h-0.5 w-full ${ColorMapper[column].bg} opacity-0`} />

  )
}
export default DropIndicator;
