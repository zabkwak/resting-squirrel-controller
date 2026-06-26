module.exports = {
	diff: true,
	extension: ['ts'],
	package: './package.json',
	reporter: 'spec',
	slow: '75',
	timeout: '5000',
	spec: ['./src/__tests__/*.test.ts', './src/**/__tests__/**/*.test.ts', './__tests__/**/*.test.ts'],
	require: ['ts-node/register'],
	exit: true,
	file: './__tests__/lifecycle.ts',
};
