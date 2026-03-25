import { replacer, traverseTextNodes } from './dom';
import { getPrefs } from './preferences';

const execute = async () => {
  const userPreferences = await getPrefs();
  traverseTextNodes(document.body, (node) => replacer(node, userPreferences));
};

export default execute;
