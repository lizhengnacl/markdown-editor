import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  html: {
    title: 'MarkdownEdit - 在线 Markdown 编辑器'
  },
  server: {
    port: 3020
  }
});
