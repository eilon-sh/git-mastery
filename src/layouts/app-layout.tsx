import { Component } from 'solid-js';
import { A } from '@solidjs/router';
import styles from './app-layout.module.css';

const AppLayout: Component<{ children?: any }> = (props) => {
  return (
    <div class="container">
      <header class={styles.header}>
        <nav class={styles.nav}>
          <A href="/" class={styles.navLink} activeClass={styles.active} end>
            Flashcards
          </A>
          <A
            href="/practice"
            class={styles.navLink}
            activeClass={styles.active}
          >
            Practice
          </A>
          <A href="/quiz" class={styles.navLink} activeClass={styles.active}>
            Quiz
          </A>
          <a
            href="/git-mastery.apkg"
            download="git-mastery.apkg"
            class={styles.downloadLink}
            title="Download Anki Deck"
          >
            Anki
          </a>
        </nav>
      </header>

      <main class={styles.main}>{props.children}</main>
    </div>
  );
};

export default AppLayout;
