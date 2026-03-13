import React from 'react';
import { Button, ButtonGroup, Tooltip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import { useTheme } from '../context/ThemeContext';
import { useEditor } from '../context/EditorContext';

interface ToolbarProps {
  onFormat: (type: string) => void;
  onNewFile: () => void;
  onOpenFile: () => void;
  onSaveFile: () => void;
  editorRef: React.RefObject<any>;
}

export const Toolbar: React.FC<ToolbarProps> = ({ 
  onFormat, 
  onNewFile, 
  onOpenFile, 
  onSaveFile,
  editorRef
}) => {
  const { theme, toggleTheme } = useTheme();
  const { setIsFullscreen, setShowWordCount } = useEditor();

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 h-14">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">M</span>
          </div>
          <span className="font-semibold text-gray-900 dark:text-gray-100">MarkdownEdit</span>
        </div>
        
        <ButtonGroup>
          <Tooltip content="新建文档">
            <Button 
              size="sm" 
              variant="light" 
              onPress={onNewFile}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="12" y1="18" x2="12" y2="12"></line>
                <line x1="9" y1="15" x2="15" y2="15"></line>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="打开文件">
            <Button 
              size="sm" 
              variant="light" 
              onPress={onOpenFile}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="保存文件">
            <Button 
              size="sm" 
              variant="light" 
              onPress={onSaveFile}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                <polyline points="7 3 7 8 15 8"></polyline>
              </svg>
            </Button>
          </Tooltip>
        </ButtonGroup>

        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

        <ButtonGroup>
          <Tooltip content="加粗">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('bold')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path>
                <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="斜体">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('italic')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <line x1="19" y1="4" x2="10" y2="4"></line>
                <line x1="14" y1="20" x2="5" y2="20"></line>
                <line x1="15" y1="4" x2="9" y2="20"></line>
              </svg>
            </Button>
          </Tooltip>
        </ButtonGroup>

        <Dropdown>
          <DropdownTrigger>
            <Button 
              size="sm" 
              variant="light"
              className="w-auto h-9 min-w-0"
            >
              <span className="text-sm">标题</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 text-gray-600 dark:text-gray-300">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="标题级别">
            <DropdownItem key="h1" onPress={() => onFormat('h1')}>标题 1</DropdownItem>
            <DropdownItem key="h2" onPress={() => onFormat('h2')}>标题 2</DropdownItem>
            <DropdownItem key="h3" onPress={() => onFormat('h3')}>标题 3</DropdownItem>
            <DropdownItem key="h4" onPress={() => onFormat('h4')}>标题 4</DropdownItem>
            <DropdownItem key="h5" onPress={() => onFormat('h5')}>标题 5</DropdownItem>
            <DropdownItem key="h6" onPress={() => onFormat('h6')}>标题 6</DropdownItem>
          </DropdownMenu>
        </Dropdown>

        <ButtonGroup>
          <Tooltip content="无序列表">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('ul')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="有序列表">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('ol')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <line x1="10" y1="6" x2="21" y2="6"></line>
                <line x1="10" y1="12" x2="21" y2="12"></line>
                <line x1="10" y1="18" x2="21" y2="18"></line>
                <path d="M4 6h1v4"></path>
                <path d="M4 10h2"></path>
                <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"></path>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="任务列表">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('task')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
            </Button>
          </Tooltip>
        </ButtonGroup>

        <ButtonGroup>
          <Tooltip content="链接">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('link')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="图片">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('image')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="代码块">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('code')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="引用">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('quote')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z"></path>
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="表格">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('table')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="3" y1="15" x2="21" y2="15"></line>
                <line x1="9" y1="3" x2="9" y2="21"></line>
                <line x1="15" y1="3" x2="15" y2="21"></line>
              </svg>
            </Button>
          </Tooltip>
          <Tooltip content="分割线">
            <Button 
              size="sm" 
              variant="light" 
              onPress={() => onFormat('hr')}
              className="w-9 h-9 min-w-0 p-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </Button>
          </Tooltip>
        </ButtonGroup>
      </div>

      <div className="flex items-center gap-2">
        <Tooltip content="字数统计">
          <Button 
            size="sm" 
            variant="light" 
            onPress={() => setShowWordCount(true)}
            className="w-9 h-9 min-w-0 p-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </Button>
        </Tooltip>
        <Tooltip content="全屏模式">
          <Button 
            size="sm" 
            variant="light" 
            onPress={handleFullscreen}
            className="w-9 h-9 min-w-0 p-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
              <polyline points="15 3 21 3 21 9"></polyline>
              <polyline points="9 21 3 21 3 15"></polyline>
              <line x1="21" y1="3" x2="14" y2="10"></line>
              <line x1="3" y1="21" x2="10" y2="14"></line>
            </svg>
          </Button>
        </Tooltip>
        <Tooltip content={theme === 'light' ? '切换暗色主题' : '切换亮色主题'}>
          <Button 
            size="sm" 
            variant="light" 
            onPress={toggleTheme}
            className="w-9 h-9 min-w-0 p-0"
          >
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 dark:text-gray-300">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            )}
          </Button>
        </Tooltip>
      </div>
    </div>
  );
};
