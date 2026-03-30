import { createSignal, Component } from 'solid-js';
import { ComponentProps } from '@/data/git-types';
import styles from './flash-card.module.css';

const FlashCard: Component<ComponentProps> = (props) => {
  const [currentIndex, setCurrentIndex] = createSignal(0);
  const [isFlipped, setIsFlipped] = createSignal(false);

  const currentItem = () => props.data[currentIndex()];
  const handleFlip = () => setIsFlipped(!isFlipped());
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % props.data.length);
    setIsFlipped(false);
  };
  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + props.data.length) % props.data.length
    );
    setIsFlipped(false);
  };

  return (
    <div class={styles.container}>
      <div class={styles.progress}>
        Card {currentIndex() + 1} of {props.data.length}
      </div>

      <div
        class={`${styles.card} ${isFlipped() ? styles.flipped : ''}`}
        onClick={handleFlip}
      >
        <div class={styles.cardInner}>
          <div class={styles.cardFront}>
            <p class={styles.label}>Description</p>
            <p class={styles.content}>{currentItem()?.description}</p>
          </div>
          <div class={styles.cardBack}>
            <p class={styles.label}>Syntax</p>
            <code>{currentItem()?.syntax}</code>
          </div>
        </div>
      </div>

      <div class={styles.controls}>
        <button class="secondary" onClick={handlePrev}>
          Previous
        </button>
        <button class="primary" onClick={handleFlip}>
          {isFlipped() ? 'Show Description' : 'Show Syntax'}
        </button>
        <button class="secondary" onClick={handleNext}>
          Next
        </button>
      </div>
    </div>
  );
};

export default FlashCard;
