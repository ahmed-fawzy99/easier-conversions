import CurrentSiteSection from '@/components/custom/popup/CurrentSiteSection';
import PopupFooter from '@/components/custom/popup/PopupFooter';
import PopupHeader from '@/components/custom/popup/PopupHeader';

export default function App() {
  return (
    <div className="w-72 bg-white text-foreground">
      <PopupHeader />
      <CurrentSiteSection />
      <PopupFooter />
    </div>
  );
}
