import OptionsLayout from '@/components/custom/options/OptionsLayout';
import { Toaster } from '@/components/ui/sonner';
import { NuqsAdapter } from 'nuqs/adapters/react';

export default function App() {
  return (
    <NuqsAdapter>
      <OptionsLayout />
      <Toaster position="bottom-right" duration={1500} />
    </NuqsAdapter>
  );
}
