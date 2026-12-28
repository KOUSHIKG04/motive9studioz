import { LogoMark } from '@/components/ui/logo-mark';
import { HeaderBar } from './header-bar';
import './site-header.css';

export function SiteHeader() {
  return (
    <HeaderBar
      brand={
        <a className="brand" href="#top" aria-label="Studio Master by Motive9, home">
          <LogoMark />
          <b>Studio Master</b>
        </a>
      }
    />
  );
}
