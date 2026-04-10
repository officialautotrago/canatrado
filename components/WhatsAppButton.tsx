import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/14379371131"
      className={styles.btn}
      title="Chat on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      💬
    </a>
  );
}
