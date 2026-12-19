#!/usr/bin/env node

import { render } from 'ink';
import Cocoa from './cocoa.js';

const instance = render(<Cocoa />);

instance.waitUntilExit();