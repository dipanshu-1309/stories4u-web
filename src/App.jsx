import { useNavigate } from 'react-router-dom';
import styles from './App.module.css';
import entryImage from './assets/images/entrypage.jpg';

function App() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div
        className={styles.bgimage}
        style={{ backgroundImage: `url(${entryImage})` }}
      >
        <div className={styles.buttonWrapper}>
          <button className={styles.button} onClick={() => navigate('/home')}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
