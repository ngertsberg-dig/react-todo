import Todo from '../../features/ToDo/';
import { ThemeProvider, useTheme } from '../../providers/ThemeProvider';
import ThemeToggle from '../../components/ThemeToggle';
import './index.sass';

const App = () => {
	return (
		<ThemeProvider>
			<HomeContent />
		</ThemeProvider>
	);
};

const HomeContent = () => {
	const { darkMode } = useTheme();
	return (
		<div className={`home-container${darkMode ? ' dark' : ''}`}>
			<ThemeToggle />
			<Todo />
		</div>
	);
};

export default App;
