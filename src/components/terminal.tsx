import {
  createSignal,
  createEffect,
  onMount,
  Index,
  Component,
} from 'solid-js';
import { createStore } from 'solid-js/store';
import { ComponentProps, TerminalLine } from '@/data/git-types';
import styles from './terminal.module.css';

const Terminal: Component<ComponentProps> = (props) => {
  const [currentIndex, setCurrentIndex] = createSignal(0);
  const [lines, setLines] = createStore<TerminalLine[]>([]);
  const [inputValue, setInputValue] = createSignal('');
  let terminalRef: HTMLDivElement | undefined;
  let inputRef: HTMLInputElement | undefined;

  const currentTask = () => props.data[currentIndex()]?.task;

  const addLine = (
    text: string,
    type: TerminalLine['type'] = 'info',
    isPrompt = false
  ) => {
    setLines(lines.length, { text, type, isPrompt });
  };

  const showTask = () => {
    const task = currentTask();
    if (!task) return;
    addLine(`Task Name: ${task.name}`, 'info');
    addLine(`Task Info: ${task.info}`, 'info');
  };

  onMount(() => {
    addLine("Type 'clear' at any time to clear the terminal.", 'success');
    showTask();
    inputRef?.focus();
  });

  createEffect(() => {
    if (terminalRef) {
      terminalRef.scrollTop = terminalRef.scrollHeight;
    }
  });

  const handleCommand = (e: KeyboardEvent) => {
    if (e.key !== 'Enter') return;

    const cmd = inputValue().trim();
    setInputValue('');

    if (!cmd) return;

    addLine(cmd, 'cmd', true);

    const lowerCmd = cmd.toLowerCase();

    if (lowerCmd === 'clear') {
      setLines([]);
      showTask();
      return;
    }

    const task = currentTask();
    if (!task) return;

    if (lowerCmd === 'hint') {
      addLine(`Hint: ${task.cmd}`, 'info');
      return;
    }

    const UserCmd = lowerCmd.replace(/'/g, '"');
    const TaskCmd = task.cmd.toLowerCase().replace(/'/g, '"');

    if (UserCmd !== TaskCmd) {
      addLine(
        "Wrong command, try again. Type 'hint' if you're stuck.",
        'error'
      );
      return;
    }

    addLine('Correct! Well done.', 'success');
    if (currentIndex() + 1 < props.data.length) {
      setCurrentIndex((i) => i + 1);
      setTimeout(showTask, 500);
    } else {
      addLine("Congratulations! You've completed all tasks.", 'success');
    }
  };

  return (
    <div class={styles.container}>
      <div class={styles.header}>
        Git Practice Terminal - Task {currentIndex() + 1}/{props.data.length}
      </div>
      <div
        class={styles.terminal}
        ref={terminalRef}
        onClick={() => inputRef?.focus()}
      >
        <Index each={lines}>
          {(line) => (
            <div
              class={`${styles.line} ${
                line().type ? styles[line().type as keyof typeof styles] : ''
              }`}
            >
              {line().isPrompt && <span class={styles.prompt}>$ </span>}
              <span class={styles.text}>{line().text}</span>
            </div>
          )}
        </Index>
        <div class={styles.inputArea}>
          <span class={styles.prompt}>$ </span>
          <input
            ref={inputRef}
            type="text"
            class={styles.input}
            value={inputValue()}
            onInput={(e) => setInputValue(e.currentTarget.value)}
            onKeyDown={handleCommand}
            spellcheck={false}
            autocomplete="off"
            autofocus
          />
        </div>
      </div>
    </div>
  );
};

export default Terminal;
