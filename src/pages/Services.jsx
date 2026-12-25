
import { ServicesSection } from '../components/ServicesSection';
import { IdCardSpotlight } from '../components/IdCardSpotlight';
import { RatesSection } from '../components/RatesSection';

export function ServicesPage({
  activeCategory,
  onCategoryChange,
  onSelectService,
}) {
  return (
    <>
      <ServicesSection
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
        onSelectService={onSelectService}
      />

      <IdCardSpotlight onSelectService={onSelectService} />

      <RatesSection />
    </>
  );
}
