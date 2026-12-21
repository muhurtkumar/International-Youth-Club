import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { filterOptions } from "../../data/filterOptions";

export default function FilterSidebar({
  selectedFilters,
  setSelectedFilters,
  isOpen,
  onClose,
  resultCount,
}) {
    const [expandedSections, setExpandedSections] = useState(
        Object.fromEntries(filterOptions.map((filter) => [filter.id, true]))
    );

    const [showAll, setShowAll] = useState({});

    const toggleSection = (id) => {
        setExpandedSections((prev) => ({
        ...prev,
        [id]: !prev[id],
        }));
    };

    const clearAll = () => {
        setSelectedFilters({});
    };

    const toggleCheckbox = (key, value) => {
        setSelectedFilters((prev) => {
        const current = prev[key] || [];
        const updated = current.includes(value)
            ? current.filter((item) => item !== value)
            : [...current, value];

        return { ...prev, [key]: updated };
        });
    };

    const toggleChip = (key, value) => {
        setSelectedFilters((prev) => ({
        ...prev,
        [key]: prev[key] === value ? "" : value,
        }));
    };

    const handleRadio = (key, value) => {
        setSelectedFilters((prev) => ({
        ...prev,
        [key]: value,
        }));
    };

    const renderOptions = (filter) => {
        const options = filter.visibleCount && !showAll[filter.id]
        ? filter.options.slice(0, filter.visibleCount)
        : filter.options;

        if (filter.type === "radio") {
            return (
                <div className="mt-6 space-y-4">
                    {filter.options.map((option) => (
                        <label
                            key={option.value}
                            className="flex cursor-pointer items-center gap-4"
                        >
                            <input
                                type="radio"
                                name={filter.id}
                                value={option.value}
                                checked={
                                    (selectedFilters[filter.id] ?? filter.defaultValue) ===
                                    option.value
                                }
                                onChange={() => handleRadio(filter.id, option.value)}
                                className="h-5 w-5 cursor-pointer accent-brand-500"
                            />
                            <span className="text-base text-neutral-600">
                                {option.label}
                            </span>
                        </label>
                    ))}
                </div>
            );
        }

        if (filter.type === "checkbox") {
            return (
                <div className="mt-6 space-y-4">
                    {options.map((option) => {
                        const checked = (selectedFilters[filter.id] || []).includes(
                        option.value
                        );

                        return (
                            <label
                                key={option.value}
                                className="flex cursor-pointer items-center gap-4"
                            >
                                <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleCheckbox(filter.id, option.value)}
                                    className="h-5 w-5 cursor-pointer rounded accent-brand-500"
                                />
                                <span className="text-base text-neutral-600">
                                    {option.label}
                                </span>
                            </label>
                        );
                    })}

                    {filter.visibleCount &&
                        filter.options.length > filter.visibleCount && (
                        <button
                            type="button"
                            onClick={() =>
                            setShowAll((prev) => ({
                                ...prev,
                                [filter.id]: !prev[filter.id],
                            }))
                            }
                            className="cursor-pointer font-medium text-brand-500 hover:text-brand-700"
                        >
                            {showAll[filter.id] ? "Show less" : `Show ${filter.options.length - filter.visibleCount} more`}
                        </button>
                    )}
                </div>
            );
        }

        if (filter.type === "chips") {
            return (
                <div className="mt-6 grid grid-cols-4 gap-3">
                    {filter.options.map((option) => {
                        const active = selectedFilters[filter.id] === option.value;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => toggleChip(filter.id, option.value)}
                                className={`cursor-pointer rounded-xl border px-3 py-3 text-sm transition ${
                                active
                                    ? "border-brand-500 bg-brand-50 text-brand-700"
                                    : "border-neutral-200 text-neutral-600 hover:border-brand-400"
                                }`}
                            >
                                {option.label}
                            </button>
                        );
                    })}
                </div>
            );
        }

        if (filter.type === "price") {
            return (
                <div className="mt-6">
                    <div className="flex flex-wrap gap-3">
                        {filter.options.map((option) => {
                            const active = selectedFilters.priceRange === option.value;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() =>
                                        handleRadio(
                                        filter.id,
                                        active ? "" : option.value
                                        )
                                    }
                                    className={`cursor-pointer rounded-xl border px-4 py-3 text-sm transition ${
                                        active
                                        ? "border-brand-500 bg-brand-50 text-brand-700"
                                        : "border-neutral-200 text-neutral-600 hover:border-brand-400"
                                    }`}
                                >
                                    {option.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-7">
                        <input
                            type="range"
                            min={filter.min}
                            max={filter.max}
                            step="5000"
                            value={selectedFilters.maxPrice ?? filter.max}
                            onChange={(e) =>
                                setSelectedFilters((prev) => ({
                                ...prev,
                                priceRange: "",
                                maxPrice: Number(e.target.value),
                                }))
                            }
                            className="w-full cursor-pointer accent-brand-500"
                        />

                        <div className="mt-2 flex justify-between text-sm text-neutral-600">
                            <span>₹0</span>
                            <span>
                                ₹{(selectedFilters.maxPrice ?? filter.max).toLocaleString("en-IN")}
                                {selectedFilters.maxPrice === undefined && "+"}
                            </span>
                        </div>
                    </div>
                </div>
            );
        }

        return null;
    };
    
    return (
        <>
            {/* Backdrop - Medium and Small Screens */}
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close filters"
                    onClick={onClose}
                    className="fixed inset-x-0 top-30 bottom-0 z-40 cursor-pointer bg-black/50 lg:hidden"
                />
            )}

            {/* Filter Drawer / Desktop Sidebar */}
            <aside
                className={`
                    fixed inset-x-0 bottom-0 top-30 z-50
                    flex h-[calc(100dvh-7rem)] w-full flex-col
                    overflow-hidden border-t border-neutral-200 bg-white
                    shadow-2xl transition-transform duration-300 ease-in-out

                    ${isOpen ? "translate-y-0" : "translate-y-full"}

                    md:inset-y-0 md:left-auto md:right-0 md:top-0
                    md:h-dvh md:w-[min(90vw,400px)]
                    md:border-l md:border-t-0
                    md:translate-y-0
                    ${isOpen ? "md:translate-x-0" : "md:translate-x-full"}

                    lg:sticky lg:top-6 lg:z-auto
                    lg:h-[calc(100vh-3rem)] lg:w-full
                    lg:translate-x-0 lg:translate-y-0
                    lg:rounded-2xl lg:border lg:shadow-none
                `}
            >
                {/* Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-neutral-200 px-5 py-4">
                    <h2 className="text-lg font-bold text-ink-800">
                        Filters
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close filters"
                        className="cursor-pointer rounded-full p-1 text-neutral-500 hover:bg-neutral-100 lg:hidden"
                    >
                        <X size={21} />
                    </button>

                    <button
                        type="button"
                        onClick={clearAll}
                        className="hidden cursor-pointer text-sm font-semibold text-brand-500 hover:text-brand-700 lg:block"
                    >
                        Clear all
                    </button>
                </div>

                {/* Scrollable Filter Sections */}
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-auto drawer-scroll">
                    {filterOptions.map((filter) => (
                        <section
                            key={filter.id}
                            className="border-b border-neutral-200 px-5 py-5 last:border-b-0"
                        >
                            <button
                                type="button"
                                onClick={() => toggleSection(filter.id)}
                                className="flex w-full cursor-pointer items-center justify-between"
                            >
                                <h3 className="text-base font-bold text-ink-800">
                                    {filter.label}
                                </h3>

                                {expandedSections[filter.id] ? (
                                    <ChevronUp size={19} className="text-neutral-500" />
                                ) : (
                                    <ChevronDown size={19} className="text-neutral-500" />
                                )}
                            </button>

                            {expandedSections[filter.id] && renderOptions(filter)}
                        </section>
                    ))}
                </div>

                {/* Mobile / Tablet Footer */}
                <div className="flex shrink-0 items-center gap-4 border-t border-neutral-200 bg-white px-5 py-4 lg:hidden">
                    <button
                        type="button"
                        onClick={clearAll}
                        className="flex-1 cursor-pointer text-sm font-semibold text-neutral-500 hover:text-neutral-800"
                    >
                        Clear all
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-[2] cursor-pointer rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
                    >
                        Show {resultCount} results
                    </button>
                </div>
            </aside>
        </>
    );
}