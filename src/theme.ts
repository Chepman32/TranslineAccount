import { useColorScheme } from 'react-native';

export type AppTheme = ReturnType<typeof makeTheme>;

const palette = {
  cyan: '#12BFE2',
  cyanDark: '#0797B8',
  ink: '#17212B',
  graphite: '#66717F',
  paper: '#F5FAFD',
  white: '#FFFFFF',
  line: '#D9E8EF',
  red: '#D84C4C',
  green: '#23A867',
  amber: '#F2A541',
};

const makeTheme = (dark: boolean) => ({
  dark,
  colors: {
    background: dark ? '#071116' : palette.paper,
    surface: dark ? '#101D24' : palette.white,
    surfaceMuted: dark ? '#142A33' : '#EAFBFF',
    surfaceStrong: dark ? '#172B35' : '#D9F7FF',
    text: dark ? '#F2F8FA' : palette.ink,
    textMuted: dark ? '#9EB0B9' : palette.graphite,
    border: dark ? '#203640' : palette.line,
    primary: palette.cyan,
    primaryPressed: palette.cyanDark,
    onPrimary: '#FFFFFF',
    danger: palette.red,
    success: palette.green,
    warning: palette.amber,
    shadow: dark ? '#000000' : '#9AB7C2',
    input: dark ? '#0B1820' : '#FFFFFF',
    disabled: dark ? '#31434B' : '#C8DCE4',
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 12,
    l: 16,
    xl: 24,
    xxl: 32,
  },
  radius: {
    s: 8,
    m: 12,
    l: 18,
    xl: 26,
  },
});

export const useAppTheme = () => makeTheme(useColorScheme() === 'dark');
