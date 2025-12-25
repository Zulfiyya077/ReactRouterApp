import { FaFacebook, FaLinkedin, FaWhatsapp, FaInstagram, FaTwitter, FaGoogle, FaYoutube } from 'react-icons/fa'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.socialIcons}>
        <a href="#" className={styles.icon}>
          <FaFacebook />
        </a>
        <a href="#" className={styles.icon}>
          <FaLinkedin />
        </a>
        <a href="#" className={styles.icon}>
          <FaWhatsapp />
        </a>
        <a href="#" className={styles.icon}>
          <FaInstagram />
        </a>
        <a href="#" className={styles.icon}>
          <FaTwitter />
        </a>
        <a href="#" className={styles.icon}>
          <FaGoogle />
        </a>
        <a href="#" className={styles.icon}>
          <FaYoutube />
        </a>
      </div>
      <p className={styles.address}>Address : Baku My plaza</p>
    </footer>
  )
}

export default Footer
