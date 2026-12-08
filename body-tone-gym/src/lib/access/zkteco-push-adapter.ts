import type { AccessAdapter, AccessEventInput } from './adapter';
/** ZKTeco ADMS protocol boundary. Real device firmware variants differ; validate against the exact terminal before production. */
export class ZktecoPushAdapter implements AccessAdapter {
  async enableUser(_deviceId: number, _biometricUserId: number): Promise<void> { throw new Error('ZKTeco user provisioning is not implemented for real hardware yet.'); }
  async disableUser(_deviceId: number, _biometricUserId: number): Promise<void> { throw new Error('ZKTeco user provisioning is not implemented for real hardware yet.'); }
  async parseEvent(request: Request): Promise<AccessEventInput> {
    const url = new URL(request.url); const serial = url.searchParams.get('SN') ?? request.headers.get('x-device-serial');
    const raw = await request.text(); const lines = raw.split(/\r?\n/).filter(Boolean); const line = lines.find(x => x.startsWith('ATTLOG')) ?? lines[0];
    if (!serial || !line) throw new Error('Missing device serial or attendance payload');
    // Common ADMS attendance line: PIN\tYYYY-MM-DD HH:mm:ss\t...; PIN maps to biometricUserId.
    const fields = line.replace(/^ATTLOG\s*/, '').split('\t'); const userId = Number(fields[0]); const time = new Date((fields[1] ?? '').replace(' ', 'T') + '+02:00');
    if (!Number.isInteger(userId) || !Number.isFinite(time.getTime())) throw new Error('Unsupported ZKTeco attendance payload format');
    return { deviceSerial: serial, biometricUserId: userId, occurredAt: time };
  }
}
