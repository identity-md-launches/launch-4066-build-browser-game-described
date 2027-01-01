// Who speaks, and when. Lessons come up at the moment they are of use, once
// each, in the names of the buttons the player is holding. The opening ones stay
// until they are done. News can interrupt a lesson; a lesson cannot interrupt news.
import type { Action, InputState, Kit } from '../platform/kit/types';

export type Lesson = 'jump' | 'wing' | 'hook' | 'glide' | 'magpie' | 'skim' | 'arc' | 'surge' | 'shrike' | 'winch';

const KEYS: Record<Action, string> = { primary: 'left click', secondary: 'right click', jump: 'Space', dash: 'Shift', use: 'E' };
const PAD: Record<Action, string> = { primary: 'right trigger', secondary: 'left trigger', jump: 'A', dash: 'B', use: 'X' };
const TOUCH: Record<Action, string> = { primary: 'Grapple', secondary: 'Flash', jump: 'Jump', dash: 'Boost', use: 'Crank' };

export class Coach {
  private taught = new Set<Lesson>();
  private device: InputState['device'] = 'keyboard';
  private busy = 0;
  private weight = 0;
  private again = 0;
  private open: Lesson | null = null;

  constructor(private kit: Kit) {}

  reset(): void {
    this.taught.clear();
    this.busy = 0;
    this.weight = 0;
    this.open = null;
  }

  /** The name of an action's button on the device in hand. */
  key(action: Action): string {
    return this.device === 'touch' ? TOUCH[action] : this.device === 'gamepad' ? PAD[action] : KEYS[action];
  }

  /** News of the run. Heavier news replaces lighter; equal weight replaces too. */
  say(text: string, seconds: number, weight = 1): void {
    if (this.busy > 0 && weight < this.weight) return;
    this.kit.hud.say(text, seconds);
    this.busy = seconds;
    this.weight = weight;
  }

  /** Shows a lesson once. A sticky one comes back until `done` is called for it. */
  teach(lesson: Lesson, sticky = false): boolean {
    if (this.taught.has(lesson) || (this.busy > 0.4 && this.weight > 0)) return false;
    if (this.busy > 0.4 && !sticky && this.open !== null) return false;
    this.taught.add(lesson);
    this.open = sticky ? lesson : null;
    this.show(lesson);
    return true;
  }

  /** She has done what a lesson asked. */
  done(lesson: Lesson): void {
    this.taught.add(lesson);
    if (this.open !== lesson) return;
    this.open = null;
    this.busy = 0;
    this.kit.hud.say('', 0.1);
  }

  update(dt: number, device: InputState['device']): void {
    this.device = device;
    this.busy = Math.max(0, this.busy - dt);
    this.again -= dt;
    if (this.open && this.busy <= 0 && this.again <= 0) this.show(this.open);
  }

  private show(lesson: Lesson): void {
    this.again = 9;
    this.say(this.words(lesson), 7, 0);
  }

  private words(lesson: Lesson): string {
    const k = (action: Action) => this.key(action);
    switch (lesson) {
      case 'jump': return `Run to the edge of the roof and press ${k('jump')} to leap off.`;
      case 'wing': return `Now press ${k('jump')} again, in the air, to open your wing.`;
      case 'hook': return `See the turning ring on a ledge? Press ${k('primary')} to throw a line to it.`;
      case 'glide': return 'Look down to dive and gain speed, then look up to climb.';
      case 'magpie': return `A Magpie with a torch. Blind him with ${k('secondary')}, or drop on him from above.`;
      case 'skim': return 'Glide close past a spark balloon without touching it. A skim fills Static and your battery.';
      case 'arc': return `Static is full. Press ${k('secondary')} for an arc that drops everyone near you.`;
      case 'surge': return `Press ${k('dash')} as the needle crosses the bright band to surge. Miss, and they hear it.`;
      case 'shrike': return `A Shrike. When its lamp flickers it is about to dive: ${k('dash')} dodges, ${k('secondary')} blinds.`;
      default: return `Hold ${k('use')} at each winch to free a cable. When the red ring closes, get out of it.`;
    }
  }
}
