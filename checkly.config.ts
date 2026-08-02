import { defineConfig } from 'checkly'

export default defineConfig({
  projectName: 'vscode-remote-try-python',
  logicalId: 'vscode-remote-try-python',
  checks: {
    locations: ['us-east-1', 'eu-central-1'],
    checkMatch: '**/*.check.ts',
    browserChecks: { testMatch: '**/*.spec.ts' },
  },
})
