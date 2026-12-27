import {
  BookOpen,
  Braces,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CodeXml,
  Copy,
  createIcons,
  Download,
  ExternalLink,
  FolderOpen,
  Info,
  Keyboard,
  Layers,
  Moon,
  Music,
  PanelRight,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  Sun,
  Terminal,
  Trash2,
  TriangleAlert,
  Wrench,
  X,
} from 'lucide';

const ICONS = {
  BookOpen,
  Braces,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CodeXml,
  Copy,
  Download,
  ExternalLink,
  FolderOpen,
  Info,
  Keyboard,
  Layers,
  Moon,
  Music,
  PanelRight,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  Sun,
  Terminal,
  Trash2,
  TriangleAlert,
  Wrench,
  X,
};

/**
 * Return a placeholder node for a Lucide icon.
 * Call refreshIcons(root) after inserting it into the DOM.
 */
export function icon(name, className = '') {
  const kebab = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return `<i data-lucide="${kebab}" class="${className}" aria-hidden="true"></i>`;
}

export function refreshIcons(root) {
  const options = {
    icons: ICONS,
    attrs: { 'stroke-width': 1.7, 'aria-hidden': 'true' },
  };
  if (root) createIcons({ ...options, root });
  else createIcons(options);
}
