import { useEffect, useState } from "react";
import { WifiOff, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false
  );
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleOffline = () => {
      setIsOffline(true);
      setDismissed(false);
    };
    const handleOnline = () => {
      setIsOffline(false);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  if (!isOffline || dismissed) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <Alert variant="destructive" className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <WifiOff className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <div>
            <AlertTitle>You are currently offline</AlertTitle>
            <AlertDescription>
              Cached portfolio content remains viewable, but external links and unbuffered video streams may be unavailable.
            </AlertDescription>
          </div>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss offline notice"
          className="shrink-0"
        >
          <X aria-hidden="true" />
        </Button>
      </Alert>
    </div>
  );
}
