import { ConversionHoverCard } from '@/components/custom/content/ConversionHoverCard';
import execute from '@/lib/execute';
import { getPrefs } from '@/lib/preferences';
import '@/styles/globals.css';
import ReactDOM from 'react-dom/client';

export default defineContentScript({
  matches: ['*://*/*'],
  cssInjectionMode: 'ui',

  async main(ctx) {
    const prefs = await getPrefs();
    const url = window.location.href;
    const isBlocked = prefs.blockedSites.some((pattern) => {
      try {
        return new RegExp(pattern, 'i').test(url);
      } catch {
        return false;
      }
    });
    if (isBlocked) return;

    await execute();

    const ui = await createShadowRootUi(ctx, {
      name: 'easier-conversions',
      position: 'overlay',
      anchor: 'body',
      onMount(container) {
        const app = document.createElement('div');
        container.append(app);
        const root = ReactDOM.createRoot(app);
        root.render(<ConversionHoverCard shadowContainer={container} />);
        return root;
      },
      onRemove(root) {
        root?.unmount();
      },
    });

    ui.mount();
  },
});
