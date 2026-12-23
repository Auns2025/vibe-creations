
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, phones } from '../data/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  const [active, setActive] = useState(
    () => window.location.hash.slice(1) || 'home'
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActive(
        window.location.hash.slice(1) || 'home'
      );
    };

    window.addEventListener(
      'hashchange',
      handleHashChange
    );

    return () => {
      window.removeEventListener(
        'hashchange',
        handleHashChange
      );
    };
  }, []);

  const go = (id) => () => {
    setOpen(false);
    setActive(id);
  };

  const call =
    'tel:' + phones[0].replace(/\s/g, '');

  return (
    <header className="sticky top-0 z-20 bg-white">
      <div className="relative mx-auto flex w-[min(1180px,94%)] items-center justify-between gap-[18px] pb-2.5 pt-[18px]">

        {/* Logo */}
        <a
          className="w-[170px] shrink-0 max-[500px]:w-[145px]"
          href="#home"
          aria-label="Vibe home"
          onClick={go('home')}
        >
          <img
            src="/logo.png"
            alt="Vibe Creations Media LLC"
            className="block w-full"
          />
        </a>

        {/* Navigation */}
        <nav
          className={`flex gap-[clamp(16px,2.4vw,34px)] text-sm font-medium max-[960px]:absolute max-[960px]:inset-x-0 max-[960px]:top-full max-[960px]:flex-col max-[960px]:gap-5 max-[960px]:rounded-[18px] max-[960px]:border max-[960px]:border-[#ddd] max-[960px]:bg-white max-[960px]:p-[22px] ${
            open ? '' : 'max-[960px]:hidden'
          }`}
          aria-label="Main"
        >
          {nav
            .filter(([, id]) => id !== 'contact')
            .map(([name, id]) => (
              <a
                key={id}
                className={`whitespace-nowrap hover:text-[var(--accent)] ${
                  active === id
                    ? 'text-[var(--accent)]'
                    : ''
                }`}
                href={'#' + id}
                onClick={go(id)}
                aria-current={
                  active === id ? 'location' : undefined
                }
              >
                {name}
              </a>
            ))}

          {/* Mobile Contact Link */}
          <a
            className="hidden max-[600px]:block"
            href="#contact"
            onClick={go('contact')}
          >
            Contact
          </a>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-4 text-sm font-semibold max-[500px]:gap-2.5">

          <a
            className="whitespace-nowrap max-[500px]:hidden"
            href={call}
          >
            Call us
          </a>

          <a
            className="rounded-[9px] bg-[#111] px-[18px] py-[9px] text-white max-[600px]:hidden"
            href="#contact"
            onClick={go('contact')}
          >
            Contact
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="hidden h-10 w-10 place-items-center rounded-[10px] border border-[#ddd] max-[960px]:grid max-[600px]:border-0"
            aria-label={
              open ? 'Close menu' : 'Open menu'
            }
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>
      </div>
    </header>
  );
}
