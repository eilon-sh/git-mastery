export interface GitTask {
  name: string;
  info: string;
  cmd: string;
}

export interface GitCommand {
  syntax: string;
  description: string;
  task: GitTask;
}

export interface ComponentProps {
  data: GitCommand[];
}

export interface TerminalLine {
  text: string;
  isPrompt?: boolean;
  type?: 'info' | 'error' | 'success' | 'cmd';
}
