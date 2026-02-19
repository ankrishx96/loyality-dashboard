import type { IconName } from "lucide-react/dynamic";
import { DynamicIcon } from "lucide-react/dynamic";

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  [key: string]: any;
}

const Icon = ({ name, size = 16, color, ...props }: IconProps) => {
  return <DynamicIcon name={name} size={size} color={color} {...props} />;
};

export default Icon;
