// Vitrina 3D: productos fotografiados en la sesión de fotos, con sus caras como textura.
//
// KARDENSA es un producto ficticio del laboratorio ficticio Bioandes (prototipo académico).
// No se agregan indicaciones, estudios ni afirmaciones que no estén en su empaque de demostración.
import type { ImageSourcePropType } from 'react-native';
import type { BoxTextures } from '@/components/PhotoBox3D';
import { KARDENSA_INFO, vitrinaCards, type VitrinaMode } from './kardensa-info';
import { productById } from './mock';

export { vitrinaCards };
export type { InfoRow, VitrinaCard, VitrinaMode, VitrinaNames } from './kardensa-info';


const tex = (_m: VitrinaMode): BoxTextures => ({
    front: require('../../assets/kardensa/ficticio-front.jpg'),
    right: require('../../assets/kardensa/ficticio-right.jpg'),
    back: require('../../assets/kardensa/ficticio-back.jpg'),
    left: require('../../assets/kardensa/ficticio-left.jpg'),
    top: require('../../assets/kardensa/ficticio-top.jpg'),
    bottom: require('../../assets/kardensa/ficticio-bottom.jpg'),
  });

export const KARDENSA = {
  ...KARDENSA_INFO,
  textures: { ficticio: tex('ficticio') } as Record<VitrinaMode, BoxTextures>,
  thumb: require('../../assets/kardensa/ficticio-front.jpg') as ImageSourcePropType,
  thumbFicticio: require('../../assets/kardensa/ficticio-front.jpg') as ImageSourcePropType,
};

// El producto del catálogo usa las mismas fotos (ficha, visor 3D, presentación, tarjetas)
const cor = productById(KARDENSA.id);
if (cor) cor.photo = { textures: KARDENSA.textures.ficticio, dims: KARDENSA.dims, vitrina: '/vitrina/cor' };
