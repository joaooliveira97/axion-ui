import {
  DocsContainer,
  type DocsContainerProps,
} from '@storybook/addon-docs/blocks';
import {
  createElement,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react';
import { themes } from 'storybook/theming';

const isDark = () => document.documentElement.dataset['axionMode'] === 'dark';

/** The docs page follows the mode toolbar: the decorator in preview.ts sets data-axion-mode. */
export function ModeDocsContainer(
  props: PropsWithChildren<DocsContainerProps>,
) {
  const [dark, setDark] = useState(isDark);
  useEffect(() => {
    const observer = new MutationObserver(() => setDark(isDark()));
    observer.observe(document.documentElement, {
      attributeFilter: ['data-axion-mode'],
    });
    setDark(isDark()); // the stories may have set it before the observer started
    return () => observer.disconnect();
  }, []);
  return createElement(DocsContainer, {
    ...props,
    theme: dark ? themes.dark : themes.light,
  });
}
