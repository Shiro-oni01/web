import { useState } from 'react';
import styles from './navbar.module.css';
import fav from '../assets/fB.png';
import fav2 from '../assets/iN.png';
import fav3 from '../assets/tR.png';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className={styles.nav}>
        <div className={styles.logo}>LOGO</div>

        {/* Burger icon */}
        <div className={styles.burger} onClick={() => setMenuOpen(!menuOpen)}>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
         
        </div>

        <div className={`${styles.nav_left} ${menuOpen ? styles.show : ''}`}>
          <ul>
            <li><a href="#">UPCOMING</a></li>
            <li><a href="#">VIDEOS</a></li>
            <li><a href="#">ARTISTS</a></li>
            <li><a href="#">BLOG</a></li>
          </ul>
        </div>

        <div className={`${styles.nav_right} ${menuOpen ? styles.show : ''}`}>
      

          <ul>
            <li><a href="#">JOIN</a></li>
            <li><a href="#">/</a></li>
            <li><a href="#">ARE YOU AN ARTISTS?</a></li>
            <li><a href="#">/</a></li>
            <li><a href="#">LOGIN</a></li>
          </ul>

          <div className={styles.icons}>
            <img src={fav} alt="facebook" />
            <img src={fav2} alt="instagram" />
            <img src={fav3} alt="twitter" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
    