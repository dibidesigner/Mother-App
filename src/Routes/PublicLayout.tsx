import { Outlet } from 'react-router-dom';
import Header from '../Comopnents/Header';
import Footer from '../Comopnents/Footer';
import LoginModal from '../Comopnents/LoginModal';
import { LoginModalProvider, useLoginModal } from '../Context/LoginModalContext';

function PublicLayoutContent() {
    const { isLoginModalOpen, closeLoginModal } = useLoginModal();

    return (
        <div className="min-h-screen flex flex-col justify-between bg-gray-50 font-sans">
            <Header />
            <main className="w-full flex-grow">
                <Outlet />
            </main>
            <Footer />

            {/* Login Popup Modal */}
            <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
        </div>
    );
}

export default function PublicLayout() {
    return (
        <LoginModalProvider>
            <PublicLayoutContent />
        </LoginModalProvider>
    );
}
