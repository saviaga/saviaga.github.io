import React, { useEffect, useRef, useState } from 'react';

import { Route, TOP_NAV } from '../../constants/routes';
import { Link } from '../../types/Link';
import HyperLink from './HyperLink';

// Adding a / to the end of the links so that activeClassName parameter
// would work correctly.
const toLink = (route: Route): Link => ({
  url: route.path === '/' ? route.path : `${route.path}/`,
});

type NavDropdownProps = {
  route: Route,
};

// A top-menu item that opens a small list of links (click/tap, or hover on desktop).
const NavDropdown = (props: NavDropdownProps): React.ReactElement => {
  const { route } = props;
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const onPointerDown = (event: MouseEvent | TouchEvent): void => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return (): void => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const items = (route.children || []).map((child: Route): React.ReactElement => (
    <div key={child.path} className="px-4 py-2 whitespace-nowrap">
      <HyperLink link={toLink(child)} className="uppercase text-xs">
        {child.name}
      </HyperLink>
    </div>
  ));

  return (
    <li
      ref={containerRef}
      className="ml-2 md:ml-5 relative"
      onMouseEnter={(): void => setOpen(true)}
      onMouseLeave={(): void => setOpen(false)}
    >
      <button
        type="button"
        className="uppercase text-xs sm:text-xs transition duration-200 ease-in-out flex flex-row items-center hover:text-red-600"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={(): void => setOpen(!open)}
      >
        {route.name}
        <span aria-hidden="true" className="ml-1">▾</span>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <div className="bg-white rounded shadow-card py-1 border border-gray-200">
            {items}
          </div>
        </div>
      )}
    </li>
  );
};

const NavMenu = (): React.ReactElement => {
  const links = Object.values(TOP_NAV)
    .map((route: Route): React.ReactElement => {
      if (route.children && route.children.length) {
        return <NavDropdown key={route.path} route={route} />;
      }
      return (
        <li key={route.path} className="ml-2 md:ml-5">
          <HyperLink
            link={toLink(route)}
            className="uppercase text-xs sm:text-xs"
            activeClassName="font-bold"
          >
            {route.name}
          </HyperLink>
        </li>
      );
    });

  return (
    <ul className="flex flex-row flex-wrap gap-2 md:gap-0">
      {links}
    </ul>
  );
};

export default NavMenu;
