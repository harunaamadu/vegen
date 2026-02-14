import { Input } from "@/components/ui/input";
import {
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Search } from "lucide-react";

const SearchPanel = () => {
  return (
    <>
      <SheetTitle className="text-lg font-semibold">Search</SheetTitle>

      <SheetDescription className="text-sm text-muted-foreground">
        Find products, categories or brands.
      </SheetDescription>

      {/* Search Input */}
      <div className="mt-4 mx-2 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />

        <Input
          type="text"
          placeholder="Search for fruits, vegetables..."
          className=" w-full h-12 pl-9 pr-10 text-sm transition-all"
        />

        <button
          className="
        absolute right-3 top-1/2 -translate-y-1/2
        text-xs text-muted-foreground hover:text-primary
      "
        >
          Clear
        </button>
      </div>

      {/* Trending Searches */}
      <div className="mt-6 space-y-3">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Trending
        </h4>

        <div className="flex flex-wrap gap-2">
          {["Organic Apples", "Fresh Carrots", "Avocado", "Vegan Snacks"].map(
            (item) => (
              <button
                key={item}
                className="
              px-3 py-1.5 text-xs
              rounded-full
              bg-muted hover:bg-primary/10
              transition-colors
            "
              >
                {item}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Recent Searches */}
      <div className="mt-6 space-y-3">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Recent Searches
        </h4>

        <div className="space-y-2">
          {["Bananas", "Tomatoes", "Spinach"].map((item) => (
            <div
              key={item}
              className="
            flex items-center justify-between
            p-2 rounded-lg
            hover:bg-muted cursor-pointer
            transition-colors
          "
            >
              <span className="text-sm">{item}</span>
              <Search className="w-4 h-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>

      {/* Instant Results Placeholder */}
      <div className="mt-6 space-y-3">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Suggestions
        </h4>

        <div className="space-y-2">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="
            flex items-center gap-3
            p-2 rounded-xl
            hover:bg-muted
            transition-colors cursor-pointer
          "
            >
              <div className="w-10 h-10 bg-muted rounded-md" />
              <div className="flex flex-col">
                <span className="text-sm font-medium">
                  Organic Product {item}
                </span>
                <span className="text-xs text-muted-foreground">Category</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SearchPanel;
