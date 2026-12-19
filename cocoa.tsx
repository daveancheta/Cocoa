import { useEffect, useState } from 'react';
import { Box, render, Text, useApp, useInput } from 'ink';
import { UseAiStore } from './store/use-ai-store';

function setTerminalTitle(title: string) {
	process.title = title;

	if (process.stdout.isTTY) {
		// OSC 0 sets both the terminal window and tab title. ST is accepted by
		// Windows Terminal, VS Code's terminal, and most xterm-compatible apps.
		process.stdout.write(`\u001b]0;${title}\u001b\\`);
	}
}

function formatElapsedTime(totalSeconds: number) {
	const minutes = Math.floor(totalSeconds / 60);
	const seconds = totalSeconds % 60;

	return minutes > 0
		? `${minutes}m ${String(seconds).padStart(2, '0')}s`
		: `${seconds}s`;
}

setTerminalTitle('Cocoa');

const Cocoa = () => {
	const { cocoa, isGenerating, activePlan, activeActivity, conversation } = UseAiStore();
	const [input, setInput] = useState('');
	const [showHint, setShowHint] = useState(false);
	const [processingSeconds, setThinkingSeconds] = useState(0);
	const { exit } = useApp();

	const panelWidth = Math.max(30, (process.stdout.columns ?? 80) - 4);
	const isPlaceholder = input.length === 0;
	const prompt = isPlaceholder ? 'Ask Cocoa anything...' : input;
	const inputPadding = Math.max(0, panelWidth - prompt.length - 5);

	useEffect(() => {
		if (!isGenerating) return;
		const timer = setInterval(() => setThinkingSeconds((seconds) => seconds + 1), 1000);
		return () => clearInterval(timer);
	}, [isGenerating]);

	useInput((character, key) => {
		if (key.ctrl && character === 'c') {
			exit();
			return;
		}
		if (isGenerating) return;

		if (key.return) {
			if (input.trim()) {
				setThinkingSeconds(0);
				void cocoa(input.trim());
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
		<Box flexDirection="column" width={panelWidth}>
			<Text color="#8d98aa">COCOA</Text>
			<Text>{'\n'}</Text>
			<Text bold color="#f1f2f4">Welcome to Cocoa</Text>
			<Text dimColor>Send a message to start.</Text>
			<Text color="#44464c">{'─'.repeat(panelWidth)}</Text>
			<Text>{'\n'}</Text>

			{conversation.length === 0 ? (
				<Text dimColor>Your conversation will appear here.</Text>
			) : (
				<Box flexDirection="column" gap={1}>
					{conversation.map((message, index) => (
						message.role === 'human' ? (
							<Box key={index} width={panelWidth} backgroundColor="#34363b" paddingX={1}>
								<Text color="#c9d5eb">› </Text>
								<Text color="#f1f2f4" wrap="wrap">{message.content}</Text>
							</Box>
						) : (
							<Box key={index} width={panelWidth} flexDirection="column" paddingX={1}>
								<Text color={message.content.startsWith('Error:') ? '#e39b91' : '#9fb8e8'}>COCOA</Text>
								<Text color="#e6e7ea" wrap="wrap">{message.content}</Text>
								{message.durationSeconds !== undefined && (
									<Text dimColor>Finished in {message.durationSeconds.toFixed(1)}s</Text>
								)}
							</Box>
						)
					))}
				</Box>
			)}

			{(isGenerating || activePlan) && (
				<Box flexDirection="column" borderStyle="round" borderColor="#44464c" paddingX={1}>
					<Text bold color="#9fb8e8">{isGenerating ? 'Agent plan' : 'Completed plan'}</Text>
					<Text color="#e6e7ea" wrap="wrap">{activePlan ?? 'Preparing the plan...'}</Text>
					<Text dimColor>
						{activeActivity ?? 'Preparing a plan...'}
						{isGenerating ? ` · ${formatElapsedTime(processingSeconds)}` : ''}
					</Text>
				</Box>
			)}

			<Text>{'\n\n'}</Text>
			<Box width={panelWidth} backgroundColor="#34363b" paddingX={1}>
				<Text color="#9fb8e8">› </Text>
				<Text color={isPlaceholder ? '#a3a6ad' : '#f1f2f4'}>{prompt}</Text>
				<Text color="#f1f2f4">▏</Text>
				<Text>{' '.repeat(inputPadding)}</Text>
			</Box>
			{showHint && <Text color="#d9b875">Enter a message before sending.</Text>}
			<Text dimColor>{'\n'}Enter to send  ·  Ctrl+C to quit</Text>
		</Box>
	);
};

render(<Cocoa />);

// Some terminal shells apply their command title just after the program starts.
// Set it once more after Ink has initialized the terminal.
setTimeout(() => setTerminalTitle('Cocoa'), 150);
