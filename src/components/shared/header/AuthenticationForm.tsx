import AuthenticationLayout from "@/components/auth/AuthenticationLayout";
import { Button } from "@/components/ui/button";
import { SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { CheckCircle, X } from "lucide-react";
import Link from "next/link";

interface AuthenticationPanelProps {
  onClose?: () => void;
}

const AuthenticationForm = ({ onClose }: AuthenticationPanelProps) => {
  return (
    <div className="overflow-y-auto hide-scrollbar">
      <div className="px-4 py-2">
        <div className="flex items-center justify-between">
          <SheetTitle className="text-lg font-semibold">My Account</SheetTitle>
          <Button
            variant="ghost"
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <SheetDescription className="text-sm text-muted-foreground">
          Login, register or manage your account.
        </SheetDescription>
      </div>

      <AuthenticationLayout />

      <div className="mt-6 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          🎉 Code: <span className="font-bold text-primary">NEW10</span> — Get
          10% off your first order
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-green-500" />
            <span>Track orders</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-green-500" />
            <span>Exclusive deals</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-green-500" />
            <span>Early access</span>
          </div>
        </div>
        <Link
          href="/signup"
          className="inline-block mt-3 text-sm text-primary hover:text-primary-dark font-medium"
        >
          Create account →
        </Link>
      </div>
    </div>
  );
};

export default AuthenticationForm;
