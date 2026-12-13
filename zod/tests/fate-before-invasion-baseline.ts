// A checked death date before the June 1941 invasion (owner's ruling of 13 December 2026,
// pruzhany#314): exactly the optional, nullable Fate.before_invasion_death_date added to the
// prior baseline, as a year, month or day. The production schema adds the retained calendar
// refinement and the perished-only rule; these baseline objects have no refinements to preserve.
// Zod Defining schemas (https://zod.dev/api), read 13 December 2026: nullish permits absence and
// explicit null; .extend replaces a key and throws only on an object with refinements.
import { z } from 'zod/v4';
import * as frozen from './heading-item-baseline';
export * from './heading-item-baseline';

export const FateSchema = frozen.FateSchema.extend({
	before_invasion_death_date: z
		.string()
		.regex(/^\d{4}(-\d{2}(-\d{2})?)?$/)
		.nullish(),
});
export const SharedPersonSchema = frozen.SharedPersonSchema.extend({
	fate: FateSchema.nullish(),
});
export const SharedRecordSchema = frozen.SharedRecordSchema.extend({
	persons: z.array(SharedPersonSchema),
});
export const SiteArchiveSchema = frozen.SiteArchiveSchema.extend({
	shared_record: SharedRecordSchema,
});
