import styled from 'styled-components';
import { boolean } from 'zod';

type IInput = { hasError?: boolean; hasLabel?: boolean };

export const BasicInput = styled.div<IInput>`
  position: relative;
  display: flex;
  flex-direction: column;
  font-weight: 600;
  flex: 1;

  .form-input {
    border-width: 2px;
    border-style: solid;
    border-color: ${(props) => (props.hasError ? 'red' : '#ccc')};
    border-radius: 10px;
    padding: 0 10px;
    height: 2.4rem;
    width: 100%;
    font-size: 20px;
    font-family: 'Roboto Condensed', sans-serif;
    font-weight: 500;
    color: ${(props) => (props.hasError ? 'red' : '#666')};
    text-align: center;
    box-sizing: border-box;
    text-overflow: ellipsis;
    &:disabled {
      color: #ccc;
      border-color: #ccc;
      background-color: #eee;
      &::placeholder {
        color: #ccc;
      }
    }
    &::placeholder {
      color: ${(props) => (props.hasError ? 'red' : '#aaa')};
    }

    &:focus {
      border-width: 2px;
      border-color: ${(props) => (props.hasError ? 'red' : 'rgb(255, 0, 255)')};
      color: #666 !important;
      outline: none;
      &::placeholder {
        color: transparent !important;
      }
    }
    &:hover:not(:disabled) {
      border-color: ${(props) => (props.hasError ? 'red' : 'rgb(255, 0, 255)')};
      color: ${(props) => (props.hasError ? 'red' : 'rgb(255, 0, 255)')};
      &::placeholder {
        color: ${(props) => (props.hasError ? 'red' : 'rgb(255, 0, 255)')};
      }
    }
    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
      padding: 0;
      display: none;
    }
    &[type='number'] {
      -moz-appearance: textfield;
      appearance: textfield;
    }
    overflow: scroll;
    -ms-overflow-style: none;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .form-textarea {
    border-color: ${(props) => (props.hasError ? 'red' : '#ccc')};
    border-width: 2px;
    border-style: solid;
    width: 100%;
    border-radius: 10px;
    padding: 8px;
    box-sizing: border-box;
    resize: none;
    -ms-overflow-style: none;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
    &:hover:not(:disabled) {
      border-color: ${(props) => (props.hasError ? 'red' : 'rgb(255, 0, 255)')};
      &::placeholder {
        color: ${(props) => (props.hasError ? 'red' : 'rgb(255, 0, 255)')};
      }
    }
  }

  .form-textarea:focus,
  .form-textarea:focus-visible {
    border-color: rgb(255, 0, 255);
    outline: rgb(255, 0, 255);
    -ms-overflow-style: none;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const LabelInput = styled.label<IInput>`
  display: ${(props) => (props.hasLabel ? 'block' : 'none')};
  color: ${(props) => (props.hasError ? 'red' : '#666')};
  align-self: flex-start;
  background-color: transparent;
  font-style: normal;
  font-weight: 500;
  font-size: 20px;
`;

export const ErrorMessage = styled.span`
  display: inline-block;
  color: red;
  font-size: 15px;
  line-height: 12px;
  max-width: 100%;
  padding-top: 5px;
`;

export const InputContainer = styled.div<{ isBigInput?: boolean }>`
  display: flex;
  flex-direction: column;
  width: 100%;
  &:hover {
    ${LabelInput} {
      color: rgb(255, 0, 255);
    }
  }
`;
