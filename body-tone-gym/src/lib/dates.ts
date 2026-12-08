export const TZ = 'Africa/Johannesburg';
export function todayISO(now = new Date()): string { return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now); }
export function addDaysISO(date: string, days: number): string { const d = new Date(`${date}T12:00:00+02:00`); d.setDate(d.getDate() + days); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function nowISO(): string { return new Date().toISOString(); }
