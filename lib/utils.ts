const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaNumber(num: number | string): string {
    const formatted = typeof num === "number" ? num.toLocaleString("en-US") : num;
    return formatted.replace(/\d/g, (d) => bnDigits[Number(d)]);
}

const unitMap: Record<string, string> = {
    kg: "প্রতি কেজি",
    liter: "প্রতি লিটার",
    dozen: "প্রতি ডজন",
    piece: "প্রতি পিস",
    pcs: "প্রতি পিস",
};

export function formatUnitBn(unit: string): string {
    return unitMap[unit.toLowerCase()] || `প্রতি ${unit}`;
}

export function getBanglaDate(): string {
    return new Date().toLocaleDateString("bn-BD", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}