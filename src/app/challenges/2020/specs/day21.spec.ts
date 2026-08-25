import { year2020day21 } from '../day21';

describe('2020 day21', () => {
  let instance: year2020day21;

  beforeEach(() => {
    // Arrange
    instance = new year2020day21();
    instance.input = [
      'mxmxvkd kfcds sqjhc nhms (contains dairy, fish)',
      'trh fvjkl sbzzf mxmxvkd (contains dairy)',
      'sqjhc fvjkl (contains soy)',
      'sqjhc mxmxvkd sbzzf (contains fish)',
    ];
    instance.preChallenge();
  });

  describe('part1', () => {
    it('counts appearances of ingredients that cannot contain any allergen', () => {
      // Act
      const result = instance.part1();

      // Assert
      expect(result).toBe('Number of safe ingredients: 5');
    });
  });

  describe('part2', () => {
    it('produces the canonical dangerous ingredient list sorted by allergen', () => {
      // Act
      const result = instance.part2();

      // Assert
      expect(result).toBe('Dangerous ingredients: mxmxvkd,sqjhc,fvjkl');
    });
  });
});
