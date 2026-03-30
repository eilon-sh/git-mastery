import { createSignal, createMemo, Component, Show, Index } from 'solid-js';
import { ComponentProps, GitCommand } from '@/data/git-types';
import styles from './quiz-card.module.css';

const QuizCard: Component<ComponentProps> = (props) => {
  const [currentIndex, setCurrentIndex] = createSignal(0);
  const [totalAttempts, setTotalAttempts] = createSignal(0);
  const [isFinished, setIsFinished] = createSignal(false);
  const [selectedIncorrectOptions, setSelectedIncorrectOptions] = createSignal<
    string[]
  >([]);

  const currentItem = () => props.data[currentIndex()];

  const options = createMemo(() => {
    const current = currentItem();
    if (!current) return [];

    const others = props.data
      .filter((item) => item.syntax !== current.syntax)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const allOptions = [...others, current].sort(() => Math.random() - 0.5);
    return allOptions;
  });

  const handleOptionClick = (option: GitCommand) => {
    setTotalAttempts((i) => i + 1);

    if (option.description !== currentItem()?.description) {
      setSelectedIncorrectOptions([
        ...selectedIncorrectOptions(),
        option.description,
      ]);
      return;
    }

    if (currentIndex() + 1 < props.data.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedIncorrectOptions([]);
    } else {
      setIsFinished(true);
    }
  };

  const score = () =>
    ((props.data.length / Math.max(1, totalAttempts())) * 100).toFixed(1);

  const resetQuiz = () => {
    setCurrentIndex(0);
    setTotalAttempts(0);
    setIsFinished(false);
    setSelectedIncorrectOptions([]);
  };

  return (
    <Show
      when={!isFinished()}
      fallback={
        <div class={styles.resultContainer}>
          <h2>Quiz Finished! 🎉</h2>
          <div class={styles.scoreBoard}>
            <div class={styles.scoreItem}>
              <span class={styles.scoreLabel}>Final Score</span>
              <span class={styles.scoreValue}>{score()}%</span>
            </div>
            <div class={styles.scoreItem}>
              <span class={styles.scoreLabel}>Total Attempts</span>
              <span class={styles.scoreValue}>{totalAttempts()}</span>
            </div>
          </div>
          <button class="primary" onClick={resetQuiz}>
            Try Again
          </button>
        </div>
      }
    >
      <div class={styles.container}>
        <div class={styles.header}>
          <span class={styles.progress}>
            Question {currentIndex() + 1} of {props.data.length}
          </span>
          <span class={styles.attempts}>Attempts: {totalAttempts()}</span>
        </div>

        <div class={styles.questionCard}>
          <p class={styles.label}>Which description matches this command?</p>
          <code class={styles.syntax}>{currentItem()?.syntax}</code>
        </div>

        <div class={styles.optionsGrid}>
          <Index each={options()}>
            {(option) => (
              <button
                class={`${styles.optionBtn} ${
                  selectedIncorrectOptions().includes(option().description)
                    ? styles.wrong
                    : ''
                }`}
                onClick={() => handleOptionClick(option())}
                disabled={selectedIncorrectOptions().includes(
                  option().description
                )}
              >
                {option().description}
              </button>
            )}
          </Index>
        </div>
      </div>
    </Show>
  );
};

export default QuizCard;
