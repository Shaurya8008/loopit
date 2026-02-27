import { useTheme } from '../context/ThemeContext';

/**
 * Theme utility hook. Returns a theme-aware class selector.
 * Usage: const { t } = useT();
 *        className={t('bg-[#0a0a0a]', 'bg-white')}
 *        → picks first class in dark mode, second in light mode.
 */
export const useT = () => {
    const { isDark, toggleTheme } = useTheme();

    const t = (dark, light) => isDark ? dark : light;

    return { isDark, toggleTheme, t };
};
