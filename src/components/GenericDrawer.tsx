import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@heroui/react';
import type { ReactNode } from 'react';

interface GenericDrawerProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  body: ReactNode;
  footer?: ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

export function GenericDrawer({ title, subtitle, icon, body, footer, isOpen, onClose }: GenericDrawerProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" isDismissable={false} placement="center"
      classNames={{ base: 'rounded-2xl', header: 'pb-0', body: 'py-4', footer: 'pt-2' }}
      motionProps={{ variants: { enter: { opacity: 1, scale: 1, transition: { duration: 0.25 } }, exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } } } }}>
      <ModalContent>
        <ModalHeader className="flex flex-col items-center gap-3 pt-6">
          {icon && (
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-pink-500 flex items-center justify-center shadow-lg shadow-sky-500/20">
              {icon}
            </div>
          )}
          <div className="text-center">
            <h2 className="text-xl font-bold text-foreground">{title}</h2>
            {subtitle && <p className="text-sm text-foreground-500 font-normal mt-1">{subtitle}</p>}
          </div>
        </ModalHeader>
        <ModalBody>{body}</ModalBody>
        {footer && <ModalFooter>{footer}</ModalFooter>}
      </ModalContent>
    </Modal>
  );
}
