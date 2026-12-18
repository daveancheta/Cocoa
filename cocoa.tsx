import { useState } from 'react';
import { Box, render, Text, useApp, useInput } from 'ink';

const Cocoa = () => {
	const [name, setName] = useState('');
	const [submitted, setSubmitted] = useState(false);
	const [showHint, setShowHint] = useState(false);
	const { exit } = useApp();
	const prompt = `> ${name}`;
	const promptLine = `${prompt}${' '.repeat(Math.max(0, (process.stdout.columns ?? 80) - prompt.length - 2))}`;

	useInput((input, key) => {
		if (key.ctrl && input === 'c') {
			exit();
			return;
		}

		if (key.return) {
			if (name.trim()) {
				setSubmitted(true);
				setShowHint(false);
			} else {
				setShowHint(true);
			}
			return;
		}

		if (key.backspace || key.delete) {
			setName((current) => current.slice(0, -1));
			setSubmitted(false);
			return;
		}

		if (input && !key.ctrl && !key.meta) {
			setName((current) => current + input);
			setSubmitted(false);
			setShowHint(false);
		}
	});

	return (
		<>
			<Text bold color="#fbfbff">Welcome to Cocoa</Text>
			<Text dimColor>{'\n\n'}A simple place to say hello.</Text>
			<Text>{'\n\n'}</Text>
			{submitted ? (
				<Text color="green">Hello, {name.trim()}!</Text>
			) : (
				<Text>What's your name?</Text>
			)}
			<Text>{'\n\n'}</Text>
			<Box backgroundColor="#44454a" padding={1}>
				<Text color="#ffac07">{promptLine}</Text>
			</Box>
			{showHint && <Text color="yellow">{'\n'}Please enter your name first.</Text>}
			<Text dimColor>{'\n\n'}Press Enter to submit | Ctrl+C to quit</Text>
		</>
	);
};

render(<Cocoa />);
