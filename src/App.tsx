import { BrowserRouter } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Provider } from './provider';
import { AppRoutes } from './routes/AppRoutes';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from '@heroui/react';
import { ShieldOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function TokenErrorModal() {
  const { tokenError, clearTokenError } = useAuth();
  const navigate = useNavigate();

  const handleClose = () => {
    clearTokenError();
    navigate('/', { replace: true });
  };

  return (
    <Modal isOpen={tokenError} onClose={handleClose} isDismissable={false} hideCloseButton>
      <ModalContent>
        <ModalHeader className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
            <ShieldOff size={20} className="text-red-500" />
          </div>
          <span>Sesión inválida</span>
        </ModalHeader>
        <ModalBody>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Tu token de sesión es inválido o ha sido alterado. Por seguridad, se ha cerrado tu sesión.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button color="danger" className="text-white" onPress={handleClose}>
            Ir al inicio
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

function AppInner() {
  return (
    <Provider>
      <TokenErrorModal />
      <AppRoutes />
    </Provider>
  );
}

export const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  </BrowserRouter>
);
