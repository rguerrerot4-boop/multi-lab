// Caja de SOLDEVA ficticia: sus seis caras.
// Producto ficticio del laboratorio ficticio Bioandes (prototipo académico).
import type { ImageSourcePropType } from 'react-native';
import type { BoxTextures } from '@/components/PhotoBox3D';
import type { VitrinaMode } from './kardensa-info';
import { SOLDEVA_INFO } from './soldeva-info';
import { productById } from './mock';
import { packColors } from '@/theme';

const tex = (_m: VitrinaMode): BoxTextures => ({
    front: require('../../assets/soldeva/ficticio-frente.jpg'),
    right: require('../../assets/soldeva/ficticio-derecha.jpg'),
    back: require('../../assets/soldeva/ficticio-reverso.jpg'),
    left: require('../../assets/soldeva/ficticio-izquierda.jpg'),
    top: require('../../assets/soldeva/ficticio-arriba.jpg'),
    bottom: require('../../assets/soldeva/ficticio-abajo.jpg'),
  });

export const SOLDEVA = {
  ...SOLDEVA_INFO,
  textures: { ficticio: tex('ficticio') } as Record<VitrinaMode, BoxTextures>,
  thumb: { ficticio: require('../../assets/soldeva/ficticio-frente.jpg') } as Record<VitrinaMode, ImageSourcePropType>,
};

// el producto del catálogo usa las mismas fotos (miniaturas, visor 3D, presentación)
const def = productById(SOLDEVA.id);
if (def) def.photo = { textures: SOLDEVA.textures.ficticio, dims: SOLDEVA.dims, vitrina: '/producto/def', bg: [packColors.soldeva.aqua, packColors.soldeva.deep] };
