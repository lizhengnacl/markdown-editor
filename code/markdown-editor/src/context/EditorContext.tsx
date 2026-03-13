import React, { createContext, useContext, useState, ReactNode } from 'react';

interface EditorContextType {
  content: string;
  setContent: (content: string) => void;
  isFullscreen: boolean;
  setIsFullscreen: (fullscreen: boolean) => void;
  showWordCount: boolean;
  setShowWordCount: (show: boolean) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const EditorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<string>(`# Welcome to MarkdownEdit

这是一个功能强大的在线 Markdown 编辑器，支持实时预览和多种扩展语法。

## 主要特性

- **实时预览**: 编辑内容同时查看渲染结果
- **语法高亮**: 代码块支持语法高亮
- **主题切换**: 支持亮色和暗色主题
- **全屏模式**: 专注写作体验
- **字数统计**: 实时统计文档信息

## 代码示例

\`\`\`javascript
function hello() {
  console.log('Hello, World!');
}
\`\`\`

## 列表

- 无序列表项 1
- 无序列表项 2
- 无序列表项 3

1. 有序列表项 1
2. 有序列表项 2
3. 有序列表项 3

## 表格

| 功能 | 描述 | 状态 |
|------|------|------|
| 实时预览 | 编辑时同步渲染 | ✅ |
| 语法高亮 | 代码高亮显示 | ✅ |
| 主题切换 | 亮色/暗色 | ✅ |

## 引用

> 学习是一个持续的过程，保持好奇心，不断探索。

---

开始你的写作之旅吧！
`);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showWordCount, setShowWordCount] = useState(false);

  return (
    <EditorContext.Provider value={{
      content,
      setContent,
      isFullscreen,
      setIsFullscreen,
      showWordCount,
      setShowWordCount
    }}>
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
};
