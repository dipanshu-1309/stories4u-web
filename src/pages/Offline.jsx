import React, { useRef, useState, useEffect } from 'react';
import styles from './Offline.module.css';
import { messages } from './../constants/offlinemessages';

const Offline = () => {
  const [visibleMessages, setVisibleMessages] = useState([messages[0]]);
  const [index, setIndex] = useState(1);
  const [isTyping, setIsTyping] = useState(false);
  const [showEndText, setShowEndText] = useState(false);
  const bottomRef = useRef(null);

  const handleNext = () => {
    if (isTyping) return;

    if (index === messages.length) {
      setShowEndText(true);
      return;
    }

    const nextMessage = messages[index];

    if (index % 5 === 0) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setVisibleMessages((prev) => [...prev, nextMessage]);
        setIndex((prev) => prev + 1);
      }, 1300);
    } else {
      setTimeout(() => {
        setVisibleMessages((prev) => [...prev, nextMessage]);
        setIndex((prev) => prev + 1);
      }, 200);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [visibleMessages, isTyping]);

  return (
    <div className={styles.bg}>
      <div className={styles.contentWrapper}>
        <div className={styles.messagesContainer}>
          {visibleMessages.map((msg, i) => (
            <div key={i} className={styles.messageBlock}>
              <div className={styles.headerRow}>
                <span
                  className={styles.name}
                  style={{ color: msg.name === 'Mary' ? 'crimson' : 'purple' }}
                >
                  {msg.name}
                </span>
                <span className={styles.time}> {msg.time}</span>
              </div>

              {msg.text && <p className={styles.message}>{msg.text}</p>}

              {msg.image && (
                <img
                  src={msg.image}
                  alt="message"
                  className={styles.image}
                />
              )}
            </div>
          ))}

          {isTyping && (
            <p className={styles.typingIndicator}>
              {messages[index]?.name} is typing...
            </p>
          )}

          <div ref={bottomRef} />
        </div>

        {showEndText ? (
          <p className={styles.endText}>To be continued...</p>
        ) : (
         <div className={styles.buttonWrapper}>
            <button className={styles.nextBtn} onClick={handleNext}>
              Tap here<br />to see the next message
            </button>
          </div>

        )}
      </div>
    </div>
  );
};

export default Offline;
