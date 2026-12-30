import { CHOICES_ENCODER, CHOICES_VIDEO_MODE, getChannelChoices } from './constants.js'
import { getChannelStatus } from './api.js'

export function getActions(self) {
	const channelChoices = getChannelChoices(self.config.channels || 4)

	const channelOption = {
		type: 'dropdown',
		id: 'ch',
		label: 'Channel',
		default: '0',
		choices: channelChoices,
		// Existing buttons can use a channel above the configured count
		allowInvalidValues: true,
	}

	return {
		rec_start: {
			name: 'Recording: Start',
			options: [
				channelOption,
				{
					type: 'textinput',
					id: 'recname',
					label: 'Recording Name',
					default: '',
					useVariables: true,
				},
			],
			callback: async (action) => {
				const recname = action.options.recname || ''
				await self.sendCommand('recording/rec', { channel: action.options.ch, recname })
			},
		},

		rec_stop: {
			name: 'Recording: Stop',
			options: [channelOption],
			callback: async (action) => {
				await self.sendCommand('recording/stop', { channel: action.options.ch })
			},
		},

		rec_toggle: {
			name: 'Recording: Toggle (Start/Stop)',
			description:
				'Starts recording if the channel is idle, stops it if it is already recording. ' +
				'Asks the Recorder for the channel status first, and does nothing if it does not answer.',
			options: [
				channelOption,
				{
					type: 'textinput',
					id: 'recname',
					label: 'Recording Name (used when starting)',
					default: '',
					useVariables: true,
				},
			],
			callback: async (action) => {
				const ch = action.options.ch
				// Always ask: the polled status can be out of date
				const status = await getChannelStatus(self, ch)
				if (status?.recording === undefined) {
					self.log('error', `Toggle skipped: could not read the status of CH ${Number(ch) + 1}`)
					return
				}

				if (status.recording) {
					await self.sendCommand('recording/stop', { channel: ch })
				} else {
					const recname = action.options.recname || ''
					await self.sendCommand('recording/rec', { channel: ch, recname })
				}
			},
		},

		rec_split: {
			name: 'Recording: Split',
			options: [channelOption],
			callback: async (action) => {
				await self.sendCommand('recording/split', { channel: action.options.ch })
			},
		},

		rec_mark: {
			name: 'Recording: Mark',
			options: [channelOption],
			callback: async (action) => {
				await self.sendCommand('recording/mark', { channel: action.options.ch })
			},
		},

		rec_time: {
			name: 'Recording: Add Time',
			options: [
				channelOption,
				{
					type: 'number',
					id: 'time',
					label: 'Time to add (seconds)',
					min: 0,
					max: 86400,
					default: 10,
					required: true,
				},
			],
			callback: async (action) => {
				await self.sendCommand('recording/time/add', {
					channel: action.options.ch,
					time: action.options.time,
				})
			},
		},

		rec_preset: {
			name: 'Recording: Set Preset',
			options: [
				channelOption,
				{
					type: 'dropdown',
					id: 'encoder',
					label: 'Encoder',
					default: '0',
					choices: CHOICES_ENCODER,
				},
				{
					type: 'dropdown',
					id: 'video_mode',
					label: 'Video Mode',
					default: '-1',
					choices: CHOICES_VIDEO_MODE,
				},
				{
					type: 'number',
					id: 'preset',
					label: 'Preset Index',
					min: 0,
					max: 100,
					default: 0,
					required: true,
					tooltip: 'Index into the channel presets array (see the recording/status response).',
				},
			],
			callback: async (action) => {
				await self.sendCommand('recording/preset', {
					channel: action.options.ch,
					encoder: action.options.encoder,
					videomode: action.options.video_mode,
					preset: action.options.preset,
				})
			},
		},

		videohub_change: {
			name: 'Video Hub: Change Channel',
			options: [
				{
					type: 'number',
					id: 'index',
					label: 'Video Hub Channel Index',
					min: 0,
					max: 100,
					default: 0,
					required: true,
					tooltip: 'Index into the video_hub_channels array (see the recording/status response).',
				},
			],
			callback: async (action) => {
				await self.sendCommand('videohub/change', { index: action.options.index })
			},
		},
	}
}
