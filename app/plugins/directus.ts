import { createDirectus, rest, staticToken, readItem, readItems } from '@directus/sdk';

export default defineNuxtPlugin(() => {
	const token = useRuntimeConfig().public.dontDoThisInProductionToken || useRuntimeConfig().directusServerToken;

	const directus = createDirectus(`${useRuntimeConfig().public.directusUrl}`, {
		globals: {
			fetch: $fetch,
		},
	})
		.with(rest())
		.with(staticToken(token));

	return {
		provide: {
			directus,
			readItemWithVersionFallbackToMain,
			readItemsWithVersionFallbackToMain,
		},
	};

	async function readItemWithVersionFallbackToMain(
		collection: string,
		item: string | number,
		query: Record<string, unknown>,
		version: string | undefined,
	) {
		if (!version || version === 'main' || version === 'published') {
			return await directus.request(readItem(collection, item, query));
		}

		try {
			return await directus.request(
				readItem(collection, item, {
					...query,
					version: version,
				}),
			);
		} catch {
			return await directus.request(readItem(collection, item, query));
		}
	}

	async function readItemsWithVersionFallbackToMain(
		collection: string,
		query: Record<string, unknown>,
		version: string | undefined,
	) {
		if (!version || version === 'main' || version === 'published') {
			return await directus.request(readItems(collection, query));
		}

		try {
			return await directus.request(
				readItems(collection, {
					...query,
					version: version,
				}),
			);
		} catch {
			return await directus.request(readItems(collection, query));
		}
	}
});
