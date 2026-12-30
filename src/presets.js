import { combineRgb } from '@companion-module/base'
import { getChannelChoices, CHOICES_REC_TIME } from './constants.js'

const white = combineRgb(255, 255, 255)
const black = combineRgb(0, 0, 0)
const red = combineRgb(200, 0, 0)
const darkRed = combineRgb(60, 0, 0)

export function getPresets(self) {
	const presets = {}
	const structure = []
	const add = (id, category, preset) => {
		presets[id] = preset
		let section = structure.find((s) => s.name === category)
		if (!section) {
			section = { id: category.toLowerCase().replaceAll(' ', '_'), name: category, definitions: [] }
			structure.push(section)
		}
		section.definitions.push(id)
	}
	const channels = getChannelChoices(self.config.channels || 4)

	for (const ch of channels) {
		const id = ch.id
		const n = Number(id) + 1

		// --- Toggle record ---------------------------------------------------
		// Stopped: black with "READY". Recording: the feedback flips it red and
		// swaps the text to the live elapsed timecode.
		add(`toggle_${id}`, 'Record Toggle', {
			type: 'simple',
			name: `Toggle Record ${ch.label}`,
			style: {
				text: `${ch.label}\\nREADY`,
				size: 14,
				color: white,
				bgcolor: black,
			},
			steps: [
				{
					down: [{ actionId: 'rec_toggle', options: { ch: id, recname: '' } }],
					up: [],
				},
			],
			feedbacks: [
				{
					feedbackId: 'recording',
					options: { ch: id },
					style: {
						bgcolor: red,
						color: white,
						text: `${ch.label}\\n● $(${self.label}:ch${n}_time_elapsed)`,
					},
				},
			],
		})

		// --- Elapsed time display (turns red while recording) ----------------
		add(`time_${id}`, 'Record Time', {
			type: 'simple',
			name: `Rec Time ${ch.label}`,
			style: {
				text: `${ch.label}\\n$(${self.label}:ch${n}_time_elapsed)`,
				size: 14,
				color: white,
				bgcolor: black,
			},
			steps: [{ down: [], up: [] }],
			feedbacks: [
				{
					feedbackId: 'recording',
					options: { ch: id },
					style: { bgcolor: darkRed, color: white },
				},
			],
		})

		// --- Discrete Start / Stop / Split / Mark ----------------------------
		add(
			`start_${id}`,
			'Recording Start',
			simpleButton(`Rec Start ${ch.label}`, [{ actionId: 'rec_start', options: { ch: id, recname: '' } }]),
		)
		presets[`start_${id}`].feedbacks = [
			{ feedbackId: 'recording', options: { ch: id }, style: { bgcolor: red, color: white } },
		]

		add(
			`stop_${id}`,
			'Recording Stop',
			simpleButton(`Rec Stop ${ch.label}`, [{ actionId: 'rec_stop', options: { ch: id } }]),
		)

		add(
			`split_${id}`,
			'Recording Split',
			simpleButton(`Rec Split ${ch.label}`, [{ actionId: 'rec_split', options: { ch: id } }]),
		)

		add(
			`mark_${id}`,
			'Recording Mark',
			simpleButton(`Rec Mark ${ch.label}`, [{ actionId: 'rec_mark', options: { ch: id } }]),
		)

		// --- Add time presets ------------------------------------------------
		for (const t of CHOICES_REC_TIME) {
			add(
				`addtime_${id}_${t.id}`,
				'Recording Add Time',
				simpleButton(`${ch.label}\\n+${t.label}`, [{ actionId: 'rec_time', options: { ch: id, time: Number(t.id) } }]),
			)
		}
	}

	return { structure, presets }
}

function simpleButton(text, downActions) {
	return {
		type: 'simple',
		name: text.replace('\\n', ' '),
		style: {
			text,
			size: 14,
			color: white,
			bgcolor: black,
		},
		steps: [
			{
				down: downActions,
				up: [],
			},
		],
		feedbacks: [],
	}
}
