// 05_marvel_prev camera: a wide line-up, one MCU per hero, then everyone poses.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {name: 'lineup', why: 'the six heroes line up on the sidewalk', keys: [
    K(R.lineup, ['ironman', 'captain', 'thor', 'hulk', 'groot', 'spiderman'], 'FS', 0, 12, 46, {settle: [0.05, 0.4]})]},
  {name: 'ironman', why: 'Iron Man: red/gold armour, arc reactor, glowing eyes', keys: [
    K(R.ironman, 'ironman', 'MCU', 8, 6, 38, {push: 1.05})]},
  {name: 'spiderman', why: 'Spider-Man: web print + big lenses', keys: [
    K(R.spiderman, 'spiderman', 'MCU', -8, 6, 38, {push: 1.05})]},
  {name: 'hulk', why: 'Hulk: green, huge, torn shorts', keys: [
    K(R.hulk, 'hulk', 'MS', 6, 8, 40, {push: 1.04})]},
  {name: 'thor', why: 'Thor: long blond hair, beard, cape, armour discs', keys: [
    K(R.thor, 'thor', 'MS', -6, 6, 38, {push: 1.04})]},
  {name: 'groot', why: 'Groot: bark, moss, wooden frame', keys: [
    K(R.groot, 'groot', 'MS', 10, 6, 38, {push: 1.04})]},
  {name: 'captain', why: 'Captain America: cowl with the A, star, stripes', keys: [
    K(R.captain, 'captain', 'MCU', -8, 5, 38, {push: 1.05})]},
  {name: 'group', why: 'everyone poses together', keys: [
    K(R.group, ['hulk', 'thor', 'ironman', 'captain', 'groot', 'spiderman'], 'FS', 0, 12, 46, {settle: [0.05, 0.4]})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
