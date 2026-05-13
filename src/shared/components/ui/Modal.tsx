import * as DialogPrimitive from "@radix-ui/react-dialog";

import React, { forwardRef, useEffect } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { cn } from "@/lib/utils";
import { ScrollArea } from "./scroll-area";

type DialogContentPropsWithOverlay = React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Content
> & {
  overlayProps?: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>;
};

interface Props extends React.PropsWithChildren {
  titleContent?: string | React.ReactNode;
  descriptionContent?: string | React.ReactNode;
  footerContent?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  contentProps?: DialogContentPropsWithOverlay;
  contentClassName?: string;
  triggerContent?: React.ReactNode;
  footerClassName?: string;
}

const Modal = forwardRef<HTMLDivElement, Props>(
  (
    {
      children,
      titleContent,
      descriptionContent,
      footerContent,
      open,
      onOpenChange,
      contentProps = {},
      contentClassName = "",
      triggerContent,
      footerClassName = "",
    },
    ref
  ) => {
    useEffect(() => {
      if (!open)
        setTimeout(() => {
          document.body.style.pointerEvents = "auto";
        }, 700);
    }, [open]);

    useEffect(() => {
      return () => {
        setTimeout(() => {
          document.body.style.pointerEvents = "auto";
        }, 400);
      };
    }, []);

    const footer = (
      <DialogFooter className={cn(footerClassName)}>
        {footerContent}
      </DialogFooter>
    );

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        {triggerContent ? (
          <DialogTrigger asChild>{triggerContent}</DialogTrigger>
        ) : null}
        <DialogContent
          className={cn(
            "block max-h-full overflow-hidden p-0",
            contentClassName
          )}
          overlayProps={{
            className: "inset-[-2px]",
            ...(contentProps.overlayProps || {}),
          }}
          {...contentProps}
        >
          <div ref={ref} className={cn("flex h-fit max-h-[88vh] flex-col")}>
            <div className="p-6 pb-0">
              {titleContent && (
                <DialogHeader className={cn(descriptionContent ? "" : "mb-3")}>
                  <DialogTitle>{titleContent}</DialogTitle>
                  <DialogClose />
                </DialogHeader>
              )}
              {descriptionContent && (
                <DialogDescription className={"my-4"}>
                  {descriptionContent}
                </DialogDescription>
              )}
            </div>

            <div className="flex min-h-0 flex-1 overflow-hidden">
              <ScrollArea
                className="flex h-[inherit] w-full"
                viewportClassName={cn("p-6", titleContent && "pt-0")}
              >
                {children}
              </ScrollArea>
            </div>

            {footerContent && <div className="p-6 pt-0">{footer}</div>}
          </div>
        </DialogContent>
      </Dialog>
    );
  }
);

Modal.displayName = "Modal";

export default Modal;
