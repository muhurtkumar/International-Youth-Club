import { Search } from "lucide-react";

export default function SearchBar({ searchQuery, setSearchQuery }) {
    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Searching:", searchQuery);
    };

    return (
        <form
            onSubmit={handleSearch}
            className="flex w-full max-w-[1150px] items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100"
        >
            <Search
                size={25}
                strokeWidth={1.8}
                className="ml-4 shrink-0 text-neutral-400"
            />

            <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, trips or experiences"
                className="min-w-0 flex-1 bg-transparent text-base text-ink-800 outline-none placeholder:text-neutral-400 sm:text-xl"
            />

            <button
                type="submit"
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-neutral-900 px-3 py-2 text-base font-semibold text-white transition hover:bg-brand-700 sm:px-4 lg:px-9 cursor-pointer"
            >
                <Search size={18} />
                <span className="hidden lg:inline">Search</span>
            </button>
        </form>
    );
}