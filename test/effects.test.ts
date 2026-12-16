import { describe, expect, it } from 'vitest';
import { parse } from '#lib/models/effects';

describe('input marks', () => {
	it('parses `{input …}` as an ephemeral mark', () => {
		expect(parse('{input check}')).toEqual([{ type: 'input', format: 'check', permanent: false }]);
	});

	it('parses `{perm-input …}` as a permanent mark', () => {
		expect(parse('{perm-input check}')).toEqual([
			{ type: 'input', format: 'check', permanent: true }
		]);
	});

	it('keeps the tally counts of a permanent mark', () => {
		expect(parse('{perm-input tally 3,2}')).toEqual([
			{ type: 'input', format: 'tally', counts: [3, 2], permanent: true }
		]);
	});

	it('reports an invalid format of a permanent mark', () => {
		const [chunk] = parse('{perm-input bogus}');
		expect(chunk.type).toBe('invalid');
	});
});
