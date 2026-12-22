"use client";

import { Dialog } from "@base-ui/react/dialog";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition, type ReactNode } from "react";
import { AppDialogPopup } from "./app-dialog";
import { DialogCloseButton } from "./dialog-close-button";
import { LoadingIndicator } from "./loading-indicator";
import { districtDialogHref } from "@/lib/district-dialog-query";

export function useDistrictDialog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  function href(id: string) {
    return districtDialogHref(pathname, searchParams.toString(), id);
  }

  function open(id: string) {
    startTransition(() => router.push(href(id), { scroll: false }));
  }

  return { href, open, pending };
}

export function DistrictDialog({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function close() {
    startTransition(() =>
      router.replace(districtDialogHref(pathname, searchParams.toString()), {
        scroll: false,
      }),
    );
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && close()}>
      <AppDialogPopup className="district-factsheet-dialog flex h-dvh max-h-none max-w-full flex-col gap-0 overflow-hidden rounded-none p-0 sm:h-[calc(100dvh-2rem)] sm:max-w-[min(70rem,calc(100%-2rem))] sm:rounded-xl">
        <header className="district-factsheet-dialog-header">
          <Dialog.Title>District factsheet</Dialog.Title>
          <DialogCloseButton />
        </header>
        <div className="district-factsheet-dialog-content">{children}</div>
        {pending && <LoadingIndicator label="Closing factsheet..." />}
      </AppDialogPopup>
    </Dialog.Root>
  );
}
