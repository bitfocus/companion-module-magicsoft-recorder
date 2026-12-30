import { CHOICES_VIDEO_MODE } from './constants.js'

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port was text, and the Recording Preset presets saved the label of the video mode instead of its id
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (config && typeof config.port !== 'number') {
			const port = parseInt(config.port)
			config.port = port >= 1 && port <= 65535 ? port : 8045
			result.updatedConfig = config
		}
		for (const action of actions) {
			if (action.actionId !== 'rec_preset') continue
			const videoMode = action.options.video_mode
			const choice = CHOICES_VIDEO_MODE.find(({ label }) => label === videoMode?.value)
			if (!choice || videoMode.isExpression) continue
			videoMode.value = choice.id
			result.updatedActions.push(action)
		}
		return result
	},
]
