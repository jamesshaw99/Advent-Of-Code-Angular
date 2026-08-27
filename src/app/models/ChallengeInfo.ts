import { ChallengeDescription } from './ChallengeDescription';

export class ChallengeInfo implements ChallengeDescription {
    title: string;
    part1Description: string;
    part2Description: string;

    constructor(
      title = 'No data found',
      part1Description = '',
      part2Description = ''
    ) {
      this.title = title;
      this.part1Description = part1Description;
      this.part2Description = part2Description;
    }
  }
