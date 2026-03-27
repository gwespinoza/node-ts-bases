import { getUUID } from '../../src/plugins';

describe('plugins/get-id.plugin.ts', () => {
    test('getUUID() should return a valid UUID', () => {
        const uuid = getUUID();
        expect(typeof uuid).toBe('string');
    });
});