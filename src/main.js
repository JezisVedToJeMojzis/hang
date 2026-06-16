import { mount } from 'svelte';
import './app.css';
import './lib/theme.js'; // applies the saved/system theme before first paint
import App from './App.svelte';

const app = mount(App, {
  target: document.getElementById('app'),
});

export default app;
