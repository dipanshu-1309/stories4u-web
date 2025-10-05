import React from 'react';
import styles from './Offlinetwo.module.css';

const Offlinetwo = () => {
  return (
    <div className={styles.bg}>
      <div className={styles.content}>
        <h1 className={styles.comingSoon}>Coming Soon</h1>
        <p className={styles.description}>
          Thanks for reading! <br />
          Feel free to explore our other stories while the author uploads the next chapter.
        </p>
      </div>
    </div>
  );
};

export default Offlinetwo;
