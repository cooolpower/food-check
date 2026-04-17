import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/vars.css';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.small,
  width: '100%',
});

export const label = style({
  fontSize: '14px',
  fontWeight: 500,
  color: vars.color.textMuted,
});

export const select = style({
  width: '100%',
  padding: '10px 12px',
  backgroundColor: vars.color.white,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.borderRadius.medium,
  outline: 'none',
  transition: 'all 0.2s ease',
  appearance: 'none',
  cursor: 'pointer',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 12px center',
  backgroundSize: '16px',

  ':focus': {
    boxShadow: `0 0 0 2px ${vars.color.primaryLight}44`,
    borderColor: vars.color.primaryLight,
  },
});
