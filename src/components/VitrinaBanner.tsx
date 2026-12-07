import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, Platform, ScrollView, Text, View } from 'react-native';
import { useAnchoApp } from '@/lib/columna';
import { PressableScale } from '@/components/ui';
import { PANCRIVA } from '@/data/pancriva';
import { arModelUrls } from '@/lib/ar';
import { KARDENSA } from '@/data/vitrina';
import { SOLDEVA } from '@/data/soldeva';
import { FLORIVA } from '@/data/floriva';
import { LUBRAVIS } from '@/data/lubravis';
import { colors, font, packColors, radius, space } from '@/theme';

const C = packColors.kardensa;

/** Acceso a la ficha 3D de KARDENSA, con los colores de su empaque */
export function VitrinaBanner() {
  return (
    <PressableScale onPress={() => router.push('/producto/cor')} accessibilityLabel="Abrir la ficha 3D de KARDENSA">
      <View style={{ borderRadius: radius.xl, overflow: 'hidden', minHeight: 132 }}>
        <LinearGradient colors={[C.purple, C.purpleDeep]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: space.lg, paddingRight: 120, gap: 4, minHeight: 132 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: colors.white, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 11, color: C.red }}>NUEVO · FICHA 3D</Text>
          </View>
          <Text style={{ fontFamily: font.bold, fontSize: 22, color: colors.white, letterSpacing: -0.3 }}>KARDENSA</Text>
          <Text style={{ fontFamily: font.medium, fontSize: 13, lineHeight: 18, color: colors.white, opacity: 0.88 }}>
            Caja en 3D, realidad aumentada y su información de producto.
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 13, color: colors.white }}>Explorar</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.white} />
          </View>
        </LinearGradient>
        <Image
          source={KARDENSA.thumb}
          style={{ position: 'absolute', right: 18, top: 16, width: 78, height: 113, borderRadius: 4, transform: [{ rotate: '8deg' }] }}
          accessibilityIgnoresInvertColors
        />
      </View>
    </PressableScale>
  );
}

const P = packColors.pancriva;

/** Acceso al catálogo 3D de PANCRIVA (frasco 360°), con los colores de su etiqueta */
export function PancrivaBanner() {
  // en la web empieza a descargar el frasco 3D apenas se ve el banner (la ficha abre más rápido)
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const t = setTimeout(() => void import('@/lib/bottleGL').then((m) => m.preloadBottle(arModelUrls('pan-f').glb)).catch(() => undefined), 1200);
    return () => clearTimeout(t);
  }, []);
  return (
    <PressableScale onPress={() => router.push('/producto/pan')} accessibilityLabel="Abrir el catálogo 3D de PANCRIVA">
      <View style={{ borderRadius: radius.xl, overflow: 'hidden', minHeight: 132 }}>
        <LinearGradient colors={[P.teal, P.night]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: space.lg, paddingRight: 112, gap: 4, minHeight: 132 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: colors.white, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 11, color: P.teal }}>NUEVO · CATÁLOGO 3D</Text>
          </View>
          <Text style={{ fontFamily: font.bold, fontSize: 22, color: colors.white, letterSpacing: -0.3 }}>PANCRIVA</Text>
          <Text style={{ fontFamily: font.medium, fontSize: 13, lineHeight: 18, color: colors.white, opacity: 0.88 }}>
            El frasco gira y baja contigo: se abre, muestra sus cápsulas y su etiqueta punto por punto.
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 13, color: colors.white }}>Explorar</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.white} />
          </View>
        </LinearGradient>
        <Image source={PANCRIVA.thumb.ficticio} style={{ position: 'absolute', right: 26, top: 10, width: 112 * (292 / 900), height: 112, transform: [{ rotate: '-7deg' }] }} resizeMode="contain" accessibilityIgnoresInvertColors />
      </View>
    </PressableScale>
  );
}

const T = packColors.lubravis;

/** Acceso al catálogo en historias de LUBRAVIS, con los colores de su caja */
export function LubravisBanner() {
  return (
    <PressableScale onPress={() => router.push('/producto/tea')} accessibilityLabel="Abrir el catálogo de LUBRAVIS">
      <View style={{ borderRadius: radius.xl, overflow: 'hidden', minHeight: 132 }}>
        <LinearGradient colors={[T.navy, T.navyDeep]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: space.lg, paddingRight: 112, gap: 4, minHeight: 132 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: colors.white, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 11, color: T.navy }}>NUEVO · HISTORIA 3D</Text>
          </View>
          <Text style={{ fontFamily: font.bold, fontSize: 22, color: colors.white, letterSpacing: -0.3 }}>LUBRAVIS</Text>
          <Text style={{ fontFamily: font.medium, fontSize: 13, lineHeight: 18, color: colors.white, opacity: 0.92 }}>
            Siete páginas para pasar de lado y una caja 3D que se despliega en su troquel.
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 13, color: colors.white }}>Explorar</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.white} />
          </View>
        </LinearGradient>
        <Image source={LUBRAVIS.thumb.ficticio} style={{ position: 'absolute', right: 22, top: 14, width: 104 / 1.963, height: 104, borderRadius: 3, transform: [{ rotate: '7deg' }] }} accessibilityIgnoresInvertColors />
      </View>
    </PressableScale>
  );
}

