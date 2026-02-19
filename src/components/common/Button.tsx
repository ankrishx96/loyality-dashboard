import Icon from "@/components/common/Icon";
import { Button as ShadCnButton, buttonVariants } from "@/components/ui/button";
import { type VariantProps } from "class-variance-authority";
import type { IconName } from "lucide-react/dynamic";

interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  asChild?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  icon,
  loading = false,
  disabled,
  children,
  variant,
  size,
  asChild = false,
  ...props
}) => {
  return (
    <ShadCnButton
      disabled={loading || disabled}
      variant={variant}
      size={size}
      asChild={asChild}
      {...props}
    >
      {loading && <Icon name={"loader-circle"} className="animate-spin" />}
      {!loading && icon && <Icon name={icon} />}
      {children}
    </ShadCnButton>
  );
};

export default Button;
