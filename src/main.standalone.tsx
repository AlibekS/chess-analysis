import { render } from 'preact';
import { StandaloneApp } from './ui/StandaloneApp';
import './ui/styles.css';
import './ui/standalone.css';

render(<StandaloneApp />, document.getElementById('app')!);
