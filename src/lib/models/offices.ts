export const officeTypes = [
	'king',
	'chancellor',
	'marshal',
	'treasurer',
	'bishop',
	'spy',
	'jester'
] as const;

export type OfficeType = (typeof officeTypes)[number];

const names: Record<OfficeType, string> = {
	king: 'Rei',
	chancellor: 'Canceller',
	marshal: 'Comandant',
	treasurer: 'Tresorer',
	bishop: 'Bisbe',
	spy: 'Espia',
	jester: 'Bufó'
};

export function getOfficeName(type: OfficeType): string {
	return names[type];
}
