import { CARTOON_RIG } from './boyRigs';
import type { CharacterId, CharacterRigMeta } from './rigContracts';

export const BOY_RIG: CharacterRigMeta = {
  id: 'boy',
  label: 'Boy Rig (Aarav / Rohan)',
  subtitle: 'Front & Side views · Varsity / Gulmohar School Uniform + Rohan variant',
  badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  outfits: ['varsity', 'school_uniform'],
  pivotsFront: CARTOON_RIG.pivotsFront,
  pivotsSide: CARTOON_RIG.pivotsSide,
};

export const GIRL_RIG: CharacterRigMeta = {
  id: 'girl',
  label: 'Girl Rig (Ananya / Riya)',
  subtitle: 'Front, Side & Back views · Casual / Home / College / School Uniform',
  badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
  outfits: ['casual', 'home', 'college', 'school_uniform'],
  pivotsFront: { ...CARTOON_RIG.pivotsFront },
  pivotsSide: { ...CARTOON_RIG.pivotsSide },
};

export const MOM_RIG: CharacterRigMeta = {
  id: 'mom',
  label: 'Mom Rig (Sunita)',
  subtitle: 'Front, Side & Back views · Low bun, sindoor/bindi + Saree/Apron/Salwar',
  badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
  outfits: ['saree_blue', 'saree_apron', 'salwar_kurta'],
  pivotsFront: { ...CARTOON_RIG.pivotsFront },
  pivotsSide: { ...CARTOON_RIG.pivotsSide },
};

export const DAD_RIG: CharacterRigMeta = {
  id: 'dad',
  label: 'Papa Rig (Rajesh)',
  subtitle: 'Front & Side views · Kurta / Shirt, specs, moustache + Chai/Newspaper',
  badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  outfits: ['home_kurta', 'office_shirt'],
  pivotsFront: { ...CARTOON_RIG.pivotsFront },
  pivotsSide: { ...CARTOON_RIG.pivotsSide },
};

export const TEACHER_RIG: CharacterRigMeta = {
  id: 'teacher',
  label: 'Mishra Sir (Maths)',
  subtitle: 'Front & Side views · Crisp white shirt, specs, chalk hand',
  badgeColor: 'bg-slate-100 text-slate-700 border-slate-300',
  outfits: ['mishra_sir'],
  pivotsFront: { ...CARTOON_RIG.pivotsFront },
  pivotsSide: { ...CARTOON_RIG.pivotsSide },
};

export const CHARACTER_REGISTRY: Record<CharacterId, CharacterRigMeta> = {
  boy: BOY_RIG,
  girl: GIRL_RIG,
  mom: MOM_RIG,
  dad: DAD_RIG,
  teacher: TEACHER_RIG,
};
