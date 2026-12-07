// Caja de LUBRAVIS ficticia: sus caras.
// Producto ficticio del laboratorio ficticio Bioandes (prototipo académico).
import type { ImageSourcePropType } from 'react-native';
import type { BoxTextures } from '@/components/PhotoBox3D';
import type { VitrinaMode } from './kardensa-info';
import { productById } from './mock';
import { LUBRAVIS_INFO } from './lubravis-info';
import { packColors } from '@/theme';

// la caja no tiene foto de frente del otro costado ni del reverso: el reverso es el frente (sin el braille en
// relieve) y los dos costados son iguales; las dos tapas también
const tex = (_m: VitrinaMode): BoxTextures => ({
    front: require('../../assets/lubravis/ficticio-frente.jpg'),
    right: require('../../assets/lubravis/ficticio-costado.jpg'),
    back: require('../../assets/lubravis/ficticio-frente.jpg'),
    left: require('../../assets/lubravis/ficticio-costado.jpg'),
    top: require('../../assets/lubravis/ficticio-tapa.jpg'),
    bottom: require('../../assets/lubravis/ficticio-tapa.jpg'),
  });

export const LUBRAVIS = {
  ...LUBRAVIS_INFO,
  textures: { ficticio: tex('ficticio') } as Record<VitrinaMode, BoxTextures>,
  thumb: { ficticio: require('../../assets/lubravis/ficticio-frente.jpg') } as Record<VitrinaMode, ImageSourcePropType>,
};

// el producto del catálogo usa las mismas fotos (miniaturas, visor 3D, presentación)
const tea = productById(LUBRAVIS.id);
if (tea) tea.photo = { textures: LUBRAVIS.textures.ficticio, dims: LUBRAVIS.dims, vitrina: '/producto/tea', bg: [packColors.lubravis.sky, packColors.lubravis.navy] };
