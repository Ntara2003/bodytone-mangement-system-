import {requireUser} from '@/lib/auth';
export default async function Reports(){await requireUser('owner');return <><h1 className="text-3xl font-black mb-3">Reports</h1><div className="panel p-6 muted">Owner-only financial and membership reports will be implemented in the reporting pass.</div></>}
