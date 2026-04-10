import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import styles from './PageLayout.module.css';

interface Props {
  children: React.ReactNode;
}

export default function PageLayout({ children }: Props) {
  return (
    <>
      <Nav />
      <main className={styles.main}>
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
