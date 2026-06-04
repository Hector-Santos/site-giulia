import React from 'react';
import * as Styled from './TextBox.styles';

type TextBoxProps = {
  children: React.ReactNode;
  className?: string;
};

const TextBox: React.FC<TextBoxProps> = ({ children, className }) => {
  return <Styled.Box className={className}>{children}</Styled.Box>;
};

export default TextBox;
