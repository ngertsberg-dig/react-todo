import React from 'react';
import { useTheme } from '../providers/ThemeProvider';

const ThemeToggle = () => {
	const { toggleDarkMode } = useTheme();

	return <button onClick={toggleDarkMode}>Toggle Dark Mode</button>;
};

export default ThemeToggle;
