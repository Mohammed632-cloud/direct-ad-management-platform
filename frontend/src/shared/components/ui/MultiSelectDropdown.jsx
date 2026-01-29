import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronUp, X, Info } from "lucide-react";
import ReactDOM from "react-dom";
import { cn } from "../../utils/cn";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";
import { Tooltip } from "./tooltip";

const MultiSelectDropdown = ({
    id,
    label,
    options = [],
    value = [],
    onChange,
    placeholder = "Select options",
    disabled = false,
    isLoading = false,
    className = "",
    valueKey = "value",
    labelKey = "label",
    hideAllOption = false,
    allOptionLabel = null, // New prop for custom "All" text
    showAllWhenEmpty = false, // New prop to control when to show "All" text
    tooltip = null, // Tooltip text to display next to the label
    onOpenChange = null, // Optional callback when dropdown open state changes
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef(null);
    const buttonRef = useRef(null);
    const pillsContainerRef = useRef(null);
    const optionsContainerRef = useRef(null);
    const [dropdownWidth, setDropdownWidth] = useState(undefined);
    const [maxVisiblePills, setMaxVisiblePills] = useState(2);
    const [pillsExpanded, setPillsExpanded] = useState(false);
    // State for portal position
    const [portalStyle, setPortalStyle] = useState({});
    const dropdownId = useRef(
        `dropdown-${Math.random().toString(36).substr(2, 9)}`
    ).current;

    // Normalize value to always be an array of IDs
    let selectedValues = [];

    if (Array.isArray(value)) {
        selectedValues = value;
    } else if (typeof value === "string" && value.includes("~")) {
        // Split IE format string into array (e.g., 'IE=0~IE=178~IE=170~')
        selectedValues = value
            .split("~")
            .filter(Boolean)
            .map((v) => v + "~");
    } else if (typeof value === "string" && value.length > 0) {
        selectedValues = [value];
    }

    // Filter options based on search term
    const filteredOptions = options.filter((option) => {
        const optionLabel =
            option[labelKey] ||
            option.label ||
            option.Label ||
            option.Display ||
            option.Source ||
            `${option.FirstName || ""} ${option.LastName || ""}`.trim() ||
            "Unnamed Option";
        return optionLabel.toLowerCase().includes(searchTerm.toLowerCase());
    });

    // Handle click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            // Don't close if clicking on X buttons or within dropdown content
            if (
                event.target.closest("[data-dropdown-content]") ||
                event.target.closest(".cursor-pointer") ||
                event.target.tagName === "svg" ||
                event.target.closest("svg")
            ) {
                return;
            }

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target)
            ) {
                if (isOpen) {
                    setIsOpen(false);
                    if (onOpenChange) {
                        onOpenChange(false);
                    }
                }
                setSearchTerm("");
                setPillsExpanded(false);
            }
        };
        if (isOpen || pillsExpanded) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, pillsExpanded, onOpenChange]);

    // Use ResizeObserver to set dropdown width responsively
    useEffect(() => {
        let observer;
        const updateWidth = () => {
            if (buttonRef.current) {
                setDropdownWidth(buttonRef.current.offsetWidth);
            }
        };
        if (isOpen && buttonRef.current) {
            updateWidth();
            observer = new window.ResizeObserver(updateWidth);
            observer.observe(buttonRef.current);
            window.addEventListener("resize", updateWidth);
        }
        return () => {
            if (observer && buttonRef.current) observer.unobserve(buttonRef.current);
            window.removeEventListener("resize", updateWidth);
        };
    }, [isOpen]);

    // Helper to update portal position next to the trigger
    const updatePortalPosition = () => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const dropdownHeight = 280; // maxHeight from dropdown styles

        // Check if there's enough space below the trigger
        const spaceBelow = viewportHeight - rect.bottom;
        // Only position above if there's very little space below (less than 100px) AND more space above
        // This ensures dropdown prefers to show below as requested
        const shouldPositionAbove = spaceBelow < 100 && rect.top > dropdownHeight;

        setPortalStyle({
            position: "fixed",
            top: shouldPositionAbove
                ? Math.max(8, rect.top - dropdownHeight + 25) // Ensure minimum 8px from top
                : rect.bottom + 2, // Always show below by default
            left: rect.left,
            width: rect.width,
            zIndex: 9999, // Increased z-index to ensure dropdown appears above other elements
        });
    };

    // Update portal position when open or size changes
    useEffect(() => {
        if (isOpen) {
            updatePortalPosition();
        }
    }, [isOpen, dropdownWidth]);

    // Collapse pills when dropdown opens
    useEffect(() => {
        if (isOpen) {
            setPillsExpanded(false);
        }
    }, [isOpen]);

    // Reposition on scroll (including scrolling containers) and resize
    useEffect(() => {
        if (!isOpen) return;
        const handleScroll = () => updatePortalPosition();
        const handleResize = () => updatePortalPosition();
        // capture=true catches scrolls on any ancestor scrollable element
        document.addEventListener("scroll", handleScroll, true);
        window.addEventListener("resize", handleResize);
        return () => {
            document.removeEventListener("scroll", handleScroll, true);
            window.removeEventListener("resize", handleResize);
        };
    }, [isOpen]);

    // Global dropdown coordination - close other dropdowns when this one opens
    useEffect(() => {
        const handleGlobalDropdownOpen = (event) => {
            // Close this dropdown if another dropdown opened (and it's not this one)
            if (event.detail.dropdownId !== dropdownId && isOpen) {
                setIsOpen(false);
                setSearchTerm("");
            }
        };

        document.addEventListener("globalDropdownOpen", handleGlobalDropdownOpen);
        return () => {
            document.removeEventListener(
                "globalDropdownOpen",
                handleGlobalDropdownOpen
            );
        };
    }, [isOpen, dropdownId]);

    // Dispatch global event when this dropdown opens
    useEffect(() => {
        if (isOpen) {
            // Notify other dropdowns to close
            const event = new CustomEvent("globalDropdownOpen", {
                detail: { dropdownId },
            });
            document.dispatchEvent(event);
        }
    }, [isOpen, dropdownId]);

    const handleToggle = () => {
        if (!disabled && !isLoading) {
            const nextOpen = !isOpen;
            setIsOpen(nextOpen);
            if (onOpenChange) {
                onOpenChange(nextOpen);
            }
            if (!nextOpen) {
                setSearchTerm("");
            }
        }
    };

    const scrollToOption = (optionValue) => {
        setSearchTerm(""); // Clear search to ensure option is visible
        if (!isOpen) {
            setIsOpen(true);
            // Wait for dropdown to render
            setTimeout(() => {
                scrollToOptionValue(optionValue);
            }, 100);
        } else {
            // Small delay to ensure search is cleared and options are re-rendered
            setTimeout(() => {
                scrollToOptionValue(optionValue);
            }, 50);
        }
    };

    const scrollToOptionValue = (optionValue) => {
        if (!optionsContainerRef.current) return;

        const normalizedId = extractNormalizedId(optionValue);
        const optionElement = optionsContainerRef.current.querySelector(
            `[data-option-value="${normalizedId}"]`
        );

        if (optionElement) {
            optionElement.scrollIntoView({ behavior: "smooth", block: "center" });
            // Highlight the option briefly
            optionElement.style.backgroundColor = "#dbeafe";
            setTimeout(() => {
                if (optionElement) {
                    optionElement.style.backgroundColor = "";
                }
            }, 1000);
        }
    };

    const handleOptionToggle = (optionValue) => {
        if (disabled) {
            return;
        }

        // Special logic for Opportunity Creator: if '*Unassigned*' is selected, deselect all others
        if (id === "created-rep") {
            const option = findOptionForValue(optionValue);
            const label = option
                ? option[labelKey] ||
                option.label ||
                option.Label ||
                option.Display ||
                option.Source ||
                `${option.FirstName || ""} ${option.LastName || ""}`.trim() ||
                "Unnamed Option"
                : "";
            const isUnassigned = label === "*Unassigned*";
            if (isUnassigned) {
                // Only select Unassigned, deselect all others
                onChange([optionValue]);
                return;
            } else {
                // If Unassigned is already selected, remove it
                const unassignedOption = options.find((opt) => {
                    const l =
                        opt[labelKey] ||
                        opt.label ||
                        opt.Label ||
                        opt.Display ||
                        opt.Source ||
                        `${opt.FirstName || ""} ${opt.LastName || ""}`.trim() ||
                        "";
                    return l === "*Unassigned*";
                });
                let newValues = selectedValues.filter((v) => {
                    const o = findOptionForValue(v);
                    const l = o
                        ? o[labelKey] ||
                        o.label ||
                        o.Label ||
                        o.Display ||
                        o.Source ||
                        `${o.FirstName || ""} ${o.LastName || ""}`.trim() ||
                        ""
                        : "";
                    return l !== "*Unassigned*";
                });
                const isSelecting = !selectedValues.includes(optionValue);
                if (isSelecting) {
                    newValues = [...newValues, optionValue];
                } else {
                    newValues = newValues.filter((v) => v !== optionValue);
                }
                onChange(newValues);
                return;
            }
        }
        // Special logic for Assigned Rep: if 'All Reps' is selected, deselect all others; if any other is selected, deselect 'All Reps'
        if (id === "assignedRep") {
            const option = findOptionForValue(optionValue);
            const label = option
                ? option[labelKey] ||
                option.label ||
                option.Label ||
                option.Display ||
                option.Source ||
                `${option.FirstName || ""} ${option.LastName || ""}`.trim() ||
                "Unnamed Option"
                : "";
            const isAllReps = label === "All Reps" || label === "All";

            // Check if "All Reps" is currently selected (when selectedValues is empty, it means "All Reps" is selected)
            const isAllRepsCurrentlySelected = selectedValues.length === 0;

            if (isAllReps) {
                // Selecting 'All Reps' clears all others
                onChange([]);
                return;
            } else {
                // If any other value is selected, remove "All Reps" and handle normal selection
                const isSelecting = !selectedValues.includes(optionValue);
                let updated = isSelecting
                    ? [...selectedValues, optionValue]
                    : selectedValues.filter((v) => v !== optionValue);
                onChange(updated);
                return;
            }
        }

        // Special logic for Probability: if 'All Probabilities' or 'All' is selected, deselect all others; if any other is selected, deselect 'All Probabilities' or 'All'
        if (id === "probability") {
            const option = findOptionForValue(optionValue);
            const label = option
                ? option[labelKey] ||
                option.label ||
                option.Label ||
                option.Display ||
                option.Source ||
                `${option.FirstName || ""} ${option.LastName || ""}`.trim() ||
                "Unnamed Option"
                : "";
            const isAll = label === "All Probabilities" || label === "All";
            const isZero = label === "0%";

            // Check if "All" is currently selected (when selectedValues is empty, it means "All" is selected)
            const isAllCurrentlySelected = selectedValues.length === 0;

            if (isAll) {
                // Selecting 'All Probabilities' or 'All' clears all others
                onChange([]);
                return;
            } else if (isZero) {
                // If '0%' is selected, deselect all others and only select '0%'
                onChange([optionValue]);
                return;
            } else {
                // If any other value is selected, remove "All" and handle normal selection
                const isSelecting = !selectedValues.includes(optionValue);
                let updated = isSelecting
                    ? [...selectedValues, optionValue]
                    : selectedValues.filter((v) => v !== optionValue);
                onChange(updated);
                return;
            }
        }
        // Default logic for all other dropdowns
        const isSelecting = !selectedValues.includes(optionValue);
        const newValues = isSelecting
            ? [...selectedValues, optionValue]
            : selectedValues.filter((v) => v !== optionValue);
        onChange(newValues);
    };

    const handleRemoveTag = (tagValue) => {
        const newValues = selectedValues.filter((v) => v !== tagValue);

        onChange(newValues);
    };

    const handleXButtonClick = (e, tagValue) => {
        e.preventDefault();
        e.stopPropagation();
        e.nativeEvent.stopImmediatePropagation();

        // Ensure dropdown stays open
        setTimeout(() => {
            setIsOpen(true);
        }, 0);

        handleRemoveTag(tagValue);
    };

    // Helper to extract normalized ID from value (handles IE=123~, IE=value~, SW=value~, and plain numbers)
    function extractNormalizedId(val) {
        if (val === undefined || val === null) return null;
        if (typeof val === "string") {
            // Handle IE= format for numeric IDs (e.g., "IE=123~")
            const ieNumericMatch = val.match(/IE=(\d+)~/);
            if (ieNumericMatch) return ieNumericMatch[1];

            // Handle IE= format for string values (e.g., "IE=Campaign Name~")
            const ieStringMatch = val.match(/IE=(.+)~/);
            if (ieStringMatch) return ieStringMatch[1];

            // Handle SW= format (e.g., "SW=Campaign Name~")
            const swMatch = val.match(/SW=(.+)~/);
            if (swMatch) return swMatch[1];

            if (/^\d+$/.test(val)) return val;
        }
        if (typeof val === "number") return String(val);
        return val;
    }

    // For mapping selected values to options, normalize both sides
    const normalizedSelectedIds = selectedValues
        .map(extractNormalizedId)
        .filter((id) => id !== null && id !== undefined);

    // Helper to find the matching option for a given selected value
    function findOptionForValue(val) {
        if (val === undefined || val === null) return null;
        const normId = extractNormalizedId(val);

        // Try to match by value property or by direct string match
        const found = options.find((opt) => {
            if (typeof opt === "string") {
                return opt === normId || opt === val;
            }
            const optValue = opt[valueKey] || opt.value || opt.Value || opt.ID;
            const optNormId = extractNormalizedId(optValue);

            // For campaign sources and other string-based options, try multiple matching strategies
            return (
                optNormId === normId ||
                optValue === val ||
                optValue === normId ||
                (typeof val === "string" &&
                    typeof optValue === "string" &&
                    optValue === val.replace(/^SW=/, "").replace(/~$/, "")) || // Handle SW=value~ format
                (typeof val === "string" &&
                    typeof optValue === "string" &&
                    optValue === val.replace(/^IE=/, "").replace(/~$/, ""))
            ); // Handle IE=value~ format
        });

        return found;
    }

    // For Opportunity Advanced Search: display selected values as comma-separated list in the button, not as tags below
    const getDisplayText = () => {
        if (selectedValues.length === 0) return "";
        if (selectedValues.length <= 3) {
            const labels = selectedValues.map((val) => {
                const option = options.find(
                    (opt) => (opt[valueKey] || opt.value || opt.Value || opt.ID) === val
                );
                return option
                    ? option[labelKey] ||
                    option.label ||
                    option.Label ||
                    option.Display ||
                    option.Source ||
                    `${option.FirstName || ""} ${option.LastName || ""}`.trim() ||
                    "Unnamed Option"
                    : val;
            });
            return labels.join(", ");
        }
        return `${selectedValues.length} selected`;
    };

    const getOptionValue = (option) => {
        return option[valueKey] || option.value || option.Value || option.ID || "";
    };

    const getOptionLabel = (option) => {
        return (
            option[labelKey] ||
            option.label ||
            option.Label ||
            option.Display ||
            option.Source ||
            `${option.FirstName || ""} ${option.LastName || ""}`.trim() ||
            "Unnamed Option"
        );
    };

    // Calculate how many pills can fit based on available space
    useEffect(() => {
        const calculateVisiblePills = () => {
            if (!pillsContainerRef.current || selectedValues.length === 0) {
                setMaxVisiblePills(
                    selectedValues.length > 0 ? selectedValues.length : 0
                );
                return;
            }

            const container = pillsContainerRef.current;
            const containerWidth = container.offsetWidth;

            // Get actual chevron width if possible, otherwise use estimate
            const chevronElement =
                container.parentElement ?.querySelector("span:last-child");
            const chevronWidth = chevronElement ? chevronElement.offsetWidth + 8 : 24; // Add margin
            const gap = 4; // gap-1 = 4px
            const safetyBuffer = 10; // Safety buffer for responsive design
            const availableWidth = containerWidth - chevronWidth - safetyBuffer;

            const validValues = selectedValues.filter(
                (val) => val !== undefined && val !== null
            );

            if (validValues.length === 0) {
                setMaxVisiblePills(0);
                return;
            }

            // Measure actual text width using canvas for accurate calculation
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");
            context.font = '12px "Open Sans", sans-serif'; // Match text-xs font

            let usedWidth = 0;
            let count = 0;

            for (let i = 0; i < validValues.length; i++) {
                const val = validValues[i];
                const option = findOptionForValue(val);
                const displayLabel = option ? getOptionLabel(option) : String(val);

                // Measure actual text width
                const textWidth = context.measureText(displayLabel).width;
                const pillPadding = 6; // px-1.5 = 6px total
                const iconMargin = 4; // ml-1 = 4px
                const iconWidth = 12; // h-3 w-3 = 12px
                const pillWidth = pillPadding + textWidth + iconMargin + iconWidth;

                // Add gap only if not the first pill
                const widthWithGap = count > 0 ? pillWidth + gap : pillWidth;

                // Try to fit this pill
                if (usedWidth + widthWithGap <= availableWidth) {
                    usedWidth += widthWithGap;
                    count++;
                } else {
                    // This pill doesn't fit
                    // Check if we can show "+X more" instead
                    const remainingCount = validValues.length - i;
                    if (remainingCount > 0 && count > 0) {
                        // Measure "+X more" width accurately
                        const morePillText = `+${remainingCount} more`;
                        const morePillTextWidth = context.measureText(morePillText).width;
                        const morePillWidth = 6 + morePillTextWidth + (count > 0 ? gap : 0);
                        if (usedWidth + morePillWidth <= availableWidth) {
                            // We can show "+X more", so stop here
                            break;
                        }
                    }
                    break;
                }
            }

            setMaxVisiblePills(Math.max(0, count));
        };

        // Use setTimeout to ensure DOM is ready
        const timeoutId = setTimeout(() => {
            calculateVisiblePills();
        }, 0);

        // Recalculate on resize
        const resizeObserver = new ResizeObserver(() => {
            calculateVisiblePills();
        });

        if (pillsContainerRef.current) {
            resizeObserver.observe(pillsContainerRef.current);
        }

        window.addEventListener("resize", calculateVisiblePills);

        return () => {
            clearTimeout(timeoutId);
            resizeObserver.disconnect();
            window.removeEventListener("resize", calculateVisiblePills);
        };
    }, [selectedValues, options, valueKey, labelKey]);

    const isActive = isOpen || selectedValues.length > 0;
    // Floating label logic - label should only float when open or when there are values
    // When closed and empty, label text appears inside the field
    const hasValue = selectedValues.length > 0;
    const shouldShowFloatingLabel = label && (isOpen || hasValue);
    const labelClasses = cn(
        "absolute left-3 transition-all duration-200 pointer-events-none z-10 px-1",
        shouldShowFloatingLabel
            ? "-top-2.5 text-xs text-primary bg-white"
            : "top-2.5 text-base text-muted-foreground bg-transparent"
    );

    // Prevent dropdown from closing on option/checkbox click
    const handleOptionMouseDown = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    return (
        <>
            <style>{`
                .custom-pill-tooltip {
                    background-color: #000000 !important;
                    color: #ffffff !important;
                    border-color: #000000 !important;
                    font-family: "Open Sans", sans-serif !important;
                    font-size: 12px !important;
                    line-height: 14px !important;
                    font-weight: normal !important;
                    padding: 4px 8px !important;
                    white-space: nowrap !important;
                    overflow: visible !important;
                }
                .custom-pill-tooltip > div[class*="absolute"] {
                    background-color: #000000 !important;
                    border-color: #000000 !important;
                }
            `}</style>
            <div className={cn("relative w-full", className)} ref={dropdownRef}>
                {shouldShowFloatingLabel && (
                    <>
                        <label htmlFor={id} className={labelClasses}>
                            {label}
                        </label>
                        {tooltip && (
                            <HoverCard>
                                <HoverCardTrigger asChild>
                                    <button
                                        type="button"
                                        className={cn(
                                            "absolute transition-all duration-200 pointer-events-auto z-10 inline-flex items-center justify-center w-4 h-4 text-primary hover:text-ocean-600 focus:outline-none focus:ring-2 focus:ring-ocean-500 focus:ring-offset-1 rounded-full",
                                            shouldShowFloatingLabel ? "-top-2.5" : "top-2.5"
                                        )}
                                        style={{
                                            left: `calc(${label.length * 0.5}ch + 0.75rem + 0.25rem)`,
                                        }}
                                        aria-label={`Help for ${label}`}
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Info className="w-4 h-4" />
                                    </button>
                                </HoverCardTrigger>
                                <HoverCardContent
                                    side="top"
                                    className="max-w-sm p-4 text-sm bg-white border border-gray-300 shadow-xl rounded-lg z-[9999]"
                                    sideOffset={10}
                                    avoidCollisions={true}
                                >
                                    <p className="text-gray-700 leading-relaxed font-normal">
                                        {tooltip}
                                    </p>
                                </HoverCardContent>
                            </HoverCard>
                        )}
                    </>
                )}
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => {
                        if (pillsExpanded) {
                            setPillsExpanded(false);
                            setIsOpen(true);
                        } else {
                            handleToggle();
                        }
                    }}
                    disabled={disabled || isLoading}
                    className={cn(
                        // Base button styles - use different styles when no label (inline mode)
                        label
                            ? "h-auto min-h-8 pt-2 pb-2 px-3 w-full min-w-0 border bg-white hover:bg-gray-50 transition-colors focus:outline-none rounded-lg text-base shadow-none flex items-center justify-between"
                            : "h-auto min-h-8 px-3 py-1 w-full min-w-0 text-sm outline-none bg-white flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer",
                        // State-dependent styles for labeled mode
                        label && isOpen
                            ? "border-ocean-300 ring-2 ring-ocean-500"
                            : label
                                ? "border-gray-300"
                                : "",
                        disabled || isLoading
                            ? "opacity-50 cursor-not-allowed"
                            : "cursor-pointer",
                        pillsExpanded && "max-h-[182px]",
                        // Allow className prop to override default styles
                        className
                    )}
                    style={{ margin: 0, alignItems: "flex-start" }}
                    onBlur={() => {
                        setPillsExpanded(false);
                    }}
                >
                    <div
                        ref={pillsContainerRef}
                        className={cn(
                            "flex-1 flex items-center gap-1 min-w-0 py-0.5 min-h-[20px] flex-wrap",
                            !pillsExpanded && "overflow-hidden",
                            pillsExpanded && "overflow-y-auto max-h-[160px]"
                        )}
                    >
                        {isLoading ? (
                            <span className="text-gray-700">Loading...</span>
                        ) : selectedValues.length > 0 ? (
                            (() => {
                                const validValues = selectedValues.filter(
                                    (val) => val !== undefined && val !== null
                                );
                                const shouldShowAll = pillsExpanded && !isOpen;
                                const visibleValues = shouldShowAll
                                    ? validValues
                                    : validValues.slice(0, maxVisiblePills);
                                const remainingCount = validValues.length - maxVisiblePills;

                                return (
                                    <>
                                        {visibleValues.map((val) => {
                                            const option = findOptionForValue(val);
                                            const displayLabel = option
                                                ? getOptionLabel(option)
                                                : val;
                                            return (
                                                <span
                                                    key={val}
                                                    className="inline-flex items-center px-1.5 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full border border-blue-200 flex-shrink-0 cursor-pointer hover:bg-blue-200"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if (!isOpen && !pillsExpanded) {
                                                            scrollToOption(val);
                                                        }
                                                    }}
                                                >
                                                    <span>{displayLabel}</span>
                                                    <X
                                                        className="ml-1 h-3 w-3 cursor-pointer hover:bg-blue-300 rounded-full flex-shrink-0"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            handleRemoveTag(val);
                                                        }}
                                                        onMouseDown={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                        }}
                                                    />
                                                </span>
                                            );
                                        })}
                                        {remainingCount > 0 &&
                                            !shouldShowAll &&
                                            (() => {
                                                return (
                                                    <Tooltip
                                                        content="Click to expand"
                                                        placement="top"
                                                        delay={200}
                                                        maxWidth={200}
                                                        theme="dark"
                                                        className="custom-pill-tooltip"
                                                    >
                                                        <span
                                                            className="inline-flex items-center px-1.5 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full border border-blue-200 flex-shrink-0 cursor-pointer hover:bg-blue-200"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (isOpen) {
                                                                    setIsOpen(false);
                                                                    setPillsExpanded(true);
                                                                } else if (pillsExpanded) {
                                                                    setPillsExpanded(false);
                                                                } else {
                                                                    setPillsExpanded(true);
                                                                }
                                                            }}
                                                        >
                                                            +{remainingCount} more
                            </span>
                                                    </Tooltip>
                                                );
                                            })()}
                                    </>
                                );
                            })()
                        ) : label && !isOpen && !hasValue ? (
                            <span className="text-sm text-gray-500 truncate whitespace-nowrap">
                                {label}
                            </span>
                        ) : !isOpen ? (
                            <span className="text-sm text-gray-500 truncate whitespace-nowrap">
                                {placeholder || "Select options"}
                            </span>
                        ) : (
                                            <span className="inline-block min-h-[20px]"></span>
                                        )}
                    </div>
                    <span className="flex items-center justify-center flex-shrink-0 ml-2 self-center h-full">
                        {isOpen ? (
                            <ChevronUp className="h-4 w-4" />
                        ) : (
                                <ChevronDown className="h-4 w-4" />
                            )}
                    </span>
                </button>

                {/* Selected chips/tags below the button */}
                {/* Remove the block that renders selected chips/tags below the button */}
                {/* {selectedValues.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {selectedValues.map((val, idx) => {
            const option = findOptionForValue(val);
            const label = option
              ? (option[labelKey] || option.label || option.Label || option.Display || option.Source || `${option.FirstName || ''} ${option.LastName || ''}`.trim() || 'Unnamed Option')
              : 'Unknown';
            return (
              <span key={val} className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded border border-blue-200 mr-1">
                {label}
                <X
                  className="ml-1 h-3 w-3 cursor-pointer"
                  onClick={e => handleXButtonClick(e, val)}
                />
              </span>
            );
          })}
        </div>
      )} */}

                {/* Dropdown menu */}
                {isOpen &&
                    ReactDOM.createPortal(
                        <div
                            className="bg-white border border-gray-300 shadow-xl rounded-md overflow-hidden"
                            data-dropdown-content
                            style={{
                                ...portalStyle,
                                maxHeight: 288, // 72 * 4 options visible at once (18px per option)
                                minWidth: Math.max(dropdownWidth || 220, 220),
                                background: "#fff",
                            }}
                        >
                            {/* Search input */}
                            <div className="sticky top-0 bg-white border-b border-gray-200 px-3 py-2">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full mb-0 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    onClick={(e) => e.stopPropagation()}
                                    style={{ margin: 0 }}
                                />
                            </div>
                            {/* Options */}
                            <div
                                ref={optionsContainerRef}
                                className="px-3 py-2"
                                style={{
                                    overflowY: "auto",
                                    maxHeight: "200px",
                                    overflowX: "hidden",
                                }}
                            >
                                {/* Show "All" option first (unless hideAllOption is true) */}
                                {!hideAllOption && (
                                    <>
                                        <div
                                            className={cn(
                                                "flex items-center mb-1 cursor-pointer hover:bg-blue-50 min-h-[18px]",
                                                selectedValues.length === 0 ? "bg-blue-50" : ""
                                            )}
                                            onMouseDown={handleOptionMouseDown}
                                            onClick={() => onChange([])}
                                            style={{ minHeight: "18px" }}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedValues.length === 0}
                                                readOnly
                                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                style={{
                                                    minWidth: 16,
                                                    minHeight: 16,
                                                    margin: 0,
                                                    marginRight: "8px",
                                                }}
                                            />
                                            <label
                                                className="text-sm text-gray-700 cursor-pointer flex-1 truncate font-medium"
                                                style={{ margin: 0 }}
                                                onMouseDown={handleOptionMouseDown}
                                            >
                                                {allOptionLabel ||
                                                    (() => {
                                                        if (id === "assignedRep") return "All Reps";
                                                        if (id === "salesRep") return "All Sales Reps";
                                                        if (id === "probability")
                                                            return "All Probabilities";
                                                        return "All";
                                                    })()}
                                            </label>
                                        </div>

                                        {/* Separator line */}
                                        {filteredOptions.length > 0 && (
                                            <div className="border-t border-gray-200 my-2"></div>
                                        )}
                                    </>
                                )}

                                {/* Regular options */}
                                {filteredOptions.length > 0 ? (
                                    filteredOptions
                                        .map((option, index) => {
                                            const optionValue = getOptionValue(option);
                                            const optionLabel = getOptionLabel(option);
                                            const normalizedOptionId =
                                                extractNormalizedId(optionValue);

                                            // Skip if this is already an "All" option to avoid duplicates
                                            const isAllOption =
                                                optionLabel === "All Probabilities" ||
                                                optionLabel === "All" ||
                                                optionLabel === "All Sales Reps" ||
                                                optionLabel === "All Products" ||
                                                optionLabel === "All Business Units";
                                            if (isAllOption) return null;

                                            const checked =
                                                normalizedSelectedIds.includes(normalizedOptionId);

                                            return (
                                                <div
                                                    key={`${id}-${optionValue}-${index}`}
                                                    data-option-value={normalizedOptionId}
                                                    className={cn(
                                                        "flex items-center mb-1 cursor-pointer hover:bg-blue-50 min-h-[18px]",
                                                        checked ? "bg-blue-50" : ""
                                                    )}
                                                    onMouseDown={handleOptionMouseDown}
                                                    onClick={() =>
                                                        handleOptionToggle(
                                                            selectedValues.find(
                                                                (v) =>
                                                                    extractNormalizedId(v) === normalizedOptionId
                                                            ) || optionValue
                                                        )
                                                    }
                                                    style={{ minHeight: "18px" }}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={checked}
                                                        readOnly
                                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                        style={{
                                                            minWidth: 16,
                                                            minHeight: 16,
                                                            margin: 0,
                                                            marginRight: "8px",
                                                        }}
                                                    />
                                                    <label
                                                        htmlFor={`${id}-${optionValue}-${index}`}
                                                        className="text-base text-gray-700 cursor-pointer flex-1 truncate"
                                                        style={{ margin: "5px 5px 5px 0px" }}
                                                        onMouseDown={handleOptionMouseDown}
                                                    >
                                                        {optionLabel}
                                                    </label>
                                                </div>
                                            );
                                        })
                                        .filter(Boolean)
                                ) : (
                                        <div
                                            className="text-sm text-gray-500 py-2"
                                            style={{ margin: 0 }}
                                        >
                                            {isLoading ? "Loading..." : "No options available"}
                                        </div>
                                    )}
                            </div>
                        </div>,
                        document.body
                    )}
            </div>
        </>
    );
};

export default MultiSelectDropdown;