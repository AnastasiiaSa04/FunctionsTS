export type CompareStrings = (a: string, b: string) => boolean;

export const areStringsEqual: CompareStrings = (s1, s2) => s1 === s2;
