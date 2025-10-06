import { randomUUID } from 'crypto';
export default function generateCustomUUID() {
    const uuid = randomUUID();
    const timestamp = Math.floor(Date.now() / 1000);
    return `${uuid}-${timestamp}`;
}
