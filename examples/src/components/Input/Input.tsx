import { forwardRef } from 'react';
import {
  BasicInput,
  ErrorMessage,
  InputContainer,
  LabelInput,
} from './Input.styles';
import { FieldError } from 'react-hook-form';

type IInput = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> & {
  label?: string;
  placeholder?: string;
  error?: FieldError | boolean;
};

type Ref = React.LegacyRef<HTMLInputElement>;

const BaseInput = (
  { placeholder, error, style, label, ...props }: IInput,
  ref: Ref
) => {
  const hasError = !!error;
  const errorMessage = typeof error === 'object' ? error.message : '';
  return (
    <InputContainer style={style}>
      <LabelInput hasLabel={!!label} hasError={hasError}>
        {label}
      </LabelInput>
      <BasicInput hasError={hasError}>
        <input
          className={`form-input ${hasError ? 'input-error' : ''}`}
          ref={ref}
          placeholder={placeholder}
          {...props}
        />
      </BasicInput>
      {hasError && !!errorMessage && (
        <ErrorMessage data-testid="input-error">{errorMessage}</ErrorMessage>
      )}
    </InputContainer>
  );
};

const Input = forwardRef(BaseInput);

export { Input };
