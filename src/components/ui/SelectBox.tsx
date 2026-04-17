'use client';

import { type ChangeEvent } from 'react';
import * as styles from './SelectBox.css';

type Option = {
  value: string;
  label: string;
};

type SelectBoxProps = {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
};

export const SelectBox = ({
  options,
  value,
  onChange,
  placeholder = '선택해주세요',
  label,
}: SelectBoxProps) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={styles.container}>
      {label && <label className={styles.label}>{label}</label>}
      <select
        value={value}
        onChange={handleChange}
        className={styles.select}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
