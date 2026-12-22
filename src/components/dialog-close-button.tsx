"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DialogCloseButton() {
  return (
    <Dialog.Close render={<Button variant="outline" size="sm" />}>
      <X aria-hidden="true" /> Close
    </Dialog.Close>
  );
}
