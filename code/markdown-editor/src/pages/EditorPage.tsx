import React, { useRef, useEffect } from 'react';
import { Toolbar } from '../components/Toolbar';
import { EditorPane } from '../components/EditorPane';
import { PreviewPane } from '../components/PreviewPane';
import { WordCountPanel } from '../components/WordCountPanel';
import { useEditor } from '../context/EditorContext';
import { useTheme } from '../context/ThemeContext';

const formatCommands: Record<string, string> = {
  bold: '**',
  italic: '*',
  code: '`',
  h1: '# ',
  h2: '## ',
  h3: '### ',
  h4: '#### ',
  h5: '##### ',
  h6: '###### ',
  ul: '- ',
  ol: '1. ',
  task: '- [ ] ',
  quote: '> ',
  hr: '---\n',
  link: '[链接文本](url)',
  image: '![图片描述](url)',
  table: '| 标题1 | 标题2 | 标题3 |\n|-------|-------|-------|\n| 内容1 | 内容2 | 内容3 |\n| 内容4 | 内容5 | 内容6 |\n'
};

export const EditorPage: React.FC = () => {
  const { content, setContent, showWordCount, setShowWordCount } = useEditor();
  const { theme } = useTheme();
  const editorRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSaveFile();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        handleFormat('bold');
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
        e.preventDefault();
        handleFormat('italic');
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        handleFormat('link');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [editorRef]);

  const handleFormat = (type: string) => {
    if (!editorRef.current) return;

    const editor = editorRef.current;
    const selection = editor.getSelection();
    const model = editor.getModel();
    
    if (!model) return;

    const selectedText = model.getValueInRange(selection);
    const command = formatCommands[type];

    if (type === 'code' || type === 'bold' || type === 'italic') {
      if (selectedText) {
        const newText = command + selectedText + command;
        const range = {
          startLineNumber: selection.startLineNumber,
          startColumn: selection.startColumn,
          endLineNumber: selection.endLineNumber,
          endColumn: selection.endColumn
        };
        editor.executeEdits('', [{ range, text: newText }]);
      } else {
        const position = editor.getPosition();
        editor.executeEdits('', [{
          range: {
            startLineNumber: position.lineNumber,
            startColumn: position.column,
            endLineNumber: position.lineNumber,
            endColumn: position.column
          },
          text: command + command
        }]);
        editor.setPosition({
          lineNumber: position.lineNumber,
          column: position.column + command.length
        });
      }
    } else if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'task', 'quote'].includes(type)) {
      const position = editor.getPosition();
      const lineContent = model.getLineContent(position.lineNumber);
      
      if (!lineContent.startsWith(command)) {
        editor.executeEdits('', [{
          range: {
            startLineNumber: position.lineNumber,
            startColumn: 1,
            endLineNumber: position.lineNumber,
            endColumn: 1
          },
          text: command
        }]);
      }
    } else {
      const position = editor.getPosition();
      editor.executeEdits('', [{
        range: {
          startLineNumber: position.lineNumber,
          startColumn: position.column,
          endLineNumber: position.lineNumber,
          endColumn: position.column
        },
        text: command
      }]);
    }

    editor.focus();
  };

  const handleNewFile = () => {
    if (confirm('确定要新建文档吗？当前内容将被清空。')) {
      setContent('# 新文档\n\n开始写点什么...');
    }
  };

  const handleOpenFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setContent(content);
    };
    reader.readAsText(file);
  };

  const handleSaveFile = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-150 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <Toolbar
        onFormat={handleFormat}
        onNewFile={handleNewFile}
        onOpenFile={handleOpenFile}
        onSaveFile={handleSaveFile}
        editorRef={editorRef}
      />
      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/2">
          <EditorPane
            content={content}
            onChange={(value) => setContent(value || '')}
            editorRef={editorRef}
          />
        </div>
        <div className="w-1/2">
          <PreviewPane content={content} />
        </div>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.txt"
        onChange={handleFileChange}
        className="hidden"
      />
      <WordCountPanel
        isOpen={showWordCount}
        onClose={() => setShowWordCount(false)}
      />
    </div>
  );
};
