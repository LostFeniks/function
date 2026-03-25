const sortHeroes = require('../sortHeroes');

describe('sortHeroes', () => {
    test('should sort heroes by health in descending order', () => {
        const heroes = [
            { name: 'маг', health: 90 },
            { name: 'лучник', health: 30 },
            { name: 'мечник', health: 50 },
        ];

        const result = sortHeroes(heroes);

        expect(result).toEqual([
            { name: 'маг', health: 90 },
            { name: 'мечник', health: 50 },
            { name: 'лучник', health: 30 },
        ]);
    });

    test('should not mutate original array', () => {
        const heroes = [
            { name: 'маг', health: 90 },
            { name: 'лучник', health: 30 },
        ];

        sortHeroes(heroes);

        expect(heroes).toEqual([
            { name: 'маг', health: 90 },
            { name: 'лучник', health: 30 },
        ]);
    });

    test('should handle empty array', () => {
        const heroes = [];

        const result = sortHeroes(heroes);

        expect(result).toEqual([]);
    });
});