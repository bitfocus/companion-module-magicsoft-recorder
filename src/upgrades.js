// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port was text
	(_context, { config }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (config && typeof config.port !== 'number') {
			const port = parseInt(config.port)
			config.port = port >= 1 && port <= 65535 ? port : 8045
			result.updatedConfig = config
		}
		return result
	},
]
