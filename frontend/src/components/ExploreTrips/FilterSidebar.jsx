import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { filterOptions } from "../../data/filterOptions";

export default function FilterSidebar({
    selectedFilters,
    setSelectedFilters,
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
        <aside className="w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white">

            {/* Sidebar Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-5">
                <h2 className="text-lg font-bold text-ink-800">
                    Filters
                </h2>

                <button
                    type="button"
                    onClick={clearAll}
                    className="cursor-pointer text-sm font-semibold text-brand-500 hover:text-brand-700"
                >
                    Clear all
                </button>
            </div>

            {/* Filter Sections */}
            <div className="max-h-[650px] overflow-y-auto drawer-scroll">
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
        </aside>
    );
}