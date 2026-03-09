import { useEffect, useState } from 'react';
import { Drawer } from 'vaul';
import { cdnUrl } from '@/lib/cdn';

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'What Australia Builds', href: '/projects/what-can-australia-build' },
  { label: 'Essays', href: '/essays' },
  { label: 'Store', href: 'https://store.buildaustralia.com/' },
];

function MenuOpenIcon() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10.7891 18.9984H27.214M10.7891 13.5234H27.214M10.7891 24.4734H27.214"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MenuCloseIcon() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24.6006 12.9258C24.7649 12.9258 24.8669 12.9743 24.9473 13.0547C25.0275 13.135 25.0761 13.2365 25.0762 13.4004C25.0762 13.5646 25.0276 13.6667 24.9473 13.7471L19.6934 19.001L20.0469 19.3545L24.9473 24.2539C25.0276 24.3343 25.0761 24.4364 25.0762 24.6006C25.0762 24.7649 25.0277 24.8669 24.9473 24.9473C24.8669 25.0277 24.7649 25.0762 24.6006 25.0762C24.4364 25.0761 24.3343 25.0276 24.2539 24.9473L19.3545 20.0469L19.001 19.6934L13.7471 24.9473C13.6667 25.0276 13.5646 25.0762 13.4004 25.0762C13.2365 25.0761 13.135 25.0275 13.0547 24.9473C12.9743 24.8669 12.9258 24.7649 12.9258 24.6006C12.9258 24.4364 12.9743 24.3343 13.0547 24.2539L18.3076 19.001L17.9541 18.6475L13.0547 13.7471C12.9743 13.6667 12.9258 13.5647 12.9258 13.4004C12.9259 13.2363 12.9743 13.135 13.0547 13.0547C13.135 12.9743 13.2363 12.9259 13.4004 12.9258C13.5647 12.9258 13.6667 12.9743 13.7471 13.0547L18.6475 17.9541L19.001 18.3076L24.2539 13.0547C24.3343 12.9743 24.4364 12.9258 24.6006 12.9258Z"
        fill="currentColor"
        stroke="currentColor"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="12"
      height="10"
      viewBox="0 0 12 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6.295 0.705L10.085 4.5L0 4.5V5.5L10.085 5.5L6.295 9.295L7 10L12 5L7 0L6.295 0.705Z"
        fill="#F8F6E8"
      />
    </svg>
  );
}

export function MobileMenuDrawer() {
  const [open, setOpen] = useState(false);
  const [headerActive, setHeaderActive] = useState(false);

  useEffect(() => {
    const header = document.getElementById('site-header');
    if (!header) return;
    const check = () => setHeaderActive(header.classList.contains('header-active'));
    check();
    const observer = new MutationObserver(check);
    observer.observe(header, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const closeDrawer = () => setOpen(false);

  return (
    <Drawer.Root
      open={open}
      onOpenChange={setOpen}
      direction="right"
      shouldScaleBackground={false}
    >
      <Drawer.Trigger asChild>
        <button
          type="button"
          className={`menu-trigger block lg:hidden h-[38px] w-[38px] transition-colors duration-300 ${open || headerActive ? 'text-bark' : 'text-mist'}`}
          aria-label='Open menu'
          aria-expanded={open}
        >
          <MenuOpenIcon />
        </button>
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-59 bg-black/20" />
        <Drawer.Content className="fixed inset-0 z-60 bg-sand outline-none">
          <div className="h-full px-5 py-5 flex flex-col">
            <div className="flex items-center justify-between">
              <img
                src={cdnUrl('/Logo-dark-navbar.svg')}
                alt="Build Australia"
                className="w-12 h-auto object-contain"
              />
              <div className='flex gap-2.5'>
                <a
                  href="/"
                  onClick={closeDrawer}
                  className="bg-bark text-mist py-3.5 px-4 font-mono uppercase text-[12px] leading-none tracking-[-0.06em] h-fit hover:opacity-80 transition-opacity duration-300"
                >
                  Get Involved
                </a>
                <button
                  type="button"
                  className="text-bark h-[38px] w-[38px]"
                  onClick={closeDrawer}
                  aria-label="Close menu"
                >
                  <MenuCloseIcon />
                </button>
              </div>
            </div>

            <nav className="flex-1 flex flex-col items-center justify-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeDrawer}
                  className="text-bark text-paragraphs hover:opacity-70 transition-opacity duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="/"
              onClick={closeDrawer}
              className="bg-bark text-mist py-3.5 px-4 font-mono uppercase text-accents flex items-center justify-between hover:opacity-80 transition-opacity duration-300"
            >
              <span>Get Involved</span>
              <ArrowRightIcon />
            </a>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
