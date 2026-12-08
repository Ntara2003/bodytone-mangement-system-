import {requireUser} from '@/lib/auth';
export default async function Staff(){await requireUser('owner');return <><h1 className="text-3xl font-black mb-3">Staff management</h1><div className="panel p-6 muted">Owner-only staff creation and deactivation will be implemented in the staff management pass.</div></>}
