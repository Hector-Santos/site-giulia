/* eslint-disable @typescript-eslint/no-non-null-assertion */
import React, { useEffect, useRef, useState } from 'react';
import * as Styled from './Dropdown.styles';

// Define types for options
type Option = string | { label: string; value: string };

interface CustomDropdownProps {
  options: Option[];
  onSelect: (value: string) => void;
  style?: React.CSSProperties;
  selectedValue?: string; // Optional: Current selection's value
  placeholder?: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  onSelect,
  selectedValue,
  style,
  placeholder = 'Select an option',
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Function to determine if an option is a string or an object
  const isOptionObject = (
    option: Option
  ): option is { label: string; value: string } => {
    return typeof option === 'object';
  };

  // Function to get the display text for an option
  const getOptionLabel = (option: Option): string => {
    return isOptionObject(option) ? option.label : option;
  };

  // Function to get the value for an option
  const getOptionValue = (option: Option): string => {
    return isOptionObject(option) ? option.value : option;
  };

  // Determine the label of the currently selected option
  const selectedLabel = options.find(
    (option) => getOptionValue(option) === selectedValue
  )
    ? getOptionLabel(
        options.find((option) => getOptionValue(option) === selectedValue)!
      )
    : placeholder;

  const onBlurHandler = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!dropdownRef.current?.contains(event.relatedTarget as Node)) {
      setIsOpen(false);
    }
  };

  return (
    <Styled.DropdownContainer
      ref={dropdownRef}
      tabIndex={-1}
      onBlur={onBlurHandler}
      style={style}
    >
      <Styled.SelectedValue onClick={() => setIsOpen(!isOpen)} isOpen={isOpen}>
        {selectedLabel.toUpperCase()}
      </Styled.SelectedValue>
      {isOpen && (
        <Styled.OptionsContainer ref={dropdownRef} isOpen={isOpen}>
          {options.map((option, index) => (
            <Styled.Option
              key={index}
              onClick={() => {
                onSelect(getOptionValue(option));
                setIsOpen(false);
              }}
            >
              {getOptionLabel(option).toUpperCase()}
            </Styled.Option>
          ))}
        </Styled.OptionsContainer>
      )}
    </Styled.DropdownContainer>
  );
};

export default CustomDropdown;
