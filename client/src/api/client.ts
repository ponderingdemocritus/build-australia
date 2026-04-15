import { client } from './generated/client.gen';

const baseUrl = typeof window === 'undefined' ? 'http://localhost:3000/api' : '/api';

client.setConfig({ baseUrl });

export { client };
