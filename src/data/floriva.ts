// Caja de FLORIVA ficticia: sus seis caras.
// Producto ficticio del laboratorio ficticio Bioandes (prototipo académico).
import type { ImageSourcePropType } from 'react-native';
import type { BoxTextures } from '@/components/PhotoBox3D';
import type { VitrinaMode } from './kardensa-info';
import { productById } from './mock';
import { FLORIVA_INFO } from './floriva-info';
import { packColors } from '@/theme';

const tex = (_m: VitrinaMode): BoxTextures => ({
    front: require('../../assets/floriva/ficticio-frente.jpg'),
    right: require('../../assets/floriva/ficticio-derecha.jpg'),
    back: require('../../assets/floriva/ficticio-reverso.jpg'),
    left: require('../../assets/floriva/ficticio-izquierda.jpg'),
    top: require('../../assets/floriva/ficticio-arriba.jpg'),
    bottom: require('../../assets/floriva/ficticio-abajo.jpg'),
  });

export const FLORIVA = {
  ...FLORIVA_INFO,
  textures: { ficticio: tex('ficticio') } as Record<VitrinaMode, BoxTextures>,
  thumb: { ficticio: require('../../assets/floriva/ficticio-frente.jpg') } as Record<VitrinaMode, ImageSourcePropType>,
};

// el producto del catálogo usa las mismas fotos (miniaturas, visor 3D, presentación)
const vit = productById(FLORIVA.id);
if (vit) vit.photo = { textures: FLORIVA.textures.ficticio, dims: FLORIVA.dims, vitrina: '/producto/vit', bg: [packColors.floriva.pink, packColors.floriva.rose] };
