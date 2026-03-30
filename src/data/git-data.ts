import { GitCommand } from './git-types';

const GIT_DATA: GitCommand[] = [
  {
    syntax: 'git config --global user.name "[firstname lastname]"',
    description:
      'set a name that is identifiable for credit when review version history',
    task: {
      name: 'Set Global Username',
      info: "Identify yourself as 'John Doe' in the version history.",
      cmd: 'git config --global user.name "John Doe"',
    },
  },
  {
    syntax: 'git config --global user.email "[valid-email]"',
    description:
      'set an email address that will be associated with each history marker',
    task: {
      name: 'Set Global Email',
      info: "Set your email to 'jdoe@example.com'.",
      cmd: 'git config --global user.email "jdoe@example.com"',
    },
  },
  {
    syntax: 'git config --global color.ui auto',
    description:
      'set automatic command line coloring for Git for easy reviewing',
    task: {
      name: 'Set UI Coloring',
      info: 'Enable automatic color highlighting for Git commands.',
      cmd: 'git config --global color.ui auto',
    },
  },
  {
    syntax: 'git init',
    description: 'initialize an existing directory as a Git repository',
    task: {
      name: 'Initialize Repository',
      info: 'Start tracking the current directory with Git.',
      cmd: 'git init',
    },
  },
  {
    syntax: 'git clone [url]',
    description: 'retrieve an entire repository from a hosted location via URL',
    task: {
      name: 'Clone Repository',
      info: 'Download the repository from https://github.com/user/repository.git.',
      cmd: 'git clone https://github.com/user/repository.git',
    },
  },
  {
    syntax: 'git status',
    description:
      'show modified files in working directory, staged for your next commit',
    task: {
      name: 'Check Status',
      info: 'See which files are modified or staged.',
      cmd: 'git status',
    },
  },
  {
    syntax: 'git add [file]',
    description: 'add a file as it looks now to your next commit (stage)',
    task: {
      name: 'Stage File',
      info: "Add 'index.html' to the staging area.",
      cmd: 'git add index.html',
    },
  },
  {
    syntax: 'git reset [file]',
    description:
      'unstage a file while retaining the changes in working directory',
    task: {
      name: 'Unstage File',
      info: "Remove 'index.html' from the staging area but keep the changes.",
      cmd: 'git reset index.html',
    },
  },
  {
    syntax: 'git diff',
    description: 'diff of what is changed but not staged',
    task: {
      name: 'View Unstaged Changes',
      info: 'Compare current changes in the working directory with the last commit.',
      cmd: 'git diff',
    },
  },
  {
    syntax: 'git diff-staged',
    description: 'diff of what is staged but not yet committed',
    task: {
      name: 'View Staged Changes',
      info: 'See what is ready to be committed.',
      cmd: 'git diff-staged',
    },
  },
  {
    syntax: 'git commit -m "[descriptive message]"',
    description: 'commit your staged content as a new commit snapshot',
    task: {
      name: 'Commit Changes',
      info: 'Save your staged changes with the message: "Initial".',
      cmd: 'git commit -m "Initial"',
    },
  },
  {
    syntax: 'git branch',
    description:
      'list your branches. a * will appear next to the currently active branch',
    task: {
      name: 'List Branches',
      info: 'Display all local branches in the repository.',
      cmd: 'git branch',
    },
  },
  {
    syntax: 'git branch [branch-name]',
    description: 'create a new branch at the current commit',
    task: {
      name: 'Create Branch',
      info: "Create a new branch called 'feature-login'.",
      cmd: 'git branch feature-login',
    },
  },
  {
    syntax: 'git checkout',
    description:
      'switch to another branch and check it out into your working directory',
    task: {
      name: 'Switch Branch',
      info: "Switch to the branch named 'main'.",
      cmd: 'git checkout main',
    },
  },
  {
    syntax: 'git merge [branch]',
    description: "merge the specified branch's history into the current one",
    task: {
      name: 'Merge Branch',
      info: "Combine 'feature-login' into your current branch.",
      cmd: 'git merge feature-login',
    },
  },
  {
    syntax: 'git log',
    description:
      "show all commits in the current branch's history / show the commit history for the currently active branch",
    task: {
      name: 'Show History',
      info: 'View the list of all commits in chronological order.',
      cmd: 'git log',
    },
  },
  {
    syntax: 'git log branchB..branchA',
    description: 'show the commits on branchA that are not on branchB',
    task: {
      name: 'Compare Branch History',
      info: "Show commits in 'main' that aren't in 'dev'.",
      cmd: 'git log dev..main',
    },
  },
  {
    syntax: 'git log-follow [file]',
    description: 'show the commits that changed file, even across renames',
    task: {
      name: 'Follow File History',
      info: "Trace history of 'app.js', including renames.",
      cmd: 'git log-follow app.js',
    },
  },
  {
    syntax: 'git diff branchB...branchA',
    description: 'show the diff of what is in branchA that is not in branchB',
    task: {
      name: 'Compare Branch Differences',
      info: "Show differences between 'dev' and 'main'.",
      cmd: 'git diff dev...main',
    },
  },
  {
    syntax: 'git show [SHA]',
    description: 'show any object in Git in human-readable format',
    task: {
      name: 'Show Commit Details',
      info: "View detailed changes for commit 'a1b2c3d'.",
      cmd: 'git show a1b2c3d',
    },
  },
  {
    syntax: 'git rm [file]',
    description:
      'delete the file from project and stage the removal for commit',
    task: {
      name: 'Remove File',
      info: "Delete 'old_file.txt' and stage the change.",
      cmd: 'git rm old_file.txt',
    },
  },
  {
    syntax: 'git mv [existing-path] [new-path]',
    description: 'change an existing file path and stage the move',
    task: {
      name: 'Move/Rename File',
      info: "Rename 'file.txt' to 'new_file.txt'.",
      cmd: 'git mv file.txt new_file.txt',
    },
  },
  {
    syntax: 'git log--stat -M',
    description: 'show all commit logs with indication of any paths that moved',
    task: {
      name: 'Log with Stats',
      info: 'Show commit history with file change statistics.',
      cmd: 'git log--stat -M',
    },
  },
  {
    syntax: 'git config --global core.excludesfile [file]',
    description: 'system wide ignore pattern for all local repositories',
    task: {
      name: 'Global Ignore File',
      info: "Set a global gitignore file located at '~/.gitignore_global'.",
      cmd: 'git config --global core.excludesfile ~/.gitignore_global',
    },
  },
  {
    syntax: 'git fetch [alias]',
    description: 'fetch down all the branches from that Git remote',
    task: {
      name: 'Fetch Remote',
      info: "Download updates from the remote 'origin'.",
      cmd: 'git fetch origin',
    },
  },
  {
    syntax: 'git merge [alias]/[branch]',
    description:
      'merge a remote branch into your current branch to bring it up to date',
    task: {
      name: 'Merge Remote Branch',
      info: "Merge changes from 'develop' into current branch.",
      cmd: 'git merge develop',
    },
  },
  {
    syntax: 'git push [alias] [branch]',
    description:
      'Transmit local branch commits to the remote repository branch',
    task: {
      name: 'Push Changes',
      info: "Upload your local 'main' branch to 'origin'.",
      cmd: 'git push origin main',
    },
  },
  {
    syntax: 'git pull',
    description: 'fetch and merge any commits from the tracking remote branch',
    task: {
      name: 'Pull Changes',
      info: 'Download and merge updates from the remote tracking branch.',
      cmd: 'git pull',
    },
  },
  {
    syntax: 'git rebase [branch]',
    description: 'apply any commits of current branch ahead of specified one',
    task: {
      name: 'Rebase Branch',
      info: "Rebase the current branch onto 'main'.",
      cmd: 'git rebase main',
    },
  },
  {
    syntax: 'git stash',
    description: 'Save modified and staged changes',
    task: {
      name: 'Stash Changes',
      info: 'Temporarily save your work without committing.',
      cmd: 'git stash',
    },
  },
  {
    syntax: 'git stash list',
    description: 'list stack-order of stashed file changes',
    task: {
      name: 'List Stashes',
      info: 'View all stashed changes.',
      cmd: 'git stash list',
    },
  },
  {
    syntax: 'git stash pop',
    description: 'write working from top of stash stack',
    task: {
      name: 'Pop Stash',
      info: 'Restore the most recently stashed changes and remove them from the list.',
      cmd: 'git stash pop',
    },
  },
  {
    syntax: 'git stash drop',
    description: 'discard the changes from top of stash stack',
    task: {
      name: 'Drop Stash',
      info: 'Delete the most recently stashed changes.',
      cmd: 'git stash drop',
    },
  },
];

export default GIT_DATA;
