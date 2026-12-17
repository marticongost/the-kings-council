import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
	locale: (param) => (param === 'ca' || param === 'en' ? param : undefined)
});
