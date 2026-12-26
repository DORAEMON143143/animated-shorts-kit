// 06_set_prev set: the MARVEL night-city avenue (real textures + reflections) — draft, NOT yet in library.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, MarvelCity, type Mats} from '../../engine/kits/marvel/nightcity';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f}) => <MarvelCity m={d} f={f} />;
export const SetAfter: React.FC<P> = () => null;
