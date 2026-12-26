export const SCOPE: string;
export const SLUGS: string[];
export function platformPackageName(slug: string): string;
export function executableName(platform: string): string;
export function slugFor(platform: string, arch: string): string | undefined;