const V = packColors.floriva;

/** Acceso al catálogo de FLORIVA (rueda de componentes), con los colores de su caja */
export function FlorivaBanner() {
  return (
    <PressableScale onPress={() => router.push('/producto/vit')} accessibilityLabel="Abrir el catálogo de FLORIVA">
      <View style={{ borderRadius: radius.xl, overflow: 'hidden', minHeight: 132 }}>
        <LinearGradient colors={[V.pinkSoft, V.pink]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: space.lg, paddingRight: 128, gap: 4, minHeight: 132 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: V.rose, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 11, color: colors.white }}>NUEVO · RUEDA INTERACTIVA</Text>
          </View>
          <Text style={{ fontFamily: font.bold, fontSize: 22, color: V.rose, letterSpacing: -0.3 }}>FLORIVA</Text>
          <Text style={{ fontFamily: font.medium, fontSize: 13, lineHeight: 18, color: V.plum }}>
            Gira la rueda de sus 8 componentes, saca las cápsulas del blíster y mira la caja en 3D.
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 13, color: V.rose }}>Explorar</Text>
            <Ionicons name="arrow-forward" size={16} color={V.rose} />
          </View>
        </LinearGradient>
        <Image source={FLORIVA.thumb.ficticio} style={{ position: 'absolute', right: 14, top: 30, width: 112, height: 112 / 1.62, borderRadius: 3, transform: [{ rotate: '8deg' }] }} accessibilityIgnoresInvertColors />
      </View>
    </PressableScale>
  );
}

const D = packColors.soldeva;

/** Acceso al catálogo en mosaicos de SOLDEVA, con los colores de su caja */
export function SoldevaBanner() {
  return (
    <PressableScale onPress={() => router.push('/producto/def')} accessibilityLabel="Abrir el catálogo de SOLDEVA">
      <View style={{ borderRadius: radius.xl, overflow: 'hidden', minHeight: 132 }}>
        <LinearGradient colors={[D.aqua, D.aquaSoft]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: space.lg, paddingRight: 128, gap: 4, minHeight: 132 }}>
          <View style={{ alignSelf: 'flex-start', backgroundColor: D.ink, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 11, color: colors.white }}>NUEVO · MOSAICOS 3D</Text>
          </View>
          <Text style={{ fontFamily: font.bold, fontSize: 22, color: D.ink, letterSpacing: -0.3 }}>SOLDEVA</Text>
          <Text style={{ fontFamily: font.medium, fontSize: 13, lineHeight: 18, color: D.ink }}>
            Vitamina D3 7000 U.I.: una caja que gira a cada cara y mosaicos para tocar.
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
            <Text style={{ fontFamily: font.bold, fontSize: 13, color: D.deep }}>Explorar</Text>
            <Ionicons name="arrow-forward" size={16} color={D.deep} />
          </View>
        </LinearGradient>
        <Image source={SOLDEVA.thumb.ficticio} style={{ position: 'absolute', right: 14, top: 30, width: 112, height: 112 / 1.636, borderRadius: 3, transform: [{ rotate: '-8deg' }] }} accessibilityIgnoresInvertColors />
      </View>
    </PressableScale>
  );
}

/** Los productos con catálogo 3D, uno al lado del otro (se deslizan de lado en pantallas angostas) */
export function Destacados() {
  const { width } = useAnchoApp();
  const w = Math.min(340, width - 72);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={w + space.md} decelerationRate="fast" contentContainerStyle={{ gap: space.md, paddingRight: space.lg }} style={{ marginHorizontal: -space.lg }}>
      <View style={{ width: space.lg - space.md }} />
      <View style={{ width: w }}>
        <FlorivaBanner />
      </View>
      <View style={{ width: w }}>
        <SoldevaBanner />
      </View>
      <View style={{ width: w }}>
        <LubravisBanner />
      </View>
      <View style={{ width: w }}>
        <PancrivaBanner />
      </View>
      <View style={{ width: w }}>
        <VitrinaBanner />
      </View>
    </ScrollView>
  );
}
