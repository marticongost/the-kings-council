export type TemplateSegment =
	{ type: 'text'; value: string } | { type: 'placeholder'; name: string };

/** Splits a template into text and `%(name)` placeholder segments. */
export function parseTemplate(template: string): Array<TemplateSegment> {
	const result: Array<TemplateSegment> = [];
	const regex = /%\((\w+)\)/g;
	let lastIndex = 0;
	let match: RegExpExecArray | null;

	while ((match = regex.exec(template)) !== null) {
		if (match.index > lastIndex) {
			result.push({ type: 'text', value: template.slice(lastIndex, match.index) });
		}
		result.push({ type: 'placeholder', name: match[1] });
		lastIndex = regex.lastIndex;
	}

	if (lastIndex < template.length) {
		result.push({ type: 'text', value: template.slice(lastIndex) });
	}

	return result;
}
