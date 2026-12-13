import HeroEarth from '../components/HeroEarth';
import JadooOwnerSection from '../components/JadooOwnerSection';
import AlienCustomersGallery from '../components/AlienCustomersGallery';

export default function HomePage({ dhoopLevel, onChargeDhoop, onNavigate }) {
  return (
    <div className="w-full">
      <HeroEarth />
      <JadooOwnerSection dhoopLevel={dhoopLevel} onChargeDhoop={onChargeDhoop} />
      <AlienCustomersGallery onEnterTapri={() => onNavigate('/chai')} />
    </div>
  );
}
