import { PageTransition } from '@components/PageTransition';
import { ThemeToggle } from '@components/ThemeToggle';
import { useAuth } from '@context/AuthContext';
import { useNavigationItems } from '@hooks/useNavigationItems';
import {
  Button, Card, CardBody, CardFooter,
  Popover, PopoverContent, PopoverTrigger, Tooltip,
} from '@heroui/react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, LogOut, Menu, User, X } from 'lucide-react';
import { cloneElement, isValidElement, useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';

const SIDEBAR_OPEN = 280;
const SIDEBAR_CLOSED = 88;

const rolLabel = (roles?: string[]) =>
  roles?.includes('ADMIN') ? 'Administrador' : 'Usuario';

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const navSections = useNavigationItems();

  const [logoutOpen, setLogoutOpen] = useState(false);
  const [toggleSidebar, setToggleSidebar] = useState<boolean>(() => {
    const saved = sessionStorage.getItem('sidebar-collapsed');
    if (saved !== null) return saved === 'false';
    return window.innerWidth >= 1024;
  });
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const prevWidth = useRef(window.innerWidth);

  const setAndSave = (val: boolean) => {
    setToggleSidebar(val);
    sessionStorage.setItem('sidebar-collapsed', String(!val));
  };

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      const wasMobile = prevWidth.current < 768;
      const nowMobile = w < 768;
      if (!wasMobile && nowMobile) setAndSave(false);
      if (wasMobile && !nowMobile && w >= 1024) setAndSave(true);
      setIsMobile(nowMobile);
      prevWidth.current = w;
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => { if (isMobile) setAndSave(false); }, [location.pathname]);

  const userIcon = (size: 'sm' | 'md') => (
    <div className={`rounded-full bg-gradient-to-br from-sky-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-sky-500/20
      ${size === 'sm' ? 'w-9 h-9' : 'w-11 h-11'}`}>
      <User size={size === 'sm' ? 16 : 20} className="text-white" />
    </div>
  );

  const logoutConfirm = (
    <PopoverContent className="w-[220px] p-4">
      <p className="text-sm font-semibold text-center mb-3">¿Cerrar sesión?</p>
      <div className="flex gap-2">
        <Button fullWidth size="sm" variant="flat" onPress={() => setLogoutOpen(false)}>Cancelar</Button>
        <Button fullWidth size="sm" className="bg-gradient-to-r from-sky-600 to-pink-500 text-white font-semibold"
          onPress={() => { logout(); navigate('/', { replace: true }); }}>Salir</Button>
      </div>
    </PopoverContent>
  );

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex h-screen">
        {isMobile && toggleSidebar && (
          <button className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setAndSave(false)} aria-label="Cerrar menú" />
        )}
        <div className="relative flex group">
          <Button isIconOnly onPress={() => setAndSave(!toggleSidebar)} radius="full" variant="flat" size="sm"
            className={`absolute z-50 transition-all duration-300 ease-in-out bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 shadow-sm hover:shadow-md active:scale-95
              ${isMobile ? 'top-4 left-4 opacity-100 visible' : 'top-12 left-[calc(100%-20px)] opacity-0 invisible group-hover:opacity-100 group-hover:visible'}`}>
            {isMobile ? (toggleSidebar ? <X size={14} /> : <Menu size={14} />) : (toggleSidebar ? <ChevronLeft size={14} /> : <ChevronRight size={14} />)}
          </Button>

          <motion.div
            className={`flex-grow flex flex-col border-r border-gray-200 dark:border-zinc-700/60 ${isMobile ? 'fixed left-0 top-0 h-full z-50' : 'relative'}`}
            animate={{
              width: toggleSidebar ? SIDEBAR_OPEN : isMobile ? 0 : SIDEBAR_CLOSED,
              x: isMobile && !toggleSidebar ? -SIDEBAR_OPEN : 0,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 28 }}>
            <Card className="flex flex-col flex-grow bg-gradient-to-r from-sky-100 to-pink-100 dark:from-indigo-950 dark:to-fuchsia-950  rounded-sm p-2 h-full overflow-hidden">
              <div className="flex-shrink-0">
                {!toggleSidebar && !isMobile ? (
                  <>
                    <div className="flex justify-center pt-3 pb-1">
                      <img src="/Icono.png" alt="Task-ip" className="w-8 h-8 object-contain" />
                    </div>
                    <Tooltip placement="right" delay={300} closeDelay={0}
                      content={
                        <div className="p-2 space-y-0.5">
                          <p className="font-semibold text-sm">{user?.name} {user?.lastName}</p>
                          <p className="text-xs text-gray-400">@{user?.username}</p>
                          <p className="text-xs font-medium bg-gradient-to-r from-sky-500 to-pink-500 bg-clip-text text-transparent">{rolLabel(user?.roles)}</p>
                        </div>
                      }>
                      <div className="flex flex-col items-center py-4 gap-2">
                        {userIcon('sm')}
                      </div>
                    </Tooltip>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col items-center gap-1 pt-4 pb-1">
                      <img src="/Icono.png" alt="Task-ip" className="w-14 h-14 object-contain" />
                      <span className="text-sm font-bold text-foreground">Task-ip</span>
                    </div>
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="p-3">
                      <div className="flex items-center gap-3">
                        {userIcon('md')}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground break-words">{user?.name} {user?.lastName}</p>
                          <p className="text-xs text-gray-400 dark:text-zinc-500 truncate">@{user?.username}</p>
                          <p className="text-xs font-medium bg-gradient-to-r from-sky-500 to-pink-500 bg-clip-text text-transparent truncate">
                            {rolLabel(user?.roles)}
                          </p>
                        </div>
                        <ThemeToggle className="flex-shrink-0" />
                      </div>
                    </motion.div>
                  </>
                )}
                <div className="px-2 pb-2">
                  <div className="h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent" />
                </div>
              </div>

              <CardBody className="flex-grow overflow-y-auto overflow-x-hidden text-gray-300 px-1 pt-0">
                {navSections.map(({ section, items }) => (
                  <div key={section}>
                    {toggleSidebar && <h2 className="text-xs uppercase text-gray-400 dark:text-zinc-500 tracking-wide pl-3 mt-2 mb-1">{section}</h2>}
                    <nav className="space-y-1 px-1 mb-3">
                      {items.map(({ url, label, icon }) => {
                        const isActive = location.pathname === url;
                        const styledIcon = isValidElement(icon)
                          ? cloneElement(icon as React.ReactElement<any>, {
                            className: `w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-sky-500'}`
                          })
                          : icon;

                        const btn = (
                          <NavLink key={url} to={url} className="block">
                            {toggleSidebar ? (
                              <Button fullWidth radius="md" variant="light" color="default" as="span" startContent={styledIcon}
                                className={`h-11 justify-start pl-2 rounded-sm transition-all ${isActive
                                  ? 'bg-gradient-to-r from-sky-600 to-pink-500 text-white shadow-lg shadow-sky-600/25 hover:opacity-90'
                                  : 'dark:text-gray-400 hover:bg-default-100'}`}>
                                <span className="text-sm truncate">{label}</span>
                              </Button>
                            ) : (
                              <Button isIconOnly radius="md" variant="light" color="default" as="span"
                                className={`h-11 w-full transition-all ${isActive
                                  ? 'bg-gradient-to-r from-sky-600 to-pink-500 text-white shadow-lg shadow-sky-600/25 hover:opacity-90'
                                  : 'dark:text-gray-400 hover:bg-default-100'}`}>
                                {styledIcon}
                              </Button>
                            )}
                          </NavLink>
                        );

                        return toggleSidebar ? btn : (
                          <Tooltip key={url} placement="right" delay={0} closeDelay={0}
                            content={<div className="px-2 py-1 text-sm">{label}</div>}>
                            {btn}
                          </Tooltip>
                        );
                      })}
                    </nav>
                  </div>
                ))}
              </CardBody>

              <CardFooter className="mt-auto flex-shrink-0 flex-col gap-2 px-1">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-500/40 to-transparent mb-1" />
                {toggleSidebar ? (
                  <Popover backdrop="opaque" isOpen={logoutOpen} onOpenChange={setLogoutOpen}>
                    <PopoverTrigger asChild>
                      <Button fullWidth radius="md" variant="light" color="danger"
                        startContent={<LogOut size={16} className="flex-shrink-0" />}
                        className="h-11 justify-start pl-2 rounded-sm">
                        <span className="text-sm truncate">Cerrar sesión</span>
                      </Button>
                    </PopoverTrigger>
                    {logoutConfirm}
                  </Popover>
                ) : (
                  <>
                    <Tooltip placement="right" delay={0} closeDelay={0} content={<div className="px-2 py-1 text-sm">Tema</div>}>
                      <ThemeToggle />
                    </Tooltip>
                    <Popover backdrop="opaque" placement="right" isOpen={logoutOpen} onOpenChange={setLogoutOpen}>
                      <Tooltip placement="right" delay={0} closeDelay={0} content={<div className="px-2 py-1 text-sm">Cerrar sesión</div>}>
                        <div>
                          <PopoverTrigger asChild>
                            <Button isIconOnly radius="md" variant="light" color="danger" className="h-11 w-full rounded-sm">
                              <LogOut size={16} />
                            </Button>
                          </PopoverTrigger>
                        </div>
                      </Tooltip>
                      {logoutConfirm}
                    </Popover>
                  </>
                )}
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>

      <div className="h-screen flex flex-col flex-grow overflow-x-hidden min-w-0">
        <div className="min-w-full min-h-full overflow-auto">
          <Card className="min-w-full min-h-full flex flex-col bg-[#f9fafb] dark:bg-[#18191a] rounded-sm">
            <CardBody className="flex-grow p-1 overflow-x-hidden">
              <div className="w-full p-6 pb-0">
                <PageTransition><Outlet /></PageTransition>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
