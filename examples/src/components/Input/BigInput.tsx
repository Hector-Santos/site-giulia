import { ReactNode, forwardRef } from 'react';
import {
  BasicInput,
  ErrorMessage,
  InputContainer,
  LabelInput,
} from './Input.styles';
import { FieldError } from 'react-hook-form';
import { Input } from './Input';

type IBigInput = React.DetailedHTMLProps<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
> & {
  style?: React.CSSProperties;
  label?: ReactNode;
  error?: FieldError | undefined;
};

type Ref = React.LegacyRef<HTMLTextAreaElement> | undefined;

const BaseInput = ({ label, error, style, ...props }: IBigInput, ref: Ref) => {
  const hasError = !!error;
  const errorMessage = error?.message;

  return (
    <InputContainer isBigInput={true}>
      <LabelInput hasLabel={!!label} hasError={hasError}>
        {label}
      </LabelInput>
      <BasicInput style={style} hasError={hasError}>
        <textarea
          className={`form-textarea ${hasError ? 'input-error' : ''}`}
          rows={4}
          wrap="soft"
          ref={ref}
          {...props}
        />
        {hasError && (
          <ErrorMessage data-testid="input-error">{errorMessage}</ErrorMessage>
        )}
      </BasicInput>
    </InputContainer>
  );
};

const BigInput = forwardRef(BaseInput);

export { BigInput };
