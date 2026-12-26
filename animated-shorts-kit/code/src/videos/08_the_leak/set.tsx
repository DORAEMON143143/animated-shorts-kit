// 08_the_leak set: five worlds — the wet neon night avenue (hook / fire), the studio boardroom, the archive
// bay, the comic-con hall (interiors by shot), and the golden-dusk premiere street with the red carpet.
// The night avenue is the library MarvelCity (07's set, unchanged); the golden-dusk sky + premiere dressing
// and the viral view counters mount only on their shots.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, MarvelCity, type Mats} from '../../engine/kits/marvel/nightcity';
import {Boardroom, GreenlitPop, ArchiveBay, ConHall, PremiereDressing, Counters} from '../../engine/kits/marvel/leakworld';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '08_the_leak/narration.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const BOARD_SHOTS = ['hero', 'boss', 'phones', 'caves'];
export const SetBefore: React.FC<P> = ({d, f, st}) => {
  const n = shotAt(f).name;
  if (BOARD_SHOTS.includes(n)) return (<>
    <Boardroom />{n === 'caves' && <GreenlitPop f={f} />}</>);
  if (n === 'shelf') return <ArchiveBay />;
  if (n === 'con' || n === 'who') return <ConHall />;
  const golden = n === 'opens' || n === 'yousee' || n === 'confess' || n === 'sting';
  return (<>
    <MarvelCity m={d} golden={golden} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    {golden ? <PremiereDressing f={f} /> : <Counters f={f} />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
