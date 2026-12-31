import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ReactNode } from "react";

interface GenericTooltipProps {
  asChild: boolean;
  children: ReactNode;
  side: "bottom" | "top" | "right" | "left";
  content: string;
}

const GenericTooltip: React.FC<GenericTooltipProps> = (props) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild={props.asChild}>{props.children}</TooltipTrigger>
      <TooltipContent side={props.side}>
        <p>{props.content}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default GenericTooltip;
