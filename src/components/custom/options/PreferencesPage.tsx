import { useState } from 'react';
import ComingSoon from './ComingSoon';
import UnitsSection from './sections/UnitsSection';
import UnitSystemToggle from './UnitSystemToggle';
// import CurrencySection from './sections/CurrencySection';
// import TimeSection from './sections/TimeSection';

export default function PreferencesPage() {
  const [unitsSectionKey, setUnitsSectionKey] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto py-10 px-6 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Preferences</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Customize conversion defaults. Settings are saved automatically.
            </p>
          </div>
          <UnitSystemToggle onToggle={() => setUnitsSectionKey((k) => k + 1)} />
        </div>
        <UnitsSection key={unitsSectionKey} />
        {/* <CurrencySection /> */}
        <ComingSoon title="Currency" />
        {/* <TimeSection /> */}
        <ComingSoon title="Time" />
      </div>
    </div>
  );
}
