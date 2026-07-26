"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { SelectRootChangeEventDetails } from "@base-ui/react";

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}

interface AppSelectProps<T extends string = string> {
  options: SelectOption<T>[];
  value?: string;
  placeholder?: string;
  onValueChange?: (
    value: string | null,
    eventDetails: SelectRootChangeEventDetails,
  ) => void;
  className?: string;
  triggerClassName?: string;
  disabled?: boolean;
  defaultValue?: T;
}

function AppSelect({
  options,
  value,
  placeholder = "Select...",
  onValueChange,
  className,
  triggerClassName,
  disabled,
  defaultValue,
}: AppSelectProps) {
  return (
    <Select
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <SelectTrigger className={cn("w-full", triggerClassName)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent className={className}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default AppSelect;
