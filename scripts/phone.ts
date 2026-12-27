/** A 10-digit phone number, whatever separates the digit groups: "NNN-NNN-NNNN", "(NNN) NNN -- NNNN". */
export const PHONE = String.raw`(?:\+?1[^\w\n]{1,3})?\(?(?<!\d)\d{3}[^\w\n]{0,5}\d{3}[^\w\n]{0,5}\d{4}(?!\d)`;
