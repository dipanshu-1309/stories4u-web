import { useNavigate } from 'react-router-dom';
import StoryCard from './components/storycard';
import styles from './Home.module.css';

import maryandjames from './assets/images/maryandjames.jpg';
import maryandjames2 from './assets/images/maryandjames2.jpg';
import mirror from './assets/images/mirror.jpg';

const stories = [
  {
    id: '1',
    title: 'OFFLINE',
    subtitle: '...the creepiest chat history you\'ll ever read',
    image: maryandjames,
    route: '/offline',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'OFFLINE 2',
    subtitle: 'Continuation of OFFLINE',
    image: maryandjames2,
    route: '/offlinetwo',
  },
  {
    id: '3',
    title: 'The Man in the Mirror',
    subtitle: 'Your reflection will never betray you, right?',
    image: mirror,
    route: '/mirror',
    readTime: '5 min read'
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.watermark}>stories 4 you</div>
      <div className={styles.list}>
        {stories.map((story) => (
          <StoryCard
            key={story.id}
            image={story.image}
            title={story.title}
            subtitle={story.subtitle}
            readTime={story.readTime}
            onClick={() => navigate(story.route)}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
