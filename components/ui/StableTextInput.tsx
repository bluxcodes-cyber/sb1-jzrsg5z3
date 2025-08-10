import React, { memo, useCallback } from 'react';
import { TextInput, TextInputProps, StyleSheet } from 'react-native';

const colors = {
  secondary: '#102847',
  darkGray: '#6c757d',
};

interface StableTextInputProps extends TextInputProps {
  onChangeText: (text: string) => void;
}

const StableTextInput = memo(({ onChangeText, ...props }: StableTextInputProps) => {
  const handleChangeText = useCallback((text: string) => {
    onChangeText(text);
  }, [onChangeText]);

  return (
    <TextInput
      {...props}
      onChangeText={handleChangeText}
      style={[styles.input, props.style]}
    />
  );
});

StableTextInput.displayName = 'StableTextInput';

const styles = StyleSheet.create({
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.secondary,
  },
});

export default StableTextInput;