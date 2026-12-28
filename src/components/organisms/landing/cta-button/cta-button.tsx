import { Loader } from "@/components/atoms/loader";
import { cn } from "@/lib/utils";

type Props = {
  theme: "grass" | "lilac" | "blue" | "emerald";
  className?: string;
  onClick?: () => void;
  cta?: "upload" | "signup";
  /** Replaces the label with a spinner and takes clicks away while the upload it started runs. */
  loading?: boolean;
};

export const CtaButton = ({
  theme,
  className,
  onClick,
  cta = "upload",
  loading = false,
}: Props) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      aria-busy={loading}
      className={cn(
        "w-full max-w-80 cursor-pointer rounded-2lg py-5.5 text-lg leading-6 font-semibold tracking-[-0.27px] text-white-1000 transition-opacity hover:opacity-92 active:opacity-75",
        {
          "bg-roles-blue-oxford-blue-faded": theme === "blue",
          "bg-roles-lilac-indigo-faded": theme === "lilac",
          "bg-roles-emerald-british-green": theme === "emerald",
          "bg-grass-green-100 text-dark-700 transition-colors hover:bg-grass-green-200 hover:opacity-100 active:bg-grass-green-300 active:opacity-100":
            theme === "grass",
          "pointer-events-none": loading,
        },
        className,
      )}
    >
      {loading ? (
        <Loader
          color={theme === "grass" ? "dark" : "white"}
          className="mx-auto size-6"
        />
      ) : cta === "upload" ? (
        "Upload document"
      ) : (
        "Start for free"
      )}
    </button>
  );
};
