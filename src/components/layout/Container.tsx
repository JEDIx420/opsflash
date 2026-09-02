import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide";
}

export const Container: React.FC<ContainerProps> = ({
  className,
  size = "default",
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        "mx-auto px-6 sm:px-8 lg:px-12 w-full",
        {
          "max-w-7xl": size === "default",
          "max-w-4xl": size === "narrow",
          "max-w-screen-2xl": size === "wide",
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
