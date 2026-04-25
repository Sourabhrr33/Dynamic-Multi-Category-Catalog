import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: ReactNode;
};

export function Container({ as: Tag = "div", className, children, ...rest }: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
