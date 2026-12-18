import { useState } from 'react';
import { Box, render, Text, useApp, useInput } from 'ink';

const Cocoa = () => {
	const [input, setInput] = useState('');
	const [responses, setResponses] = useState<string[]>([]);
	const [showHint, setShowHint] = useState(false);
	const { exit } = useApp();
	const isPlaceholder = input.length === 0;
	const prompt = isPlaceholder ? "What's on your mind?" : input;
	const inputIndicator = '>';
	const promptPadding = Math.max(0, (process.stdout.columns ?? 80) - prompt.length - inputIndicator.length - 4);

	useInput((character, key) => {
		if (key.ctrl && character === 'c') {
			exit();
			return;
		}

		if (key.return) {
			if (input.trim()) {
				setResponses((current) => [...current, `${input.trim()}!`]);
				setInput('');
				setShowHint(false);
			} else {
				setShowHint(true);
			}
			return;
		}

		if (key.backspace || key.delete) {
			setInput((current) => current.slice(0, -1));
			return;
		}

		if (character && !key.ctrl && !key.meta) {
			setInput((current) => current + character);
			setShowHint(false);
		}
	});

	return (
		<>
			<Text bold color="#fbfbff">Welcome to Cocoa</Text>
			<Text dimColor>{'\n\n'}A simple place to say hello.</Text>
			<Text>{'\n\n'}</Text>
			<Box flexDirection="column" gap={2}>
				{responses.map((response, index) => (
					<Box key={index} backgroundColor="#44454a" padding={1} flexDirection="row">
						<Text color="#ffffff">{inputIndicator} </Text>
						<Text color="#ffffff">{response}</Text>
						<Text>{' '.repeat(promptPadding)}</Text>
					</Box>
				))}
			</Box>
			<Text>{'\n\n'}</Text>
			<Box backgroundColor="#44454a" padding={1} flexDirection="row">
				<Text color="#ffffff">{inputIndicator} </Text>
				<Text color={isPlaceholder ? '#b2b2b8' : '#ffffff'}>{prompt}</Text>
				<Text>{' '.repeat(promptPadding)}</Text>
			</Box>
			{showHint && <Text color="yellow">{'\n'}Please enter your question first.</Text>}
			<Text dimColor>{'\n\n'}Press Enter to submit | Ctrl+C to quit</Text>
		</>
	);
};

render(<Cocoa />);
