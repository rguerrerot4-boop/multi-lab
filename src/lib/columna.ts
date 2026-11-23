// En una pantalla ancha (computadora o proyector), la app web se muestra en una columna del ancho de un celular,
// centrada. Los catálogos, el modo presentación, el visor 3D y la AR siguen ocupando toda la pantalla.
import { Platform, useWindowDimensions } from 'react-native';

export const COLUMNA = 480;
const DESDE = 760; // ancho de ventana a partir del cual se usa la columna

export const usaColumna = (anchoVentana: number) => Platform.OS === 'web' && anchoVentana >= DESDE;

// Rutas que se ven a pantalla completa aunque la ventana sea ancha
export const rutaCompleta = (ruta: string) => ruta === '/' || /^\/(producto|presentacion|visor|vitrina|ar)(\/|$)/.test(ruta);

// Ancho disponible para una pantalla que vive dentro de la columna
export function useAnchoApp() {
  const { width, height } = useWindowDimensions();
  return { width: usaColumna(width) ? Math.min(width, COLUMNA) : width, height };
}

// Hojas que suben desde abajo: no más anchas que la columna
export const anchoHoja = { width: '100%', maxWidth: COLUMNA, alignSelf: 'center' } as const;
