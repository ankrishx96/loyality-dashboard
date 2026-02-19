"use client";

import * as React from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  className?: string;
  width?: string;
  disabled?: boolean;
  clearable?: boolean;
  multiple?: boolean;
  selectedValues?: string[];
  onMultiValueChange?: (values: string[]) => void;
}

export function Combobox({
  options,
  value,
  onValueChange,
  placeholder = "Select option...",
  searchPlaceholder = "Search...",
  emptyMessage = "No options found.",
  className,
  width = "w-[250px]",
  disabled = false,
  clearable = false,
  multiple = false,
  selectedValues = [],
  onMultiValueChange,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);

  // For single selection - use controlled or uncontrolled pattern
  const [uncontrolledValue, setUncontrolledValue] = React.useState(value || "");
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : uncontrolledValue;

  // For multi selection - use controlled or uncontrolled pattern
  const [uncontrolledMultiValues, setUncontrolledMultiValues] = React.useState<
    string[]
  >(selectedValues || []);
  const isMultiControlled = selectedValues !== undefined;
  const currentMultiValues = isMultiControlled
    ? selectedValues
    : uncontrolledMultiValues;

  const handleSelect = (selectedValue: string) => {
    if (multiple) {
      const newValues = currentMultiValues.includes(selectedValue)
        ? currentMultiValues.filter((v) => v !== selectedValue)
        : [...currentMultiValues, selectedValue];

      if (!isMultiControlled) {
        setUncontrolledMultiValues(newValues);
      }
      onMultiValueChange?.(newValues);
    } else {
      const newValue =
        selectedValue === currentValue && clearable ? "" : selectedValue;

      if (!isControlled) {
        setUncontrolledValue(newValue);
      }
      onValueChange?.(newValue);
      setOpen(false);
    }
  };

  const getDisplayText = () => {
    if (multiple) {
      if (currentMultiValues.length === 0) return placeholder;
      if (currentMultiValues.length === 1) {
        return (
          options.find((option) => option.value === currentMultiValues[0])
            ?.label || placeholder
        );
      }
      return `${currentMultiValues.length} selected`;
    }

    return currentValue
      ? options.find((option) => option.value === currentValue)?.label
      : placeholder;
  };

  // Determine if we should use full width
  const hasFullWidth = className?.includes("w-full");
  const hasWidthClass = className?.match(/\bw-/);
  const finalWidthClass = hasFullWidth
    ? "w-full"
    : hasWidthClass
    ? undefined
    : width;

  const displayText = getDisplayText();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            finalWidthClass,
            "justify-between text-left font-normal min-w-0 overflow-hidden",
            hasFullWidth && "w-full",
            className
          )}
          style={hasFullWidth ? { width: "100%", minWidth: 0, display: "flex" } : undefined}
        >
          <span
            className="truncate pr-2 flex-1 min-w-0 text-left"
            title={typeof displayText === "string" ? displayText : undefined}
          >
            {displayText}
          </span>
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={cn(
          "!w-[var(--radix-popover-trigger-width)] !max-w-none p-0",
          hasFullWidth && "!w-[var(--radix-popover-trigger-width)]"
        )}
        align="start"
        style={{
          maxWidth: "none",
          width: "var(--radix-popover-trigger-width)",
        }}
      >
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = multiple
                  ? currentMultiValues.includes(option.value)
                  : currentValue === option.value;

                return (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    onSelect={() => handleSelect(option.value)}
                    className="flex items-center min-w-0"
                  >
                    <CheckIcon
                      className={cn(
                        "mr-2 h-4 w-4 shrink-0",
                        isSelected ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <span className="truncate min-w-0 flex-1" title={option.label}>
                      {option.label}
                    </span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
