import type { AccessAdapter, AccessEventInput } from './adapter';
export class SimulatorAdapter implements AccessAdapter {
  async enableUser(_deviceId: number, _biometricUserId: number) { return; }
  async disableUser(_deviceId: number, _biometricUserId: number) { return; }
  async parseEvent(request: Request): Promise<AccessEventInput> { const body = await request.json() as { deviceSerial?: string; biometricUserId?: number; occurredAt?: string }; if (!body.deviceSerial || !Number.isInteger(body.biometricUserId)) throw new Error('Invalid simulator event'); return { deviceSerial: body.deviceSerial, biometricUserId: Number(body.biometricUserId), occurredAt: body.occurredAt ? new Date(body.occurredAt) : new Date() }; }
}
