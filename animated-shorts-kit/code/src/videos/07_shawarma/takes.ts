// 07_shawarma camera: one key per beat — wide tired avenue, the idea, the walk, the silent feast, the sign, the sting.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  sign: [[-1.25, 3.6, 4.2], 4.2],          // the SHAWARMA neon over the shopfront
  stark: [[6.25, 14, 1.5], 12],             // the STARK tower with rooftop neon
};
const SIX = ['ironman', 'captain', 'thor', 'hulk', 'groot', 'spiderman'];

export const TAKES: Take[] = [
  {name: 'hook', why: 'wet neon avenue wide: six exhausted heroes just saved the city', keys: [
    K(R.hook, SIX, 'FS', 14, 12, 50, {settle: [0.05, 0.4], push: 1.15})]},
  {name: 'eat', why: 'Iron Man MCU: "...was eat"', keys: [
    K(R.eat, 'ironman', 'MCU', 8, 6, 38, {push: 1.05})]},
  {name: 'wreck', why: 'the wrecked block: heads down, towers behind', keys: [
    K(R.wreck, SIX, 'FS', -14, 12, 46, {settle: [0.05, 0.35]})]},
  {name: 'tony', why: 'the idea hits: arc reactor push-in on the eureka', keys: [
    K(R.tony, 'ironman', 'MCU', -8, 6, 40, {sy: -0.07})]},
  {name: 'walk', why: "four of them already crossing the wet street — camera tracks with the walkers", keys: [
    K(R.walk, ['ironman', 'captain', 'thor'], 'MS', 196, 6, 46)]},
  {name: 'silent', why: 'the silent feast: two-shot at the shop glass, nobody talks', keys: [
    K(R.silent, ['hulk', 'thor'], 'MS', 8, 8, 40, {settle: [0.05, 0.35]})]},
  {name: 'wanted', why: 'the world wanted in: wide on the six in front of the shop', keys: [
    K(R.wanted, SIX, 'FS', -12, 10, 50, {settle: [0.05, 0.35]})]},
  {name: 'yousee', why: '"You see" analogy: Groot MCU pointing at you', keys: [
    K(R.yousee, 'groot', 'MCU', 10, 6, 38, {push: 1.05})]},
  {name: 'boom', why: 'the neon sign reads over their heads; sales through the roof', keys: [
    K(R.boom, SIX, 'FS', 8, 4, 48, {settle: [0.05, 0.3]})]},
  {name: 'eighty', why: 'Iron Man presents the number', keys: [
    K(R.eighty, 'ironman', 'MCU', -8, 5, 38, {push: 1.05})]},
  {name: 'dayafter', why: 'the twist: shot the day after the premiere', keys: [
    K(R.dayafter, 'thor', 'MS', -6, 6, 38, {push: 1.04})]},
  {name: 'beard', why: "Cap's hand over the jaw — MCU on the man hiding a beard", keys: [
    K(R.beard, 'captain', 'MCU', 8, 5, 38, {push: 1.06})]},
  {name: 'sting', why: 'everyone poses under the STARK tower neon', keys: [
    K(R.sting, SIX, 'FS', 12, 12, 46, {settle: [0.05, 0.4]})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
