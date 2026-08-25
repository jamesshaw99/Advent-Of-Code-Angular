import { year2021day8 } from "../day8";

describe('2021 day8', () => {
    let dayInstance: year2021day8;

    beforeEach(() => {
        // Arrange
        dayInstance = new year2021day8();

        dayInstance.input = ['be cfbegad cbdgef fgaecd cgeb fdcge agebfd fecdb fabcd edb | fdgacbe cefdb cefbgd gcbe',
            'edbfga begcd cbg gc gcadebf fbgde acbgfd abcde gfcbed gfec | fcgedb cgb dgebacf gc',
            'fgaebd cg bdaec gdafb agbcfd gdcbef bgcad gfac gcb cdgabef | cg cg fdcagb cbg',
            'fbegcd cbd adcefb dageb afcb bc aefdc ecdab fgdeca fcdbega | efabcd cedba gadfec cb',
            'aecbfdg fbg gf bafeg dbefa fcge gcbea fcaegb dgceab fcbdga | gecf egdcabf bgf bfgea',
            'fgeab ca afcebg bdacfeg cfaedg gcfdb baec bfadeg bafgc acf | gebdcfa ecba ca fadegcb',
            'dbcfg fgd bdegcaf fgec aegbdf ecdfab fbedc dacgb gdcebf gf | cefg dcbef fcge gbcadfe',
            'bdfegc cbegaf gecbf dfcage bdacg ed bedf ced adcbefg gebcd | ed bcgafe cdgba cbgef',
            'egadfb cdbfeg cegd fecab cgb gbdefca cg fgcdab egfdb bfceg | gbdfcae bgc cg cgb',
            'gcafb gcf dcaebfg ecagb gf abcdeg gaef cafbge fdbac fegbdc | fgae cfgab fg bagce'];
        dayInstance.preChallenge();
    });

    describe('part1', () => {
        it('counts easy-to-decode digits (1, 4, 7, 8) in the output values', () => {
            // Act
            const result = dayInstance.part1();

            // Assert
            expect(result).toBe('Count: 26');
        });
    });

    describe('part2', () => {
        it('decodes and sums all four-digit output values', () => {
            // Act
            const result = dayInstance.part2();

            // Assert
            expect(result).toBe('Sum of output values: 61229');
        });
    });
});
