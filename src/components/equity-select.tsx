"use client";

import { useId } from "react";
import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";

type Option = { value: string; label: string; group?: string };

export function EquitySelect({
  label,
  value,
  options,
  onValueChange,
}: {
  label: string;
  value: string;
  options: Option[];
  onValueChange: (value: string) => void;
}) {
  const id = useId();
  const groups = [...new Set(options.map((option) => option.group))];
  return (
    <div className="equity-select-field">
      <label htmlFor={id}>{label}</label>
      <Select.Root
        id={id}
        value={value}
        items={options}
        onValueChange={(next) => {
          if (next !== null) onValueChange(next);
        }}
      >
        <Select.Trigger className="equity-select-trigger">
          <Select.Value />
          <Select.Icon>
            <ChevronDown size={18} aria-hidden="true" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            className="equity-select-positioner"
            sideOffset={6}
            alignItemWithTrigger={false}
          >
            <Select.Popup className="equity-select-popup">
              <Select.List>
                {groups.map((group) => (
                  <Select.Group key={group ?? "ungrouped"}>
                    {group && (
                      <Select.GroupLabel className="equity-select-group">
                        {group}
                      </Select.GroupLabel>
                    )}
                    {options
                      .filter((option) => option.group === group)
                      .map((option) => (
                        <Select.Item
                          key={option.value}
                          value={option.value}
                          className="equity-select-option"
                        >
                          <Select.ItemIndicator>
                            <Check size={16} aria-hidden="true" />
                          </Select.ItemIndicator>
                          <Select.ItemText className="equity-select-option-text">
                            {option.label}
                          </Select.ItemText>
                        </Select.Item>
                      ))}
                  </Select.Group>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
