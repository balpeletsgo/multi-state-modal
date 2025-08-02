import { useEffect, useState } from "react";
import { type Theme, ThemeProviderContext } from "@/context";

type ThemeProviderProps = {
	children: React.ReactNode;
	defaultTheme?: Theme;
};

/**
 * ThemeProvider is a component that provides the theme to the app.
 * It uses localStorage to store the theme and updates the root element's class list to apply the theme.
 * @param children - The children of the ThemeProvider.
 * @param defaultTheme - The default theme to use if localStorage is not set.
 * @param props - The props of the ThemeProvider.
 */
export function ThemeProvider({
	children,
	defaultTheme = "system",
	...props
}: ThemeProviderProps) {
	const storageKey = "UI_THEME";
	const [theme, setTheme] = useState<Theme>(
		() => (localStorage.getItem(storageKey) as Theme) || defaultTheme
	);

	useEffect(() => {
		const root = window.document.documentElement;

		root.classList.remove("light", "dark");

		if (theme === "system") {
			const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
				.matches
				? "dark"
				: "light";

			root.classList.add(systemTheme);
			return;
		}

		root.classList.add(theme);
	}, [theme]);

	const value = {
		theme,
		setTheme: (theme: Theme) => {
			localStorage.setItem(storageKey, theme);
			setTheme(theme);
		},
	};

	return (
		<ThemeProviderContext.Provider {...props} value={value}>
			{children}
		</ThemeProviderContext.Provider>
	);
}
