"use client";

import { Dialog } from "@base-ui/react/dialog";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition, type ReactNode } from "react";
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
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop" />
        <Dialog.Popup className="district-factsheet-dialog">
          <header className="district-factsheet-dialog-header">
            <Dialog.Title>District factsheet</Dialog.Title>
            <Dialog.Close className="control dialog-close">Close</Dialog.Close>
          </header>
          <div className="district-factsheet-dialog-content">{children}</div>
          {pending && <LoadingIndicator label="Closing factsheet..." />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
