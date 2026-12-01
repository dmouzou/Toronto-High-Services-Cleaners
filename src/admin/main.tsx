import { createRoot } from 'react-dom/client';
import '../index.css';
import { SiteManagerApp } from './SiteManagerApp';

createRoot(document.getElementById('admin-root')!).render(<SiteManagerApp />);
