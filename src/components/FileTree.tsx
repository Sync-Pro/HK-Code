import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { VscFolder, VscFolderOpened, VscFile, VscChevronRight, VscChevronDown, VscRefresh, VscNewFile, VscNewFolder, VscTrash } from 'react-icons/vsc';
import type { FileItem } from '../types';

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  item: FileItem | null;
}

export const FileTree: React.FC = () => {
  const { files, setFiles, toggleFolder, selectedFile, setSelectedFile, currentDir, setFileContent } = useStore();
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    item: null,
  });
  const [newItemDialog, setNewItemDialog] = useState<{ visible: boolean; type: 'file' | 'folder' | null; parentPath: string }>({
    visible: false,
    type: null,
    parentPath: '',
  });
  const [newItemName, setNewItemName] = useState('');

  const loadDirectory = async (dirPath?: string) => {
    const result = await window.electronAPI.readDirectory(dirPath);
    setFiles(result || []);
  };

  useEffect(() => {
    if (currentDir) {
      loadDirectory(currentDir);
    }
  }, [currentDir]);

  const handleRefresh = () => {
    loadDirectory(currentDir);
  };

  const handleItemClick = (item: FileItem) => {
    if (item.type === 'directory') {
      toggleFolder(item.path);
    } else {
      setSelectedFile(item.path);
      const result = window.electronAPI.readFile(item.path);
      result.then((res: { success: boolean; content?: string }) => {
        if (res.success) {
          setFileContent(res.content || '');
        }
      });
    }
  };

  const handleContextMenu = (e: React.MouseEvent, item: FileItem) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      item,
    });
  };

  const closeContextMenu = () => {
    setContextMenu({ visible: false, x: 0, y: 0, item: null });
  };

  const handleNewFile = () => {
    setNewItemDialog({
      visible: true,
      type: 'file',
      parentPath: contextMenu.item?.path || '',
    });
    closeContextMenu();
  };

  const handleNewFolder = () => {
    setNewItemDialog({
      visible: true,
      type: 'folder',
      parentPath: contextMenu.item?.path || '',
    });
    closeContextMenu();
  };

  const handleDelete = async () => {
    if (contextMenu.item) {
      await window.electronAPI.deleteItem(contextMenu.item.path);
      loadDirectory(currentDir);
    }
    closeContextMenu();
  };

  const createNewItem = async () => {
    const { type, parentPath } = newItemDialog;
    const fullPath = parentPath ? `${parentPath}/${newItemName}` : newItemName;
    
    if (type === 'file') {
      await window.electronAPI.createFile(fullPath);
    } else {
      await window.electronAPI.createDirectory(fullPath);
    }
    
    setNewItemDialog({ visible: false, type: null, parentPath: '' });
    setNewItemName('');
    loadDirectory(currentDir);
  };

  const renderItem = (item: FileItem, depth: number = 0) => {
    const isFolder = item.type === 'directory';
    const isOpen = item.isOpen;
    const isSelected = selectedFile === item.path;

    return (
      <div key={item.path}>
        <div
          className={`flex items-center gap-1 px-2 py-1 cursor-pointer select-none transition-all-150 ${
            isSelected ? 'bg-accent/30 text-text-primary' : 'hover:bg-bg-tertiary text-text-secondary'
          }`}
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
          onClick={() => handleItemClick(item)}
          onContextMenu={(e) => handleContextMenu(e, item)}
          onDoubleClick={() => isFolder && toggleFolder(item.path)}
        >
          {isFolder ? (
            <>
              {isOpen ? (
                <VscChevronDown className="text-xs flex-shrink-0" />
              ) : (
                <VscChevronRight className="text-xs flex-shrink-0" />
              )}
              {isOpen ? (
                <VscFolderOpened className="text-warning text-sm flex-shrink-0" />
              ) : (
                <VscFolder className="text-warning text-sm flex-shrink-0" />
              )}
            </>
          ) : (
            <>
              <span className="w-3.5" />
              <VscFile className="text-text-secondary text-sm flex-shrink-0" />
            </>
          )}
          <span className="truncate text-sm">{item.name}</span>
        </div>
        {isFolder && isOpen && item.children && (
          <div>
            {item.children.map((child) => renderItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-bg-secondary" onClick={closeContextMenu}>
      <div className="flex items-center justify-between px-3 py-2 border-b border-border-color">
        <span className="text-xs font-semibold uppercase text-text-secondary tracking-wide">Explorer</span>
        <div className="flex items-center gap-1">
          <button
            onClick={handleRefresh}
            className="p-1 rounded hover:bg-bg-tertiary text-text-secondary hover:text-text-primary transition-all-150"
            title="Refresh"
          >
            <VscRefresh className="text-sm" />
          </button>
        </div>
      </div>
      
      {currentDir && (
        <div className="px-3 py-2 text-xs text-text-secondary border-b border-border-color truncate" title={currentDir}>
          {currentDir.split(/[/\\]/).pop()}
        </div>
      )}
      
      <div className="flex-1 overflow-auto py-1">
        {files.length === 0 ? (
          <div className="px-3 py-4 text-sm text-text-secondary text-center">
            No files yet
          </div>
        ) : (
          files.map((item) => renderItem(item))
        )}
      </div>

      {contextMenu.visible && (
        <div
          className="fixed bg-bg-tertiary border border-border-color rounded shadow-lg py-1 z-50"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            className="w-full px-4 py-1.5 text-sm text-left hover:bg-bg-primary text-text-primary flex items-center gap-2"
            onClick={handleNewFile}
          >
            <VscNewFile className="text-sm" />
            New File
          </button>
          <button
            className="w-full px-4 py-1.5 text-sm text-left hover:bg-bg-primary text-text-primary flex items-center gap-2"
            onClick={handleNewFolder}
          >
            <VscNewFolder className="text-sm" />
            New Folder
          </button>
          <div className="border-t border-border-color my-1" />
          <button
            className="w-full px-4 py-1.5 text-sm text-left hover:bg-bg-primary text-error flex items-center gap-2"
            onClick={handleDelete}
          >
            <VscTrash className="text-sm" />
            Delete
          </button>
        </div>
      )}

      {newItemDialog.visible && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-bg-secondary border border-border-color rounded-lg p-4 w-80 shadow-xl">
            <h3 className="text-sm font-semibold text-text-primary mb-3">
              New {newItemDialog.type === 'file' ? 'File' : 'Folder'}
            </h3>
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder={`Enter ${newItemDialog.type} name...`}
              className="w-full bg-bg-tertiary border border-border-color rounded px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && createNewItem()}
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setNewItemDialog({ visible: false, type: null, parentPath: '' })}
                className="px-4 py-1.5 text-sm text-text-secondary hover:text-text-primary transition-all-150"
              >
                Cancel
              </button>
              <button
                onClick={createNewItem}
                className="px-4 py-1.5 text-sm bg-accent text-white rounded hover:bg-accent-hover transition-all-150"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
