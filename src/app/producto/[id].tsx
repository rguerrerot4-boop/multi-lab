import { useLocalSearchParams } from 'expo-router';
import { AppHeader, EmptyState, Screen } from '@/components/ui';
import { productById } from '@/data/mock';
import Ficha from '@/screens/Ficha';
import FichaPancriva from '@/screens/FichaPancriva';
import FichaSoldeva from '@/screens/FichaSoldeva';
import FichaFloriva from '@/screens/FichaFloriva';
import FichaLubravis from '@/screens/FichaLubravis';

// Ficha del producto (diseño en src/screens/Ficha.tsx)
export default function Producto() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = productById(id);
  if (!p) {
    return (
      <Screen header={<AppHeader title="Producto" />}>
        <EmptyState icon="alert-circle-outline" title="Producto no encontrado" body="Es posible que ya no esté en el catálogo." />
      </Screen>
    );
  }
  // el frasco 360° tiene su propio catálogo (distinto de la ficha de la caja)
  if (p.id === 'tea') return <FichaLubravis key={p.id} product={p} />;
  if (p.id === 'def') return <FichaSoldeva key={p.id} product={p} />;
  if (p.id === 'vit') return <FichaFloriva key={p.id} product={p} />;
  if (p.bottle) return <FichaPancriva key={p.id} product={p} />;
  return <Ficha key={p.id} product={p} />;
}
