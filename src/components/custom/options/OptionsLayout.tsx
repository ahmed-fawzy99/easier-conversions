import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useQueryState } from 'nuqs';
import PreferencesPage from './PreferencesPage';
import SiteBlocklistPage from './SiteBlocklistPage';

export default function OptionsLayout() {
  const [tab, setTab] = useQueryState('tab', { defaultValue: 'preferences' });

  return (
    <Tabs value={tab} onValueChange={setTab} className="mt-4">
      <div className="flex justify-center">
        <TabsList>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="sites">Site Blocklist</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="preferences">
        <PreferencesPage />
      </TabsContent>
      <TabsContent value="sites">
        <SiteBlocklistPage />
      </TabsContent>
    </Tabs>
  );
}
