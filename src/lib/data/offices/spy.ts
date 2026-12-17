import type { OfficeData } from '#lib/models/cards';

export default {
	title: { ca: 'Espia', en: 'Spy' },
	capabilities: [
		{
			title: { ca: 'Ulls del regne', en: 'Eyes of the Kingdom' },
			type: 'constant',
			effects: {
				ca: 'Reparteixes la {intrigue-label} produida pel regne.',
				en: 'You distribute the {intrigue-label} produced by the kingdom.'
			}
		},
		{
			title: { ca: 'Contraespionatge', en: 'Counter-espionage' },
			type: 'constant',
			effects: {
				ca: "La teva {vigilance} s'oposa a qualsevol {plot} dirigit a jugadors del teu regne (no només els dirigits contra tu). A més, et permet intentar detectar {plots} dirigits contra altres {kingdoms} o els seus membres.",
				en: 'Your {vigilance} opposes any {plot} targeting players in your kingdom (not only those targeting you). In addition, it lets you attempt to detect {plots} targeting other {kingdoms} or their members.'
			}
		},
		{
			title: { ca: 'Maquinacions', en: 'Machinations' },
			type: 'action',
			cost: { intrigue: 1 },
			effects: { ca: 'Guanyar una {tactic}.', en: 'Gain a {tactic}.' }
		}
	]
} satisfies OfficeData;
