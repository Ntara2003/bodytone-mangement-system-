export type AccessEventInput = { deviceSerial: string; biometricUserId: number; occurredAt: Date };
export type AccessAdapter = { enableUser(deviceId: number, biometricUserId: number): Promise<void>; disableUser(deviceId: number, biometricUserId: number): Promise<void>; parseEvent(request: Request): Promise<AccessEventInput> };
