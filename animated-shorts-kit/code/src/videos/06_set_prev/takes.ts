// 06_set_prev camera: wide avenue line-up, one MCU per hero (set dressing behind), everyone poses on the wet asphalt.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'avenue', why: 'wide down the neon avenue: heroes on the wet sidewalk, STARK tower + reflections', keys: [
    K(R.avenue, ['ironman', 'captain', 'thor', 'hulk', 'groot', 'spiderman'], 'FS', 0, 22, 55, {settle: [0.05, 0.4]})]},
  {name: 'ironman', why: 'Iron Man under the neon; wet-asphalt streak behind', keys: [
    K(R.ironman, 'ironman', 'MCU', 8, 6, 38, {push: 1.05})]},
  {name: 'spiderman', why: 'Spider-Man by the lit display glass', keys: [
    K(R.spiderman, 'spiderman', 'MCU', -8, 6, 38, {push: 1.05})]},
  {name: 'hulk', why: 'Hulk: green against blue night + lamp pool', keys: [
    K(R.hulk, 'hulk', 'MS', 6, 8, 40, {push: 1.04})]},
  {name: 'thor', why: 'Thor: cape swaths against the neon', keys: [
    K(R.thor, 'thor', 'MS', -6, 6, 38, {push: 1.04})]},
  {name: 'groot', why: 'Groot: bark under the street lamp', keys: [
    K(R.groot, 'groot', 'MS', 10, 6, 38, {push: 1.04})]},
  {name: 'captain', why: 'Captain America: cowl + A lit by the shop glow', keys: [
    K(R.captain, 'captain', 'MCU', -8, 5, 38, {push: 1.05})]},
  {name: 'group', why: 'everyone poses, reflections streak the wet street', keys: [
    K(R.group, ['hulk', 'thor', 'ironman', 'captain', 'groot', 'spiderman'], 'FS', 0, 12, 46, {settle: [0.05, 0.4]})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
